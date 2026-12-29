const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// Base for resolving relative metadata URLs (canonical, og:url)
export const siteUrl = productionHost
  ? `https://${productionHost}`
  : 'http://localhost:3000';

export const ogImages = [
  {
    url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
    width: 1200,
    height: 630,
    alt: 'NoteHub',
  },
];
