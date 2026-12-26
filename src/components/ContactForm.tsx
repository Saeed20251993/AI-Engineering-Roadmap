import { useState, type ChangeEvent, type FormEvent } from 'react';
import { postJson } from '../lib/api';
import Button from './Button';

const topics = ['General enquiry', 'Classes & schedule', 'Private sessions', 'Studio hire', 'Press'];

const initialValues = { name: '', email: '', topic: topics[0], message: '' };

const fieldClasses =
  'w-full rounded-md border border-olive/25 bg-cream-soft px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-soft/60 transition-colors focus:border-olive focus:outline-none';

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [sentName, setSentName] = useState('');

  function update(field: keyof typeof initialValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setError('');

    try {
      await postJson('/api/contact', values);
      setSentName(values.name.split(' ')[0]);
      setStatus('success');
    } catch (submitError) {
      setStatus('error');
      setError(submitError instanceof Error ? submitError.message : 'Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-md border border-olive/20 bg-cream-soft p-8">
        <p className="font-serif text-[1.5rem] text-ink">Thank you, {sentName}.</p>
        <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-ink-soft">
          Your message is with the studio. We reply within one business day, usually sooner.
        </p>
        <Button
          variant="outline-olive"
          size="sm"
          className="mt-6"
          onClick={() => {
            setValues(initialValues);
            setStatus('idle');
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-soft"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={update('name')}
            className={`mt-2 ${fieldClasses}`}
            placeholder="Maya Ellison"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-soft"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={update('email')}
            className={`mt-2 ${fieldClasses}`}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-soft"
        >
          What is this about?
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={values.topic}
          onChange={update('topic')}
          className={`mt-2 ${fieldClasses}`}
        >
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-soft"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          value={values.message}
          onChange={update('message')}
          className={`mt-2 resize-y ${fieldClasses}`}
          placeholder="Tell us a little about your practice, or what you would like to know."
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-md border border-[#b4552f]/30 bg-[#b4552f]/10 px-3.5 py-2.5 text-[0.85rem] text-[#8d3f22]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" variant="olive" size="lg" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Send message'}
        </Button>
        <p className="text-[0.78rem] text-ink-soft">We reply within one business day.</p>
      </div>
    </form>
  );
}
