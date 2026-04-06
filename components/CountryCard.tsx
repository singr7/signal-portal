'use client';

import { useState } from 'react';
import type { Country } from '@/lib/types';

const DIM_LABELS: Record<string, string> = {
  startups: 'Startups',
  llms: 'LLMs',
  patents: 'Patents',
  labs: 'Labs',
  regulation: 'Regulation',
};

function Dots({ value, max = 5, color }: { value: number; max?: number; color: string }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className="inline-block h-2 w-2 rounded-full"
          style={{
            background: i < value ? color : 'var(--bg4)',
            border: `1px solid ${i < value ? color : 'var(--border2)'}`,
          }}
        />
      ))}
    </div>
  );
}

interface Props {
  country: Country;
}

export default function CountryCard({ country }: Props) {
  const [expanded, setExpanded] = useState(false);
  const dims = Object.entries(country.dims) as [string, 0 | 1][];

  return (
    <div
      className="overflow-hidden rounded-[14px]"
      style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <span style={{ fontSize: 26, lineHeight: 1, flexShrink: 0 }}>{country.flag}</span>
        <div className="min-w-0">
          <p className="font-semibold leading-tight" style={{ fontSize: 13.5, color: 'var(--text)' }}>
            {country.name}
          </p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text3)', marginTop: 1 }}>
            {country.region}
          </p>
        </div>
      </div>

      {/* Maturity + Ethics */}
      <div className="grid grid-cols-2 gap-3 px-4 py-3">
        <div>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--text3)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: 6,
            }}
          >
            Maturity
          </p>
          <Dots value={country.maturity} color="var(--accent)" />
        </div>
        <div>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--text3)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: 6,
            }}
          >
            Ethics
          </p>
          <Dots value={country.ethics} color="var(--blue)" />
        </div>
      </div>

      {/* Dimension badges */}
      <div className="flex flex-wrap gap-1.5 px-4 pb-3">
        {dims.map(([key, val]) => (
          <span
            key={key}
            className="rounded px-1.5 py-0.5"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              background: val ? 'var(--accent-dim)' : 'var(--bg4)',
              color: val ? 'var(--accent)' : 'var(--text3)',
              border: `1px solid ${val ? 'rgba(228,248,127,.25)' : 'var(--border)'}`,
            }}
          >
            {val ? '✓' : '✗'} {DIM_LABELS[key]}
          </span>
        ))}
      </div>

      {/* Note */}
      <div className="px-4 pb-3.5" style={{ borderTop: '1px solid var(--border)' }}>
        <p
          className="mt-2.5"
          style={{
            fontSize: 11.5,
            color: 'var(--text2)',
            lineHeight: 1.55,
            display: expanded ? undefined : '-webkit-box',
            WebkitLineClamp: expanded ? undefined : 2,
            WebkitBoxOrient: expanded ? undefined : ('vertical' as const),
            overflow: expanded ? undefined : 'hidden',
          }}
        >
          {country.note}
        </p>
        <button
          onClick={() => setExpanded((e) => !e)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--accent)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            marginTop: 4,
          }}
        >
          {expanded ? 'less ↑' : 'more ↓'}
        </button>
      </div>
    </div>
  );
}
