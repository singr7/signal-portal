'use client';

import { useState } from 'react';

const PAST_ISSUES = [
  {
    num: '#01',
    date: 'March 18, 2026',
    title: 'Anthropic vs Pentagon · Gemini 3 · Cursor $9.9B · Qwen 3.5',
    href: '/digest',
  },
];

export default function NewsletterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div
        className="rounded-[14px] px-5 py-5"
        style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--accent)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          Weekly · Free · No Ads
        </p>
        <h1
          className="mb-1.5 leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--text)' }}
        >
          Never miss{' '}
          <em style={{ color: 'var(--accent)' }}>the signal.</em>
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55, maxWidth: 480 }}>
          Every Tuesday — the AI news that matters, curated from 200+ sources down to pure
          signal. No ads. No noise.
        </p>

        <div className="mt-4 flex flex-wrap gap-4">
          {[
            { num: '35+', lbl: 'Stories/issue' },
            { num: '7', lbl: 'Sections' },
            { num: '200+', lbl: 'Sources tracked' },
          ].map((s) => (
            <div key={s.lbl}>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 20,
                  color: 'var(--accent)',
                  marginRight: 6,
                }}
              >
                {s.num}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--text3)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                {s.lbl}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription form */}
      <div
        className="rounded-[14px] px-5 py-5"
        style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
      >
        {submitted ? (
          <div className="py-4 text-center">
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 22,
                color: 'var(--accent)',
                marginBottom: 8,
              }}
            >
              You&apos;re in. ✓
            </p>
            <p style={{ fontSize: 13, color: 'var(--text2)' }}>
              First issue arrives next Tuesday. Check your spam folder just in case.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--text3)',
                  display: 'block',
                  marginBottom: 6,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                Name (optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ada Lovelace"
                className="w-full rounded-[7px] px-3.5 py-2.5"
                style={{
                  background: 'var(--bg4)',
                  border: '1px solid var(--border2)',
                  color: 'var(--text)',
                  fontSize: 13,
                  outline: 'none',
                }}
              />
            </div>
            <div>
              <label
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--text3)',
                  display: 'block',
                  marginBottom: 6,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                Email address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ada@example.com"
                required
                className="w-full rounded-[7px] px-3.5 py-2.5"
                style={{
                  background: 'var(--bg4)',
                  border: '1px solid var(--border2)',
                  color: 'var(--text)',
                  fontSize: 13,
                  outline: 'none',
                }}
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-[7px] py-2.5 font-semibold"
              style={{
                background: 'var(--accent)',
                color: '#09090b',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                cursor: 'pointer',
                border: 'none',
                letterSpacing: '0.5px',
              }}
            >
              Subscribe →
            </button>
            <p style={{ fontSize: 11, color: 'var(--text3)', textAlign: 'center' }}>
              Unsubscribe any time. No spam, ever.
            </p>
          </form>
        )}
      </div>

      {/* Past issues */}
      <div
        className="overflow-hidden rounded-[14px]"
        style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
      >
        <div className="px-5 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: 'var(--text3)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}
          >
            Past Issues
          </p>
        </div>
        {PAST_ISSUES.map((issue) => (
          <a
            key={issue.num}
            href={issue.href}
            className="flex items-center justify-between px-5 py-3.5 transition-colors duration-150"
            style={{
              borderBottom: '1px solid var(--border)',
              textDecoration: 'none',
            }}
          >
            <div>
              <div className="mb-0.5 flex items-center gap-2">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: 'var(--accent)',
                  }}
                >
                  Issue {issue.num}
                </span>
                <span
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text3)' }}
                >
                  {issue.date}
                </span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{issue.title}</p>
            </div>
            <span style={{ color: 'var(--text3)', fontSize: 14, flexShrink: 0, marginLeft: 12 }}>
              →
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
