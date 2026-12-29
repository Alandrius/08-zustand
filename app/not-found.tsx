import type { Metadata } from 'next';
import { ogImages } from '@/lib/seo';
import css from './page.module.css';

const title = '404 - Page not found | NoteHub';
const description = 'Sorry, the page you are looking for does not exist.';
const url = '/not-found';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: ogImages },
};

export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist.
        </p>
      </div>
    </main>
  );
}
