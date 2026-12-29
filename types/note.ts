export const noteTags = [
  'Todo',
  'Work',
  'Personal',
  'Meeting',
  'Shopping',
] as const;

export type NoteTag = (typeof noteTags)[number];

export interface Note {
  id: string;
  title: string;
  content: string;
  tag: NoteTag;
  createdAt: string;
  updatedAt: string;
}

export type CreateNotePayload = Pick<Note, 'title' | 'content' | 'tag'>;

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
