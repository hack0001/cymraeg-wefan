'use client';
import { useState } from 'react';
import type { Dialogue } from '@/lib/dialogues';
import SpeakButton from './SpeakButton';

export default function DialogueScript({ dialogue }: { dialogue: Dialogue }) {
  const [showEn, setShowEn] = useState(false);

  return (
    <div>
      <div className="actions" style={{ marginTop: 0 }}>
        <button className="btn alt" onClick={() => setShowEn(s => !s)}>
          {showEn ? 'Hide English' : 'Show English'}
        </button>
      </div>
      <ul className="script">
        {dialogue.lines.map((line, i) => (
          <li key={i}>
            <span className="speaker">{line.speaker}</span>
            <span className="cy-line" lang="cy">{line.cy}</span>
            <SpeakButton text={line.cy} />
            {showEn && <span className="en-line">{line.en}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
