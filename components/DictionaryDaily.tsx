'use client';
import Link from 'next/link';
import { todayStr } from '@/lib/daily';
import { DICTIONARY } from '@/lib/dictionary';
import { useApp } from '@/lib/store';

export default function DictionaryDaily() {
  const { ready, dictLastDate, dailyStreak } = useApp();
  if (!ready) return null;
  const done = dictLastDate === todayStr();

  return (
    <div className={`daily ${done ? 'daily-done' : 'daily-prompt'}`}>
      {done ? (
        <>
          <p className="daily-line">
            ✅ Today&rsquo;s dictionary quiz done — 🔥 {dailyStreak} day{dailyStreak === 1 ? '' : 's'} streak. Ten more words tomorrow.
          </p>
          <div className="actions">
            <Link href="/dictionary" className="btn alt">Browse the full dictionary</Link>
          </div>
        </>
      ) : (
        <>
          <p className="daily-line">
            <b>Dictionary quiz:</b> ten words from the class vocabulary list, out of {DICTIONARY.length} in &ldquo;The Complete Welsh&rdquo;.
          </p>
          <div className="actions">
            <Link href="/dictionary/quiz" className="btn gorse">Do today&rsquo;s ten</Link>
            <Link href="/dictionary" className="btn alt">Browse the dictionary</Link>
          </div>
        </>
      )}
    </div>
  );
}
