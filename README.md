# NoteHub (Next.js)

Next.js (App Router) + TypeScript app for managing personal notes: list with search and pagination, create, delete and a note details page. Data is prefetched on the server with TanStack Query and hydrated on the client.

## Routes

- `/` — home page
- `/notes/filter/all` — all notes with search, pagination and deletion
- `/notes/filter/Work` — notes filtered by tag. The other tags are `Todo`, `Personal`, `Meeting` and `Shopping`.
- `/notes/action/create` — note creation form. The draft is kept in a Zustand store and persisted to `localStorage` until the note is created.
- `/notes/[id]` — opens a preview over the list when you click **View details**. Close it with **Close**, Escape or a backdrop click to return to the same list. Opening the URL directly or refreshing shows a standalone page.
- Unknown paths and invalid filters show the custom 404 page.

## Setup

```bash
npm install
cp .env.example .env.local
```

Add your NoteHub API token to `.env.local`:

```
NEXT_PUBLIC_NOTEHUB_TOKEN=your_token
```

Create a token in the [API docs](https://notehub-public.goit.study/api/docs).

For Vercel, set `NEXT_PUBLIC_NOTEHUB_TOKEN` before building. This variable is visible in the browser; use a dedicated demo token and do not store private notes.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run format
```
