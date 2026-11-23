import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot, left empty by real people
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[#e7ded4] bg-white px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-300';

  return (
    <section id="contact" className="border-t border-[#e7ded4] bg-[#faf8f5] py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center gap-2 mb-2">
          <Mail className="w-5 h-5 text-amber-700" />
          <h2 className="font-serif text-2xl font-bold text-stone-900">Got a question?</h2>
        </div>
        <p className="text-sm text-stone-600 mb-6">
          Ask us anything about a product or your routine. We will get back to you by email.
        </p>

        {status === 'sent' ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-3" role="status">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-emerald-900">Message sent</p>
              <p className="text-sm text-emerald-800">
                Thanks! Check your inbox for a confirmation. If you do not see it, look in spam.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-3 text-sm font-medium text-emerald-900 underline cursor-pointer"
              >
                Send another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-stone-700 mb-1">
                Your name
              </label>
              <input
                id="contact-name"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                required
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-stone-700 mb-1">
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={200}
                required
                autoComplete="email"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-stone-700 mb-1">
                Your question
              </label>
              <textarea
                id="contact-message"
                className={`${inputClass} min-h-28`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={2000}
                required
              />
            </div>
            {/* Honeypot: hidden from people and screen readers */}
            <div className="hidden" aria-hidden="true">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </label>
            </div>
            {status === 'error' && (
              <p className="text-sm text-red-700" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-800 disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
