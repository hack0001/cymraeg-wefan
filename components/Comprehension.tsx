'use client';
import { useState } from 'react';
import type { ComprehensionItem } from '@/lib/dialogues';

export default function Comprehension({ items }: { items: ComprehensionItem[] }) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  return (
    <ul className="comprehension">
      {items.map((item, i) => (
        <li key={i}>
          <p className="q" lang="cy">{item.q}</p>
          {revealed[i] ? (
            <p className="a" lang="cy">{item.a}</p>
          ) : (
            <button className="btn alt" onClick={() => setRevealed(r => ({ ...r, [i]: true }))}>
              Show answer
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
