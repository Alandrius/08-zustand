'use client';

import { useRouter } from 'next/navigation';
import NoteDetailsClient from '@/app/notes/[id]/NoteDetails.client';
import Modal from '@/components/Modal/Modal';
import css from './NotePreview.module.css';

export default function NotePreviewClient() {
  const router = useRouter();
  const handleClose = () => router.back();

  return (
    <Modal onClose={handleClose}>
      <button type="button" className={css.backBtn} onClick={handleClose}>
        Close
      </button>
      <NoteDetailsClient css={css} />
    </Modal>
  );
}
