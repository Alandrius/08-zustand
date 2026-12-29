'use client';

import { useState } from 'react';
import type { ChangeEvent, SyntheticEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Yup from 'yup';
import { createNote } from '@/lib/api/notes';
import { useNoteStore } from '@/lib/store/noteStore';
import { noteTags, type CreateNotePayload } from '@/types/note';
import css from './NoteForm.module.css';

type FormErrors = Partial<Record<keyof CreateNotePayload, string>>;

const NoteFormSchema = Yup.object({
  title: Yup.string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(50, 'Title must be at most 50 characters'),
  content: Yup.string()
    .defined()
    .max(500, 'Content must be at most 500 characters'),
  tag: Yup.string()
    .oneOf(noteTags, 'Invalid tag value')
    .required('Tag is required'),
});

const getFormErrors = (error: Yup.ValidationError): FormErrors => {
  const errors: FormErrors = {};
  for (const { path, message } of error.inner) {
    const field = path as keyof CreateNotePayload;
    errors[field] ??= message;
  }
  return errors;
};

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteStore();
  const [errors, setErrors] = useState<FormErrors>({});

  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      router.back();
    },
  });

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setDraft({ ...draft, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (formData: FormData) => {
    try {
      const values = NoteFormSchema.validateSync(Object.fromEntries(formData), {
        abortEarly: false,
      });
      setErrors({});
      mutation.mutate(values);
    } catch (error) {
      if (!(error instanceof Yup.ValidationError)) throw error;
      setErrors(getFormErrors(error));
    }
  };

  const handleCancel = () => router.back();

  // React resets the form after formAction, which would desync the select
  // from the draft
  const handleReset = (event: SyntheticEvent<HTMLFormElement>) =>
    event.preventDefault();

  return (
    <form className={css.form} onReset={handleReset}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={css.input}
          value={draft.title}
          onChange={handleChange}
        />
        {errors.title && <span className={css.error}>{errors.title}</span>}
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          value={draft.content}
          onChange={handleChange}
        />
        {errors.content && <span className={css.error}>{errors.content}</span>}
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          value={draft.tag}
          onChange={handleChange}
        >
          {noteTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
        {errors.tag && <span className={css.error}>{errors.tag}</span>}
      </div>

      {mutation.isError && (
        <span className={css.error} role="alert">
          Could not create the note. Please try again.
        </span>
      )}

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={css.submitButton}
          formAction={handleSubmit}
          disabled={mutation.isPending}
        >
          Create note
        </button>
      </div>
    </form>
  );
}
