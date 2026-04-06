'use client';

import { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '@/lib/types';

const SUGGESTIONS = [
  'What happened with Anthropic and the Pentagon?',
  "Tell me about Cursor's $9.9B valuation",
  'What is Qwen 3.5 and why is it significant?',
  'What are the top AI safety concerns in healthcare?',
];

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    // Build history for the API (exclude the current message — it's passed as `message`)
    const history = messages.map((m) => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: content, history }),
      });

      if (!res.ok) throw new Error('API error');

      const data = await res.json();
      const reply: string = data?.reply ?? 'No response received.';

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: reply,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Something went wrong. Please try again.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex flex-1 flex-col overflow-hidden rounded-[14px]"
      style={{
        background: 'var(--bg3)',
        border: '1px solid var(--border)',
        minHeight: 460,
      }}
    >
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 ? (
          <div>
            <p style={{ fontSize: 12.5, color: 'var(--text3)', marginBottom: 12 }}>
              Suggested questions:
            </p>
            <div className="space-y-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="block w-full rounded-[8px] px-3.5 py-2.5 text-left transition-colors duration-150"
                  style={{
                    background: 'var(--bg4)',
                    border: '1px solid var(--border2)',
                    fontSize: 12.5,
                    color: 'var(--text2)',
                    cursor: 'pointer',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className="max-w-[80%] rounded-[10px] px-3.5 py-2.5"
                style={{
                  background: m.role === 'user' ? 'var(--accent-dim)' : 'var(--bg4)',
                  border: `1px solid ${
                    m.role === 'user' ? 'rgba(228,248,127,.3)' : 'var(--border)'
                  }`,
                  fontSize: 13,
                  color: m.role === 'user' ? 'var(--accent)' : 'var(--text)',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {m.content}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex justify-start">
            <div
              className="rounded-[10px] px-3.5 py-2.5"
              style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
            >
              <span style={{ color: 'var(--text3)', fontSize: 13 }}>···</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div
        className="flex items-center gap-2 px-3.5 py-3"
        style={{ borderTop: '1px solid var(--border)' }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          placeholder="Ask about this week's AI signal…"
          disabled={loading}
          className="flex-1 rounded-[7px] px-3 py-2"
          style={{
            background: 'var(--bg4)',
            border: '1px solid var(--border2)',
            color: 'var(--text)',
            fontSize: 13,
            outline: 'none',
          }}
        />
        <button
          onClick={() => send(input)}
          disabled={loading || !input.trim()}
          className="rounded-[7px] px-4 py-2"
          style={{
            background: loading || !input.trim() ? 'var(--bg4)' : 'var(--accent-dim)',
            border: `1px solid ${
              loading || !input.trim() ? 'var(--border2)' : 'var(--accent)'
            }`,
            color: loading || !input.trim() ? 'var(--text3)' : 'var(--accent)',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            cursor: loading || !input.trim() ? 'default' : 'pointer',
            transition: 'all .15s',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
