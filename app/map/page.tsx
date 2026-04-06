import CountryCard from '@/components/CountryCard';
import { COUNTRIES } from '@/lib/data/countries';

export default function MapPage() {
  const countries = Object.values(COUNTRIES);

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
          Issue #01 · March 2026
        </p>
        <h1
          className="mb-1.5 leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--text)' }}
        >
          Global AI Maturity Map
        </h1>
        <p style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.55, maxWidth: 560 }}>
          {countries.length} countries ranked on AI development maturity and ethics framework
          strength. Binary dimensions track startup ecosystems, frontier LLMs, patent output,
          research labs, and regulation.
        </p>

        {/* Legend */}
        <div className="mt-3.5 flex flex-wrap gap-5">
          {[
            { label: 'Maturity', color: 'var(--accent)' },
            { label: 'Ethics', color: 'var(--blue)' },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 1, 1, 0, 0].map((v, i) => (
                  <span
                    key={i}
                    className="inline-block h-2 w-2 rounded-full"
                    style={{
                      background: v ? color : 'var(--bg4)',
                      border: `1px solid ${v ? color : 'var(--border2)'}`,
                    }}
                  />
                ))}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text3)' }}>
                {label}
              </span>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span
              className="rounded px-1.5 py-0.5"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                background: 'var(--accent-dim)',
                color: 'var(--accent)',
                border: '1px solid rgba(228,248,127,.25)',
              }}
            >
              ✓ Active
            </span>
            <span
              className="rounded px-1.5 py-0.5"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                background: 'var(--bg4)',
                color: 'var(--text3)',
                border: '1px solid var(--border)',
              }}
            >
              ✗ Absent
            </span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-3">
        {countries.map((country) => (
          <CountryCard key={country.id} country={country} />
        ))}
      </div>
    </div>
  );
}
