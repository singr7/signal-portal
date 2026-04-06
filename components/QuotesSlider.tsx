'use client';

import { useEffect } from 'react';
import type { Quote } from '@/lib/types';
import { usePortalStore } from '@/lib/store';

const AVATAR_STYLES: Record<string, { bg: string; color: string }> = {
  DA:  { bg: 'rgba(228,248,127,.15)',  color: 'var(--accent)'  },
  SP:  { bg: 'rgba(96,165,250,.15)',   color: 'var(--blue)'    },
  CDF: { bg: 'rgba(167,139,250,.15)',  color: 'var(--purple)'  },
  FS:  { bg: 'rgba(251,146,60,.15)',   color: 'var(--orange)'  },
  MR:  { bg: 'rgba(45,212,191,.15)',   color: 'var(--teal)'    },
};

interface Props {
  quotes: Quote[];
}

export default function QuotesSlider({ quotes }: Props) {
  const { quoteIndex, setQuoteIndex } = usePortalStore();
  const total = quotes.length;

  const go = (i: number) => setQuoteIndex(((i % total) + total) % total);

  // Auto-advance every 6 seconds; resets on manual navigation
  useEffect(() => {
    const id = setInterval(() => setQuoteIndex((quoteIndex + 1) % total), 6000);
    return () => clearInterval(id);
  }, [quoteIndex, total]);

  return (
    <div
      className="relative overflow-hidden rounded-[14px]"
      style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
    >
      {/* Sliding track */}
      <div
        className="flex"
        style={{
          transform: `translateX(-${quoteIndex * 100}%)`,
          transition: 'transform .6s cubic-bezier(.4,0,.2,1)',
        }}
      >
        {quotes.map((q) => {
          const av = AVATAR_STYLES[q.initials] ?? {
            bg: 'rgba(255,255,255,.1)',
            color: 'var(--text2)',
          };
          return (
            <div key={q.id} className="relative min-w-full py-4 pl-5 pr-16">
              {/* Decorative opening quote */}
              <span
                className="pointer-events-none absolute left-4 top-3 select-none"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 48,
                  color: 'var(--accent)',
                  lineHeight: 0.8,
                  opacity: 0.3,
                }}
              >
                &ldquo;
              </span>

              <blockquote
                className="mb-2.5 pl-7"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 15,
                  color: 'var(--text)',
                  lineHeight: 1.55,
                }}
              >
                {q.text}
              </blockquote>

              <div className="flex items-center gap-2.5 pl-7">
                <span
                  className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{
                    background: av.bg,
                    color: av.color,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {q.initials}
                </span>
                <div>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: 'var(--text)' }}
                  >
                    {q.name}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: 'var(--text3)',
                    }}
                  >
                    {q.role}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dot navigation — right edge vertical */}
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1.5">
        {quotes.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className="h-1.5 w-1.5 rounded-full transition-all duration-200"
            style={{
              background: i === quoteIndex ? 'var(--accent)' : 'var(--bg4)',
              border: `1px solid ${i === quoteIndex ? 'var(--accent)' : 'var(--border2)'}`,
              cursor: 'pointer',
            }}
          />
        ))}
      </div>

      {/* Arrow buttons — bottom-right */}
      <div className="absolute bottom-3.5 right-4 flex gap-1.5">
        {(['‹', '›'] as const).map((arrow, idx) => (
          <button
            key={arrow}
            onClick={() => go(quoteIndex + (idx === 0 ? -1 : 1))}
            className="flex h-6 w-6 items-center justify-center rounded-[5px] transition-all duration-150"
            style={{
              background: 'var(--bg4)',
              border: '1px solid var(--border2)',
              fontSize: 14,
              color: 'var(--text2)',
              cursor: 'pointer',
            }}
          >
            {arrow}
          </button>
        ))}
      </div>
    </div>
  );
}
