import QuizEngine from '@/components/QuizEngine';
import { ADULT_QUIZ } from '@/lib/data/quiz';

export default function QuizPage() {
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
          Issue #01 · {ADULT_QUIZ.length} Questions
        </p>
        <h1
          className="mb-1.5 leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--text)' }}
        >
          How well did you{' '}
          <em style={{ color: 'var(--accent)' }}>read the signal?</em>
        </h1>
        <p style={{ fontSize: 12.5, color: 'var(--text2)' }}>
          Test your knowledge of this week&apos;s biggest AI stories.
        </p>
      </div>

      <QuizEngine questions={ADULT_QUIZ} />
    </div>
  );
}
