import type { KidsCard as KidsCardType } from '@/lib/types';

interface KidsCardProps {
  card: KidsCardType;
}

// Placeholder — animated kids card will be built in a later step.
export default function KidsCard({ card }: KidsCardProps) {
  return (
    <div className={`rounded-xl p-6 ${card.color} text-white`}>
      <span className="text-4xl">{card.emoji}</span>
      <h3 className="mt-2 text-lg font-bold">{card.title}</h3>
      <p className="mt-1 text-sm opacity-90">{card.description}</p>
      <span className="mt-3 inline-block rounded-full bg-white/20 px-2 py-0.5 text-xs">
        Ages {card.ageRange}
      </span>
    </div>
  );
}
