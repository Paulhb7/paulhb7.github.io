import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../data/content';

export type Post = CollectionEntry<'blog'>;

export const postLang = (p: Post) => p.id.split('/')[0] as Lang;
export const postSlug = (p: Post) => p.id.split('/').slice(1).join('/');

export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', (p) => (!p.data.draft || import.meta.env.DEV) && postLang(p) === lang);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
