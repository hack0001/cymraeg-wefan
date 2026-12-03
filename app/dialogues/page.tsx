import type { Metadata } from 'next';
import Link from 'next/link';
import { DIALOGUES } from '@/lib/dialogues';

export const metadata: Metadata = { title: 'Dialogues' };

export default function DialoguesPage() {
  return (
    <>
      <h1 className="page-h">Dialogues</h1>
      <p className="lede">
        Short scripted conversations to read for practice: some straight from the class course book, some written
        for this site in the same everyday conversational style.
      </p>
      <ul className="links">
        {DIALOGUES.map(d => (
          <li key={d.id}>
            <Link href={`/dialogues/${d.id}`}>{d.title}</Link>
            <span>{d.subtitle} — {d.lines.length} lines</span>
          </li>
        ))}
      </ul>
    </>
  );
}
