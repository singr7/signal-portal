'use client';

import { useState } from 'react';
import { usePortalStore } from '@/lib/store';

interface Props {
  sectionId: string;
  sectionTitle: string;
  onClose: () => void;
}

export default function FeedbackModal({ sectionId, sectionTitle, onClose }: Props) {
  const { setFeedback } = usePortalStore();
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!text.trim()) return;
    setFeedback(sectionId, { comment: text.trim() });
    setSubmitted(true);
    setTimeout(onClose, 1400);
  };

  return (
    <div
      className="mt-3 rounded-[14px] p-6"
      style={{ background: 'var(--bg3)', border: '1px solid var(--border2)' }}
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3
            className="mb-1"
            style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--text)' }}
          >
            Leave a note
          </h3>
          <p style={{ fontSize: 12.5, color: 'var(--text2)' }}>
            Feedback on:{' '}
            <strong style={{ color: 'var(--text)' }}>{sectionTitle}</strong>
          </p>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text3)',
            fontSize: 16,
            cursor: 'pointer',
            padding: '4px',
            lineHeight: 1,
          }}
        >
          ✕
        </button>
      </div>

      {submitted ? (
        <div
          className="flex items-center gap-2 rounded-[10px] p-3 text-[12.5px]"
          style={{
            background: 'var(--teal-dim)',
            border: '1px solid var(--teal)',
            color: 'var(--teal)',
          }}
        >
          <span>✓</span>
          <span>Thanks! Your feedback shapes what we cover next.</span>
        </div>
      ) : (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What would you like more of? What missed the mark?"
            rows={4}
            className="mb-3 w-full resize-none rounded-[10px] p-3 text-[12.5px] leading-relaxed outline-none"
            style={{
              background: 'var(--bg4)',
              border: '1px solid var(--border2)',
              color: 'var(--text)',
              fontFamily: 'var(--font-sans)',
            }}
          />
          <button
            onClick={handleSubmit}
            className="w-full rounded-[10px] py-2.5 text-[12.5px] font-semibold transition-colors duration-150"
            style={{
              background: 'var(--accent)',
              color: '#09090b',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Submit Feedback
          </button>
        </>
      )}
    </div>
  );
}
