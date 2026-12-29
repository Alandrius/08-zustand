import type { Metadata } from 'next';
import NoteForm from '@/components/NoteForm/NoteForm';
import { ogImages } from '@/lib/seo';
import css from './CreateNote.module.css';

const title = 'Create note | NoteHub';
const description =
  'Create a new note in NoteHub: add a title, content and a tag. Your draft is saved automatically.';
const url = '/notes/action/create';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: ogImages },
};

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
