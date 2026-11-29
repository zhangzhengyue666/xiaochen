import type { APIRoute } from 'astro';
import { baseUrl } from '../utils';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://example.com');
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL(`${baseUrl}sitemap-index.xml`, base).href}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
