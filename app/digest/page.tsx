import { QUOTES } from '@/lib/data/quotes';
import { SECTIONS } from '@/lib/data/stories';
import QuotesSlider from '@/components/QuotesSlider';
import SectionGrid from '@/components/SectionGrid';

export default function DigestPage() {
  return (
    <div className="space-y-3.5">

      {/* 1 ── Compact Hero ─────────────────────────────────────────────────── */}
      <div
        className="relative grid items-center gap-5 overflow-hidden rounded-[14px] px-5 py-4"
        style={{
          gridTemplateColumns: '1fr auto',
          background: 'var(--bg3)',
          border: '1px solid var(--border)',
        }}
      >
        {/* Radial glow top-right */}
        <div
          className="pointer-events-none absolute -top-10 right-0 h-40 w-48"
          style={{
            background:
              'radial-gradient(circle, rgba(228,248,127,.07) 0%, transparent 70%)',
          }}
        />

        {/* Left: label + headline + desc */}
        <div>
          <p
            className="mb-1.5"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--accent)',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            Issue #01 · March 18, 2026
          </p>
          <h1
            className="mb-1 leading-tight"
            style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--text)' }}
          >
            The AI news that{' '}
            <em style={{ color: 'var(--accent)' }}>actually matters.</em>
          </h1>
          <p
            style={{
              fontSize: 12,
              color: 'var(--text2)',
              lineHeight: 1.55,
              maxWidth: 500,
            }}
          >
            Anthropic vs the Pentagon · Gemini 3 drops · Open-source video leaps
            forward · Healthcare AI consolidates. No fluff — all signal.
          </p>
        </div>

        {/* Right: stat blocks */}
        <div className="flex flex-shrink-0 gap-5">
          {[
            { num: '35+', lbl: 'Stories'  },
            { num: '7',   lbl: 'Sections' },
            { num: '4',   lbl: 'Labs'     },
          ].map((s) => (
            <div key={s.lbl} className="text-center">
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 22,
                  color: 'var(--accent)',
                  lineHeight: 1,
                }}
              >
                {s.num}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--text3)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginTop: 2,
                }}
              >
                {s.lbl}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2 ── Featured Bar ─────────────────────────────────────────────────── */}
      <div
        className="flex items-center gap-3.5 rounded-[14px] px-4 py-3"
        style={{ background: 'var(--bg3)', border: '1px solid var(--accent)' }}
      >
        <span
          className="flex-shrink-0 rounded-md px-2.5 py-1"
          style={{
            background: 'var(--accent-dim)',
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          Big Story
        </span>
        <div>
          <p
            className="mb-0.5 text-sm font-semibold leading-snug"
            style={{ color: 'var(--text)' }}
          >
            Anthropic vs. the Pentagon: Claude banned from military systems —
            150 retired judges file in support, Claude hits #1 on both app stores
          </p>
          <p style={{ fontSize: 11.5, color: 'var(--text2)' }}>
            DoD labeled Anthropic an &ldquo;unacceptable supply chain risk&rdquo;.
            DAU up 140%+ since January.
          </p>
        </div>
      </div>

      {/* 3 ── Quotes Slider ────────────────────────────────────────────────── */}
      <QuotesSlider quotes={QUOTES} />

      {/* 4 ── Section Grid ─────────────────────────────────────────────────── */}
      <SectionGrid sections={SECTIONS} />

      {/* Footer */}
      <p
        className="pb-4 text-center"
        style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text3)' }}
      >
        Next issue drops March 25, 2026 &nbsp;·&nbsp;{' '}
        <a
          href="/newsletter"
          style={{ color: 'var(--accent)', textDecoration: 'none' }}
        >
          Subscribe →
        </a>
      </p>
    </div>
  );
}
