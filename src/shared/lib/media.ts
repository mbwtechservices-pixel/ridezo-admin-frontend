const API_ORIGIN = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  (import.meta.env.PROD
    ? 'https://ridezo-backend.onrender.com/api/v1'
    : 'http://localhost:4000/api/v1')
).replace(/\/api\/v\d+$/, '');

/** Neutral SVG used when a media URL 404s (e.g. ephemeral Render /uploads). */
export const MEDIA_FALLBACK_SVG =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="Photo unavailable">
      <rect width="640" height="360" fill="#e8eef2"/>
      <rect x="40" y="40" width="560" height="280" rx="28" fill="#d5dee5"/>
      <path d="M150 230h340l-28-70c-8-20-26-34-48-34H226c-22 0-40 14-48 34l-28 70z" fill="#9aafbc"/>
      <circle cx="220" cy="238" r="34" fill="#6f8796"/>
      <circle cx="420" cy="238" r="34" fill="#6f8796"/>
      <circle cx="220" cy="238" r="14" fill="#e8eef2"/>
      <circle cx="420" cy="238" r="14" fill="#e8eef2"/>
      <text x="320" y="120" text-anchor="middle" fill="#5b7080" font-family="system-ui,sans-serif" font-size="22" font-weight="600">Photo unavailable</text>
    </svg>`,
  );

export function resolveMediaUrl(url: string): string {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) return trimmed;
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  return `${API_ORIGIN}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

/** Local disk paths do not survive Render redeploys — those photos need re-upload to Cloudinary. */
export function isEphemeralUploadUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  return url.startsWith('/uploads/') || /\/uploads\//i.test(url);
}
