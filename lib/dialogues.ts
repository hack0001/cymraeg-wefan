import dialoguesJson from '@/data/dialogues.json';

export type DialogueLine = { speaker: string; cy: string; en: string };
export type ComprehensionItem = { q: string; a: string };
export type Dialogue = {
  id: string;
  title: string;
  subtitle: string;
  blurb: string;
  /** The lesson(s) with the new words/phrases this scene introduces, for drilling separately. */
  vocabLessonIds?: string[];
  lines: DialogueLine[];
  /** Optional "check your understanding" questions, with answers shown on reveal. */
  comprehension?: ComprehensionItem[];
};

export const DIALOGUES: Dialogue[] = dialoguesJson as Dialogue[];

export const getDialogue = (id: string) => DIALOGUES.find(d => d.id === id);
