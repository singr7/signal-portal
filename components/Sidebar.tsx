'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_DIGEST = [
  { href: '/digest',     icon: '◉', label: 'This Week',   badge: '35' },
  { href: '/map',        icon: '◌', label: 'World Map',   badge: null },
  { href: '/wall',       icon: '◈', label: 'Likes Wall',  badge: null },
];

const NAV_ENGAGE = [
  { href: '/quiz',       icon: '◇', label: 'Quiz',        badge: '5 Q' },
  { href: '/chat',       icon: '◎', label: 'Ask AI',      badge: null },
  { href: '/newsletter', icon: '◻', label: 'Newsletter',  badge: null },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href === '/digest' && pathname === '/');

  return (
    <aside
      className="fixed top-0 left-0 flex h-screen w-[210px] flex-col z-50"
      style={{ background: 'var(--bg2)', borderRight: '1px solid var(--border)' }}
    >
      {/* Logo */}
      <div className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div
          className="flex items-center gap-2"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--accent)' }}
        >
          <span
            className="pulse-dot inline-block h-2 w-2 rounded-full flex-shrink-0"
            style={{ background: 'var(--accent)' }}
          />
          Signal
        </div>
        <div
          className="mt-0.5"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--text3)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}
        >
          AI Intelligence Portal
        </div>
      </div>

      {/* Digest section */}
      <div className="px-2.5 pt-3">
        <NavLabel>Digest</NavLabel>
        {NAV_DIGEST.map((item) => (
          <NavItem key={item.href} {...item} active={isActive(item.href)} />
        ))}
      </div>

      {/* Engage section */}
      <div className="px-2.5 pt-3">
        <NavLabel>Engage</NavLabel>
        {NAV_ENGAGE.map((item) => (
          <NavItem key={item.href} {...item} active={isActive(item.href)} />
        ))}
      </div>

      {/* Special section */}
      <div className="px-2.5 pt-3">
        <NavLabel>Special</NavLabel>
        <Link
          href="/kids"
          className="mb-0.5 flex items-center gap-2.5 rounded-[7px] px-2.5 py-1.5 text-[12.5px] font-medium no-underline transition-all duration-150"
          style={{
            background: isActive('/kids')
              ? 'linear-gradient(135deg,rgba(255,100,100,.25),rgba(255,200,50,.25))'
              : 'linear-gradient(135deg,rgba(255,100,100,.15),rgba(255,200,50,.15))',
            border: '1px solid rgba(255,180,50,.25)',
            color: '#ffd166',
          }}
        >
          <span className="w-4 text-center text-[13px]">🚀</span>
          Kids &amp; Teens
        </Link>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom issue tag */}
      <div className="p-2.5" style={{ borderTop: '1px solid var(--border)' }}>
        <div
          className="flex items-center justify-between rounded-md px-2.5 py-1.5"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--text3)',
            background: 'var(--bg3)',
          }}
        >
          <span>Issue #01 · Mar 18, 2026</span>
          <span
            className="pulse-dot inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--accent)' }}
          />
        </div>
      </div>
    </aside>
  );
}

/* ── Sub-components ─────────────────────────────────────────────────────── */
function NavLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mb-1.5 px-2"
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 9,
        fontWeight: 600,
        letterSpacing: '2px',
        textTransform: 'uppercase',
        color: 'var(--text3)',
      }}
    >
      {children}
    </p>
  );
}

interface NavItemProps {
  href: string;
  icon: string;
  label: string;
  badge: string | null;
  active: boolean;
}

function NavItem({ href, icon, label, badge, active }: NavItemProps) {
  return (
    <Link
      href={href}
      className="mb-0.5 flex items-center gap-2.5 rounded-[7px] px-2.5 py-1.5 text-[12.5px] font-medium no-underline transition-all duration-150"
      style={{
        background: active ? 'var(--accent-dim)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text2)',
      }}
    >
      <span className="w-4 text-center text-[13px]">{icon}</span>
      {label}
      {badge && (
        <span
          className="ml-auto rounded px-1.5 py-px"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            background: active ? 'var(--accent-dim2)' : 'var(--bg4)',
            color: active ? 'var(--accent)' : 'var(--text3)',
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}
