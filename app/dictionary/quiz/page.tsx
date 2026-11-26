import type { Metadata } from 'next';
import Link from 'next/link';
import DictionaryQuiz from '@/components/DictionaryQuiz';

export const metadata: Metadata = { title: 'Dictionary quiz' };

export default function DictionaryQuizPage() {
  return (
    <>
      <Link href="/dictionary" className="crumb">Back to the dictionary</Link>
      <h1 className="page-h">Today&rsquo;s dictionary quiz</h1>
      <p className="lede">The same ten words for everyone in the class today — come back tomorrow for the next ten.</p>
      <DictionaryQuiz />
    </>
  );
}
