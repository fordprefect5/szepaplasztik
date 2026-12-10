import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every text a visitor reads exists twice: *_hu and *_en.
// The files are edited through the admin page (/admin, Decap CMS), see public/admin/config.yml.

const optionalText = z.string().optional().default('');

// The admin page may store an emptied number field as "" – treat that as "not set".
const optionalNumber = z
  .union([z.number(), z.string()])
  .nullable()
  .optional()
  .transform((v) => (typeof v === 'number' ? v : v && !Number.isNaN(Number(v)) ? Number(v) : null));
const order = optionalNumber.transform((v) => v ?? 100);

const categories = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/categories' }),
  schema: z.object({
    name_hu: z.string(),
    name_en: z.string(),
    description_hu: z.string().optional().default(''),
    description_en: z.string().optional().default(''),
    image: z.string().optional().default(''),
    order,
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/products' }),
  schema: z.object({
    title_hu: z.string(),
    title_en: z.string(),
    code: optionalText,
    category: z.string(),
    images: z.array(z.string()).optional().default([]),
    short_hu: optionalText,
    short_en: optionalText,
    description_hu: optionalText,
    description_en: optionalText,
    dimensions: optionalText,
    weight: optionalText,
    volume: optionalText,
    load_capacity: optionalText,
    material: optionalText,
    colors_hu: optionalText,
    colors_en: optionalText,
    food_safe: z.boolean().optional().default(false),
    price: optionalNumber,
    price_note_hu: optionalText,
    price_note_en: optionalText,
    datasheet: optionalText,
    featured: z.boolean().optional().default(false),
    order,
  }),
});

export const collections = { categories, products };
