import { getCollection, type CollectionEntry } from 'astro:content';
import { marked } from 'marked';

export type Product = CollectionEntry<'products'>;
export type Category = CollectionEntry<'categories'>;

export async function getCategories(): Promise<Category[]> {
  const list = await getCollection('categories');
  return list.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

export async function getProducts(): Promise<Product[]> {
  const list = await getCollection('products');
  return list.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

/** Renders the markdown text an editor typed in the admin page. */
export function md(text: string): string {
  return marked.parse(text ?? '', { async: false });
}
