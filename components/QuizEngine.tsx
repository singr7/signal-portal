'use client';

import { useState } from 'react';
import type { QuizQuestion } from '@/lib/types';

interface Props {
  questions: QuizQuestion[];
  colorAccent?: string;
}

export default function QuizEngine({ questions, colorAccent = 'var(--accent)' }: Props) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[current];
  const total = questions.length;

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answerIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= total) {
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / total) * 100);
    return (
      <div
        className="rounded-[14px] px-6 py-10 text-center"
        style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--text3)',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}
        >
          Result
        </p>
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 56,
            color: colorAccent,
            lineHeight: 1.1,
            margin: '10px 0',
          }}
        >
          {score}/{total}
        </p>
        <p style={{ fontSize: 13.5, color: 'var(--text2)', marginBottom: 24 }}>
          {pct >= 80
            ? 'Signal expert. Impressive.'
            : pct >= 60
            ? 'Solid knowledge. Keep reading.'
            : 'More signal, less noise — keep up!'}
        </p>
        <button
          onClick={handleReset}
          className="rounded-[7px] px-6 py-2"
          style={{
            background: 'transparent',
            border: `1px solid ${colorAccent}`,
            color: colorAccent,
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            cursor: 'pointer',
          }}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden rounded-[14px]"
      style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
    >
      {/* Progress bar */}
      <div style={{ height: 3, background: 'var(--bg4)' }}>
        <div
          style={{
            height: '100%',
            background: colorAccent,
            width: `${(current / total) * 100}%`,
            transition: 'width .4s ease',
          }}
        />
      </div>

      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text3)' }}>
          Q {current + 1} / {total}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: colorAccent }}>
          {score} correct
        </span>
      </div>

      {/* Question */}
      <div className="px-4 py-4">
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 16,
            color: 'var(--text)',
            lineHeight: 1.55,
            marginBottom: 16,
          }}
        >
          {q.question}
        </p>

        <div className="space-y-2">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.answerIndex;
            const isSelected = i === selected;
            const answered = selected !== null;

            let bg = 'var(--bg4)';
            let borderColor = 'var(--border2)';
            let textColor = 'var(--text2)';

            if (answered) {
              if (isCorrect) {
                bg = 'rgba(45,212,191,.12)';
                borderColor = 'var(--teal)';
                textColor = 'var(--teal)';
              } else if (isSelected) {
                bg = 'rgba(249,113,113,.12)';
                borderColor = 'var(--red)';
                textColor = 'var(--red)';
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className="w-full rounded-[8px] px-3.5 py-2.5 text-left transition-all duration-150"
                style={{
                  background: bg,
                  border: `1px solid ${borderColor}`,
                  color: textColor,
                  fontSize: 13,
                  cursor: answered ? 'default' : 'pointer',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    opacity: 0.5,
                    marginRight: 10,
                  }}
                >
                  {['A', 'B', 'C', 'D'][i]}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {selected !== null && (
          <div
            className="mt-3 rounded-[8px] px-3.5 py-2.5"
            style={{ background: 'var(--bg4)', border: '1px solid var(--border)' }}
          >
            <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6 }}>
              {q.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Next button */}
      {selected !== null && (
        <div
          className="flex justify-end px-4 pb-4"
          style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}
        >
          <button
            onClick={handleNext}
            className="rounded-[7px] px-5 py-2"
            style={{
              background: 'transparent',
              border: `1px solid ${colorAccent}`,
              color: colorAccent,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              cursor: 'pointer',
            }}
          >
            {current + 1 >= total ? 'See Results →' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
}
