import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DialogueScript from '@/components/DialogueScript';
import Comprehension from '@/components/Comprehension';
import { DIALOGUES, getDialogue } from '@/lib/dialogues';
import { getLesson } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => DIALOGUES.map(d => ({ id: d.id }));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const d = getDialogue((await params).id);
  return { title: d ? d.title : 'Dialogue' };
}

export default async function DialoguePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dialogue = getDialogue(id);
  if (!dialogue) notFound();
  const vocabLessons = (dialogue.vocabLessonIds ?? []).map(getLesson).filter((l): l is NonNullable<typeof l> => !!l);

  return (
    <>
      <Link href="/dialogues" className="crumb">All dialogues</Link>
      <h1 className="page-h">
        {dialogue.title} <span lang="cy" style={{ color: 'var(--muted)', fontWeight: 500, fontSize: '1.2rem' }}>{dialogue.subtitle}</span>
      </h1>
      <p className="lede">{dialogue.blurb}</p>
      <DialogueScript dialogue={dialogue} />
      {vocabLessons.length > 0 && (
        <div className="actions">
          {vocabLessons.map(l => (
            <Link key={l.id} href={`/lessons/${l.id}`} className="btn alt">Learn: {l.title}</Link>
          ))}
        </div>
      )}
      {dialogue.comprehension && dialogue.comprehension.length > 0 && (
        <>
          <h2 className="h2">Check your understanding</h2>
          <Comprehension items={dialogue.comprehension} />
        </>
      )}
    </>
  );
}
