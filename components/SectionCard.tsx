'use client';

import { useState } from 'react';
import type { Section, Story } from '@/lib/types';
import FeedbackBar from '@/components/FeedbackBar';

export interface SectionMeta {
  num: string;
  cat: string;
  dotColor: string;
  colorClass: string;
  tagClass: string;
  upCount: number;
  downCount: number;
}

interface Props {
  section: Section;
  meta: SectionMeta;
  onNoteClick: (sectionId: string) => void;
}

export default function SectionCard({ section, meta, onNoteClick }: Props) {
  const [expanded, setExpanded] = useState(false);

  const isResearch = section.id === 'research-highlights';
  const top3 = section.stories.slice(0, 3);
  const rest = section.stories.slice(3);

  return (
    <div
      className="overflow-hidden rounded-[14px] transition-colors duration-200"
      style={{
        background: 'var(--bg3)',
        border: '1px solid var(--border)',
        gridColumn: isResearch ? 'span 2' : undefined,
      }}
      data-cat={meta.cat}
    >
      {/* ── Section header ─────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-center">
          <span
            className="mr-2 rounded px-1.5 py-px"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--text3)',
              background: 'var(--bg4)',
            }}
          >
            {meta.num}
          </span>
          <span
            className="mr-1.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full"
            style={{ background: meta.dotColor }}
          />
          <span className={`text-[13px] font-semibold ${meta.colorClass}`}>
            {section.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className="rounded px-1.5 py-px"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--text3)',
              background: 'var(--bg4)',
            }}
          >
            {section.stories.length}
          </span>
          {rest.length > 0 && !isResearch && (
            <button
              onClick={() => setExpanded((e) => !e)}
              style={{
                background: 'none',
                border: 'none',
                color: expanded ? 'var(--accent)' : 'var(--text3)',
                fontSize: 12,
                cursor: 'pointer',
                padding: '3px',
                transition: 'transform .3s, color .15s',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                display: 'inline-flex',
              }}
            >
              ▾
            </button>
          )}
        </div>
      </div>

      {/* ── Research: 4-col grid for all stories ──────────────── */}
      {isResearch ? (
        <div className="grid grid-cols-4">
          {section.stories.map((story) => (
            <StoryRow key={story.id} story={story} tagClass={meta.tagClass} showArxiv />
          ))}
        </div>
      ) : (
        <>
          {/* Top 3 always visible */}
          {top3.map((story) => (
            <StoryRow key={story.id} story={story} tagClass={meta.tagClass} />
          ))}

          {/* Expandable remaining stories */}
          {rest.length > 0 && (
            <div
              style={{
                maxHeight: expanded ? `${rest.length * 72}px` : 0,
                overflow: 'hidden',
                transition: 'max-height .35s ease',
              }}
            >
              {rest.map((story) => (
                <StoryRow key={story.id} story={story} tagClass={meta.tagClass} />
              ))}
            </div>
          )}
        </>
      )}

      {/* ── Feedback bar ───────────────────────────────────────── */}
      <FeedbackBar
        sectionId={section.id}
        baseUpCount={meta.upCount}
        baseDownCount={meta.downCount}
        onNoteClick={() => onNoteClick(section.id)}
      />
    </div>
  );
}

/* ── Story row ──────────────────────────────────────────────────────────── */
function StoryRow({
  story,
  tagClass,
  showArxiv = false,
}: {
  story: Story;
  tagClass: string;
  showArxiv?: boolean;
}) {
  return (
    <div
      className="story-hover cursor-pointer px-3.5 py-2.5"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      {showArxiv && (
        <p
          className="mb-0.5"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text3)' }}
        >
          {story.source}
        </p>
      )}
      <p
        className="mb-1 leading-snug"
        style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text)', lineHeight: 1.38 }}
      >
        {story.headline}
      </p>
      <div className="flex items-center gap-1.5">
        {!showArxiv && (
          <span
            style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text3)' }}
          >
            {story.source}
          </span>
        )}
        <span
          className={`rounded px-1.5 py-px ${tagClass}`}
          style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5 }}
        >
          {story.tag}
        </span>
      </div>
    </div>
  );
}
