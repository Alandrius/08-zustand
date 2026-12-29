import type {
  CreateNotePayload,
  FetchNotesResponse,
  Note,
  NoteTag,
} from '@/types/note';
import { noteHub } from './client';

export const fetchNotes = async (
  page: number,
  searchQuery: string,
  tag?: NoteTag,
  perPage = 12,
): Promise<FetchNotesResponse> => {
  const { data } = await noteHub.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      perPage,
      ...(searchQuery.trim() && { search: searchQuery.trim() }),
      ...(tag && { tag }),
    },
  });
  return data;
};

export const fetchNoteById = async (noteId: string): Promise<Note> => {
  const { data } = await noteHub.get<Note>(`/notes/${noteId}`);
  return data;
};

export const createNote = async (
  noteData: CreateNotePayload,
): Promise<Note> => {
  const { data } = await noteHub.post<Note>('/notes', noteData);
  return data;
};

export const deleteNote = async (noteId: string): Promise<Note> => {
  const { data } = await noteHub.delete<Note>(`/notes/${noteId}`);
  return data;
};
