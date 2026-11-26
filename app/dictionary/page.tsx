import type { Metadata } from 'next';
import Link from 'next/link';
import DictionaryBrowser from '@/components/DictionaryBrowser';
import { DICTIONARY } from '@/lib/dictionary';

export const metadata: Metadata = { title: 'Dictionary' };

export default function DictionaryPage() {
  return (
    <>
      <h1 className="page-h">Dictionary</h1>
      <p className="lede">
        All {DICTIONARY.length} words from the &ldquo;Welsh&ndash;English vocabulary&rdquo; list in The Complete Welsh — the
        book this class is based on. Pronunciations here are an approximate, computer-generated guide rather than
        hand-checked like the lessons, so treat them as a rough steer. Capital letters aren&rsquo;t used here; stress in
        Welsh usually falls on the second-to-last syllable.
      </p>
      <div className="actions" style={{ marginTop: 0 }}>
        <Link href="/dictionary/quiz" className="btn gorse">Take today&rsquo;s quiz</Link>
      </div>
      <DictionaryBrowser />
    </>
  );
}
