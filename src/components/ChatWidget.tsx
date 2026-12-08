import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import { MessageCircle, Send, X } from 'lucide-react';

type Msg = { role: 'user' | 'assistant'; content: string; sources?: string[] };

// Pinecone replies in Markdown. react-markdown ignores raw HTML, so this is safe to render.
const markdownComponents: Components = {
  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-stone-900">{children}</strong>,
  ul: ({ children }) => <ul className="mb-2 ml-4 list-disc space-y-1 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="mb-2 ml-4 list-decimal space-y-1 last:mb-0">{children}</ol>,
  li: ({ children }) => <li className="pl-0.5">{children}</li>,
  h1: ({ children }) => <p className="mb-1 mt-2 font-semibold text-stone-900">{children}</p>,
  h2: ({ children }) => <p className="mb-1 mt-2 font-semibold text-stone-900">{children}</p>,
  h3: ({ children }) => <p className="mb-1 mt-2 font-semibold text-stone-900">{children}</p>,
  // Never auto-load images from model output: a poisoned document could otherwise make the
  // visitor's browser request an attacker URL (leaks IP and anything encoded in the URL).
  img: () => null,
  a: ({ children, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline">
      {children}
    </a>
  ),
};

const GREETING: Msg = {
  role: 'assistant',
  content: 'Hi! Ask me anything about No Cap, skincare picks or how the scan works.',
};

export const ChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, loading, open]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Skip the canned greeting; only real turns go to the assistant.
        body: JSON.stringify({ messages: next.slice(1).map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setMessages([...next, { role: 'assistant', content: data.reply, sources: data.sources }]);
    } catch (err) {
      setMessages([
        ...next,
        { role: 'assistant', content: err instanceof Error ? err.message : 'Something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Chat"
          className="fixed bottom-40 right-4 z-[70] md:bottom-24 flex h-[28rem] max-h-[70vh] w-[22rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#e7ded4] bg-white shadow-xl"
        >
          <div className="flex items-center justify-between bg-stone-900 px-4 py-3 text-[#faf8f5]">
            <span className="text-sm font-semibold">Ask No Cap</span>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="opacity-80 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div ref={logRef} className="flex flex-1 flex-col gap-2 overflow-y-auto bg-[#faf8f5] p-3" aria-live="polite">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] break-words rounded-xl px-3 py-2 text-sm ${
                  m.role === 'user'
                    ? 'self-end whitespace-pre-wrap bg-stone-900 text-white'
                    : 'self-start border border-[#e7ded4] bg-white text-stone-800'
                }`}
              >
                {m.role === 'user' ? (
                  m.content
                ) : (
                  <ReactMarkdown components={markdownComponents}>{m.content}</ReactMarkdown>
                )}
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-1 text-[11px] text-stone-500">Source: {m.sources.join(', ')}</div>
                )}
              </div>
            ))}
            {loading && (
              <div className="self-start rounded-xl border border-[#e7ded4] bg-white px-3 py-2 text-sm text-stone-500">
                Thinking…
              </div>
            )}
          </div>
          <form onSubmit={send} className="flex border-t border-[#e7ded4]">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Type your question…"
              className="flex-1 px-3 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="px-4 text-stone-900 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="fixed bottom-24 right-4 z-[70] md:bottom-4 flex h-14 w-14 items-center justify-center rounded-full bg-stone-900 text-[#faf8f5] shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </>
  );
};
