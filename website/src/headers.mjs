// The rules a host sends with each file. Used by the local server and written into _headers and vercel.json by npm run build.
import { createHash } from 'node:crypto';
import { THEME_SCRIPT } from './templates.mjs';

const hash = createHash('sha256').update(THEME_SCRIPT).digest('base64');
export const CSP = `default-src 'self'; script-src 'self' 'sha256-${hash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`;
// [path, headers]. The path /* means every file.
export const HEADERS = [
  ['/*', { 'Content-Security-Policy': CSP, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Strict-Transport-Security': 'max-age=31536000' }],
  ['/assets/fonts/*', { 'Cache-Control': 'public, max-age=31536000, immutable' }],
  ['/assets/images/*', { 'Cache-Control': 'public, max-age=86400' }],
  ['/app/sw.js', { 'Cache-Control': 'no-cache' }]
];
// Addresses people often type.
export const REDIRECTS = [['/blogs', '/blog/'], ['/home', '/'], ['/privacy-policy', '/privacy'], ['/terms-and-conditions', '/terms'], ['/contact-us', '/contact'], ['/about-us', '/about'], ['/rankings', '/rankings/iits-ranking'], ['/rankings/', '/rankings/iits-ranking'], ['/cheat-sheets', '/cheat-sheets/squares-cubes-tables'], ['/cheat-sheets/', '/cheat-sheets/squares-cubes-tables']];

export const headerFile = () => HEADERS.map(([p, h]) => `${p}\n${Object.entries(h).map(([k, v]) => `  ${k}: ${v}`).join('\n')}`).join('\n\n') + '\n';
export const redirectFile = () => REDIRECTS.map(([a, b]) => `${a} ${b} 301`).join('\n') + '\n';
export const vercelFile = () => JSON.stringify({
  $schema: 'https://openapi.vercel.sh/vercel.json', framework: null, installCommand: '', buildCommand: 'npm run pack', outputDirectory: 'public', cleanUrls: true,
  redirects: REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: HEADERS.map(([p, h]) => ({ source: p.replace('*', '(.*)'), headers: Object.entries(h).map(([key, value]) => ({ key, value })) }))
}, null, 2) + '\n';
