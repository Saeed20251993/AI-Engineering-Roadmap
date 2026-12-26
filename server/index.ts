import path from 'node:path';
import express from 'express';
import { handleApi } from './api';

const app = express();
const port = Number(process.env.PORT || 4000);
const distDir = path.resolve(process.cwd(), 'dist');

app.use(express.json({ limit: '32kb' }));

app.all('/api/*', (req, res, next) => {
  handleApi(req, res).catch(next);
});

app.use(express.static(distDir, { maxAge: '1h', extensions: ['html'] }));

// Single page app: every other route renders the built index.html.
app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Riverbend Yoga Studio listening on http://0.0.0.0:${port}`);
});
