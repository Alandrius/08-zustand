import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { fetchNoteById } from '@/lib/api/notes';
import { ogImages } from '@/lib/seo';
import NoteDetailsClient from './NoteDetails.client';
import css from './NoteDetails.module.css';

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

// Shares one request between generateMetadata and the page
const getNote = cache(fetchNoteById);

export async function generateMetadata({
  params,
}: NoteDetailsProps): Promise<Metadata> {
  const { id } = await params;
  const note = await getNote(id).catch((error: unknown) => {
    if (isAxiosError(error) && error.response?.status === 404) notFound();
    throw error;
  });

  const title = `${note.title} | NoteHub`;
  const description =
    note.content.slice(0, 160) || `A note tagged "${note.tag}" in NoteHub.`;
  const url = `/notes/${id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ogImages },
  };
}

export default async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => getNote(id),
  });

  return (
    <main className={css.main}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <NoteDetailsClient />
      </HydrationBoundary>
    </main>
  );
}
