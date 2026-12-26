import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), '.data');
const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

type Json = Record<string, unknown>;

function send(res: ServerResponse, status: number, body: Json) {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(body));
}

function readJson(req: IncomingMessage): Promise<Json> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        resolve(parsed && typeof parsed === 'object' ? parsed : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function appendRecord(fileName: string, record: Json) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const target = path.join(DATA_DIR, fileName);
  let existing: unknown[] = [];
  try {
    const parsed = JSON.parse(await fs.readFile(target, 'utf8'));
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.writeFile(target, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/**
 * Framework-agnostic request handler shared by the Vite dev server and the
 * production Express server.
 */
export async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const route = new URL(req.url || '/', 'http://localhost').pathname;

  if (route === '/api/health') {
    return send(res, 200, { ok: true });
  }

  if (route !== '/api/contact' && route !== '/api/newsletter') {
    return send(res, 404, { error: 'Not found' });
  }

  if (req.method !== 'POST') {
    res.setHeader('allow', 'POST');
    return send(res, 405, { error: 'Method not allowed' });
  }

  let payload: Json;
  try {
    payload = await readJson(req);
  } catch {
    return send(res, 400, { error: 'We could not read that request. Please try again.' });
  }

  const email = text(payload.email, 200);
  if (!EMAIL_PATTERN.test(email)) {
    return send(res, 422, { error: 'Please enter a valid email address.' });
  }

  if (route === '/api/newsletter') {
    await appendRecord('newsletter-subscribers.json', {
      email,
      receivedAt: new Date().toISOString(),
    });
    return send(res, 201, { ok: true });
  }

  const name = text(payload.name, 120);
  const message = text(payload.message, 4000);
  const topic = text(payload.topic, 80);

  if (name.length < 2) {
    return send(res, 422, { error: 'Please tell us your name.' });
  }
  if (message.length < 5) {
    return send(res, 422, { error: 'Please add a short message.' });
  }

  await appendRecord('contact-messages.json', {
    name,
    email,
    topic: topic || 'General enquiry',
    message,
    receivedAt: new Date().toISOString(),
  });
  return send(res, 201, { ok: true });
}
