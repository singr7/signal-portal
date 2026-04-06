'use client';

import { useState } from 'react';
import { WALL_DATA } from '@/lib/data/wall';

export default function WallPage() {
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div
        className="rounded-[14px] px-5 py-4"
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
          Community · Issue #01
        </p>
        <h1
          className="leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--text)' }}
        >
          Likes Wall
        </h1>
        <p style={{ fontSize: 12.5, color: 'var(--text2)', marginTop: 4 }}>
          Most-liked stories from Issue #01 — ranked by reader signal.
        </p>
      </div>

      {/* Wall cards */}
      <div className="space-y-2">
        {WALL_DATA.map((item, idx) => {
          const isLiked = liked.has(item.id);
          const count = item.likes + (isLiked ? 1 : 0);

          return (
            <div
              key={item.id}
              className="relative flex items-center gap-3 overflow-hidden rounded-[14px] px-4 py-3"
              style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
            >
              {/* Heat overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `rgba(228,248,127,${item.heatOpacity * 0.04})`,
                }}
              />

              {/* Rank */}
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text3)',
                  flexShrink: 0,
                  width: 22,
                  textAlign: 'right',
                }}
              >
                #{idx + 1}
              </span>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <p
                  className="mb-0.5 font-medium leading-snug"
                  style={{ fontSize: 13, color: 'var(--text)' }}
                >
                  {item.title}
                </p>
                <span
                  className={item.colorClass}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}
                >
                  {item.section}
                </span>
              </div>

              {/* Like button */}
              <button
                onClick={() => toggle(item.id)}
                className="flex flex-shrink-0 items-center gap-1.5 rounded-[7px] px-3 py-1.5"
                style={{
                  background: isLiked ? 'var(--accent-dim)' : 'var(--bg4)',
                  border: `1px solid ${isLiked ? 'var(--accent)' : 'var(--border2)'}`,
                  color: isLiked ? 'var(--accent)' : 'var(--text3)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  cursor: 'pointer',
                  transition: 'all .15s',
                }}
              >
                ▲{' '}
                <span>{count}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
