import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/notes';
import { ogImages } from '@/lib/seo';
import { noteTags, type NoteTag } from '@/types/note';
import NotesClient from './Notes.client';

interface NotesPageProps {
  params: Promise<{ slug: string[] }>;
}

// Returns undefined for "all" and triggers 404 for unknown filters
const parseTag = (slug: string[]): NoteTag | undefined => {
  const tag = noteTags.find((value) => value === slug[0]);

  if (slug.length !== 1 || (!tag && slug[0] !== 'all')) {
    notFound();
  }

  return tag;
};

export async function generateMetadata({
  params,
}: NotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = parseTag(slug);

  const title = tag ? `${tag} notes | NoteHub` : 'All notes | NoteHub';
  const description = tag
    ? `Browse, search and manage your NoteHub notes filtered by the "${tag}" tag.`
    : 'Browse, search and manage all your notes in NoteHub.';
  const url = `/notes/filter/${slug[0]}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ogImages },
  };
}

export default async function NotesPage({ params }: NotesPageProps) {
  const { slug } = await params;
  const tag = parseTag(slug);

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['notes', tag, '', 1],
    queryFn: () => fetchNotes(1, '', tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={slug[0]} tag={tag} />
    </HydrationBoundary>
  );
}
