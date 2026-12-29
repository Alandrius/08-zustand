'use client';

import { useQueryErrorResetBoundary } from '@tanstack/react-query';

interface NotesErrorProps {
  error: Error;
  reset: () => void;
}

export default function NotesError({ error, reset }: NotesErrorProps) {
  const { reset: resetQuery } = useQueryErrorResetBoundary();

  const handleRetry = () => {
    resetQuery();
    reset();
  };

  return (
    <main>
      <p role="alert">Could not fetch the list of notes. {error.message}</p>
      <button type="button" onClick={handleRetry}>
        Try again
      </button>
    </main>
  );
}
