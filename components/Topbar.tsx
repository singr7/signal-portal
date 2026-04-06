'use client';

import { usePathname } from 'next/navigation';
import { usePortalStore, type ActiveFilter } from '@/lib/store';

const PAGE_TITLES: Record<string, string> = {
  '/':           'This Week in AI',
  '/digest':     'This Week in AI',
  '/map':        'AI World Map',
  '/quiz':       'Knowledge Quiz',
  '/newsletter': 'Subscribe',
  '/chat':       'Ask AI',
  '/wall':       'Likes Wall',
  '/kids':       'Kids & Teens Corner',
};

const FILTER_CHIPS: { id: ActiveFilter; label: string }[] = [
  { id: 'all',      label: 'All' },
  { id: 'labs',     label: 'Labs' },
  { id: 'oss',      label: 'Open Source' },
  { id: 'research', label: 'Research' },
];

export default function Topbar() {
  const pathname = usePathname();
  const { activeFilter, setActiveFilter } = usePortalStore();

  const title = PAGE_TITLES[pathname] ?? 'Signal';
  const showFilters = pathname === '/digest' || pathname === '/';

  return (
    <header
      className="sticky top-0 z-40 flex h-12 items-center justify-between px-5"
      style={{
        background: 'rgba(9,9,11,.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Page title */}
      <span
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 16,
          color: 'var(--text)',
        }}
      >
        {title}
      </span>

      {/* Filter chips — only visible on digest page */}
      {showFilters && (
        <div className="flex items-center gap-2">
          {FILTER_CHIPS.map((chip) => {
            const active = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => setActiveFilter(chip.id)}
                className="cursor-pointer rounded-[5px] px-2.5 py-0.5 transition-all duration-150"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  border: '1px solid',
                  borderColor: active ? 'var(--accent)' : 'var(--border2)',
                  background: active ? 'var(--accent-dim)' : 'var(--bg3)',
                  color: active ? 'var(--accent)' : 'var(--text2)',
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
