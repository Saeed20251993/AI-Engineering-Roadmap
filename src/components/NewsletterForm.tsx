import { useState, type FormEvent } from 'react';
import { postJson } from '../lib/api';
import { ArrowRight } from './Icons';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setError('');

    try {
      await postJson('/api/newsletter', { email });
      setStatus('success');
      setEmail('');
    } catch (submitError) {
      setStatus('error');
      setError(submitError instanceof Error ? submitError.message : 'Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <p role="status" className="mt-4 text-[0.85rem] leading-relaxed text-cream/85">
        You&apos;re on the list. We&apos;ll send the new timetable and retreat dates.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className="min-w-0 flex-1 rounded-md border border-cream/25 bg-transparent px-3 py-2.5 text-[0.85rem] text-cream placeholder:text-cream/45 focus:border-gold focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          aria-label="Subscribe to the newsletter"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-cream text-olive transition-colors hover:bg-white disabled:opacity-60"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {status === 'error' && (
        <p role="alert" className="mt-2 text-[0.78rem] text-[#e9bfa4]">
          {error}
        </p>
      )}
      <p className="mt-2 text-[0.72rem] text-cream/45">Monthly notes. Unsubscribe anytime.</p>
    </form>
  );
}
