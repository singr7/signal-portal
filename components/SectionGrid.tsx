'use client';

import { useState } from 'react';
import type { Section } from '@/lib/types';
import { usePortalStore } from '@/lib/store';
import SectionCard from '@/components/SectionCard';
import FeedbackModal from '@/components/FeedbackModal';

interface SectionMeta {
  num: string;
  cat: string;
  dotColor: string;
  colorClass: string;
  tagClass: string;
  upCount: number;
  downCount: number;
}

export const SECTION_META: Record<string, SectionMeta> = {
  'major-ai-labs':      { num: '01', cat: 'labs',     dotColor: 'var(--accent)',  colorClass: 'col-labs',     tagClass: 'tag-labs',     upCount: 24, downCount: 3  },
  'open-source':        { num: '02', cat: 'oss',      dotColor: 'var(--blue)',    colorClass: 'col-oss',      tagClass: 'tag-oss',      upCount: 31, downCount: 2  },
  'healthcare-ai':      { num: '03', cat: 'health',   dotColor: 'var(--red)',     colorClass: 'col-health',   tagClass: 'tag-health',   upCount: 18, downCount: 5  },
  'coding-enterprise':  { num: '04', cat: 'code',     dotColor: 'var(--orange)',  colorClass: 'col-code',     tagClass: 'tag-code',     upCount: 42, downCount: 1  },
  'ai-security':        { num: '05', cat: 'security', dotColor: 'var(--purple)',  colorClass: 'col-sec',      tagClass: 'tag-sec',      upCount: 29, downCount: 7  },
  'creative-design':    { num: '06', cat: 'creative', dotColor: 'var(--teal)',    colorClass: 'col-creative', tagClass: 'tag-creative', upCount: 35, downCount: 4  },
  'research-highlights':{ num: '07', cat: 'research', dotColor: 'var(--text2)',   colorClass: 'col-research', tagClass: 'tag-research', upCount: 19, downCount: 2  },
};

// Sections visible per filter chip
const FILTER_CATS: Record<string, string[]> = {
  all:      ['labs', 'oss', 'health', 'code', 'security', 'creative', 'research'],
  labs:     ['labs'],
  oss:      ['oss'],
  research: ['research'],
};

interface Props {
  sections: Section[];
}

export default function SectionGrid({ sections }: Props) {
  const { activeFilter } = usePortalStore();
  const [modalSectionId, setModalSectionId] = useState<string | null>(null);

  const visibleCats = FILTER_CATS[activeFilter] ?? FILTER_CATS.all;
  const visible = sections.filter((s) => {
    const meta = SECTION_META[s.id];
    return meta && visibleCats.includes(meta.cat);
  });

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {visible.map((section) => {
          const meta = SECTION_META[section.id];
          if (!meta) return null;
          return (
            <SectionCard
              key={section.id}
              section={section}
              meta={meta}
              onNoteClick={setModalSectionId}
            />
          );
        })}
      </div>

      {/* Inline feedback modal — not fixed, rendered below the grid */}
      {modalSectionId && (
        <FeedbackModal
          sectionId={modalSectionId}
          sectionTitle={
            sections.find((s) => s.id === modalSectionId)?.title ?? ''
          }
          onClose={() => setModalSectionId(null)}
        />
      )}
    </>
  );
}
