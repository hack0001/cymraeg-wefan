'use client';
import { useMemo, useState } from 'react';
import { DICTIONARY } from '@/lib/dictionary';

export default function DictionaryBrowser() {
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return DICTIONARY;
    return DICTIONARY.filter(e => e.cy.toLowerCase().includes(needle) || e.en.toLowerCase().includes(needle));
  }, [q]);

  return (
    <div>
      <input
        className="dict-input"
        type="search"
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder={`Search ${DICTIONARY.length} words — English or Welsh…`}
        aria-label="Search the dictionary"
      />
      <p className="hint" style={{ margin: '.5rem 0' }}>
        {q ? `${results.length} match${results.length === 1 ? '' : 'es'}` : `${DICTIONARY.length} words, a to z`}
      </p>
      <ul className="links dict-list">
        {results.map(e => (
          <li key={e.id}>
            <span className="j-word" lang="cy">{e.cy}</span> <span className="hint">({e.pr})</span>
            <span>{e.en}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
