import QuizEngine from '@/components/QuizEngine';
import { KIDS_QUIZ } from '@/lib/data/quiz';

const KIDS_STORIES = [
  {
    emoji: '⚔️',
    title: 'Claude vs. The Pentagon',
    color: 'var(--accent)',
    desc: 'The US military tried to ban an AI — and millions downloaded it to show support, pushing it to #1 on both app stores!',
  },
  {
    emoji: '🎬',
    title: 'AI Makes 4K Videos',
    color: 'var(--blue)',
    desc: 'A free tool called LTX 2.3 can turn your written description into a real 4K video with sound — all in one pass.',
  },
  {
    emoji: '🧠',
    title: 'Small AI Beats Giant AI',
    color: 'var(--purple)',
    desc: "Qwen 3.5's tiny 9B model beat a model 13× bigger by using smarter training — proving brains beat brawn!",
  },
];

export default function KidsPage() {
  return (
    <div className="space-y-4">
      {/* Hero */}
      <div
        className="rounded-[14px] px-5 py-5"
        style={{
          background: 'linear-gradient(135deg, rgba(255,100,100,.12), rgba(255,200,50,.12))',
          border: '1px solid rgba(255,200,50,.2)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: '#ffd166',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Kids &amp; Teens · Issue #01
        </p>
        <h1
          className="mb-2 leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 24, color: 'var(--text)' }}
        >
          This Week in AI —{' '}
          <em style={{ color: '#ffd166' }}>explained simply.</em>
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55, maxWidth: 520 }}>
          Big things happened in AI this week. Here&apos;s what it all means — no jargon, just the story.
        </p>
      </div>

      {/* Story cards */}
      <div className="grid grid-cols-3 gap-3">
        {KIDS_STORIES.map((s) => (
          <div
            key={s.title}
            className="rounded-[14px] px-4 py-4"
            style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
          >
            <div className="mb-2.5" style={{ fontSize: 32, lineHeight: 1 }}>
              {s.emoji}
            </div>
            <p className="mb-1.5 font-semibold" style={{ fontSize: 13.5, color: s.color }}>
              {s.title}
            </p>
            <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.55 }}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Quiz header */}
      <div
        className="rounded-[14px] px-5 py-4"
        style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: '#ffd166',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          Quiz Time · {KIDS_QUIZ.length} Questions
        </p>
        <h2
          style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--text)' }}
        >
          Did you get the signal?
        </h2>
      </div>

      <QuizEngine questions={KIDS_QUIZ} colorAccent="#ffd166" />
    </div>
  );
}
