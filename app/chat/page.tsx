import ChatWindow from '@/components/ChatWindow';

export default function ChatPage() {
  return (
    <div className="flex h-full flex-col gap-4">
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
          Powered by Claude · Sonnet 4.6
        </p>
        <h1
          className="leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--text)' }}
        >
          Ask Signal AI
        </h1>
        <p style={{ fontSize: 12.5, color: 'var(--text2)', marginTop: 4 }}>
          Ask anything about this week&apos;s AI news. Answers grounded in Issue #01.
        </p>
      </div>

      <ChatWindow />
    </div>
  );
}
