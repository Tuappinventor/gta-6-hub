import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { publicHeadline } from '../article-verification.js';

const template = readFile(join(process.cwd(), 'index.html'), 'utf8');
const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default async function handler(req, res) {
  let html = await template;
  let cacheSeconds = 600;
  try {
    const endpoint = new URL('/rest/v1/articles', process.env.SUPABASE_URL);
    endpoint.search = new URLSearchParams({
      select: 'slug,title,kind,category,verification_level',
      status: 'eq.published', order: 'published_at.desc.nullslast', limit: '12'
    });
    const key = process.env.SUPABASE_ANON_KEY;
    const response = await fetch(endpoint, {
      headers: { apikey: key, Authorization: 'Bearer ' + key },
      signal: AbortSignal.timeout(3500)
    });
    if (!response.ok) throw new Error('Article list unavailable');
    const articles = await response.json();
    const links = articles.filter(a => a.title && /^[a-z0-9-]+$/.test(a.slug || ''))
      .map(a => '<li><a href="/articulo/' + a.slug + '">' + escapeText(publicHeadline(a)) + '</a></li>');
    html = html.replace('<!-- published-headlines -->', () => '<ul>' + links.join('') + '</ul>');
  } catch {
    cacheSeconds = 15;
  }
  res.setHeader('Cache-Control', 'public, s-maxage=' + cacheSeconds + ', stale-while-revalidate=300');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(html);
}
