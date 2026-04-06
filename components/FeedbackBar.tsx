'use client';

import { usePortalStore } from '@/lib/store';

interface Props {
  sectionId: string;
  baseUpCount: number;
  baseDownCount: number;
  onNoteClick: () => void;
}

export default function FeedbackBar({
  sectionId,
  baseUpCount,
  baseDownCount,
  onNoteClick,
}: Props) {
  const { feedbackMap, setFeedback } = usePortalStore();
  const fb = feedbackMap[sectionId] ?? { liked: false, disliked: false, comment: '' };

  const handleUp = () =>
    setFeedback(sectionId, { liked: !fb.liked, disliked: false });

  const handleDown = () =>
    setFeedback(sectionId, { disliked: !fb.disliked, liked: false });

  const upCount = baseUpCount + (fb.liked ? 1 : 0);
  const downCount = baseDownCount + (fb.disliked ? 1 : 0);

  return (
    <div
      className="flex items-center gap-2.5 px-3.5 py-2"
      style={{ borderTop: '1px solid var(--border)', background: 'var(--bg4)' }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--text3)',
          marginRight: 'auto',
        }}
      >
        Rate
      </span>

      {/* Thumbs up */}
      <button
        onClick={handleUp}
        className="flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] transition-all duration-150"
        style={{
          border: `1px solid ${fb.liked ? 'var(--accent)' : 'var(--border2)'}`,
          background: fb.liked ? 'var(--accent-dim)' : 'transparent',
          color: fb.liked ? 'var(--accent)' : 'var(--text2)',
          fontFamily: 'var(--font-sans)',
          cursor: 'pointer',
        }}
      >
        ▲{' '}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9 }}>{upCount}</span>
      </button>

      {/* Thumbs down */}
      <button
        onClick={handleDown}
        className="flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] transition-all duration-150"
        style={{
          border: `1px solid ${fb.disliked ? 'var(--red)' : 'var(--border2)'}`,
          background: fb.disliked ? 'var(--red-dim)' : 'transparent',
          color: fb.disliked ? 'var(--red)' : 'var(--text2)',
          fontFamily: 'var(--font-sans)',
          cursor: 'pointer',
        }}
      >
        ▼{' '}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9 }}>{downCount}</span>
      </button>

      {/* Note button */}
      <button
        onClick={onNoteClick}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text3)',
          fontSize: 10,
          cursor: 'pointer',
          fontFamily: 'var(--font-mono)',
          padding: '3px 5px',
          borderRadius: 4,
          transition: 'color .15s',
        }}
      >
        + note
      </button>
    </div>
  );
}
