import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const writing = z.object({
  title: z.string(), slug: z.string().optional(), category: z.string().default('عمومی'),
  date: z.coerce.date(), hijriDate: z.string().optional(), publication: z.string().optional(),
  excerpt: z.string().optional(), references: z.string().optional(), image: z.string().optional(),
  featured: z.boolean().default(false), draft: z.boolean().default(false),
});
const books = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/books' }), schema: z.object({
  title: z.string(), slug: z.string().optional(), subtitle: z.string().optional(), subject: z.string().optional(),
  category: z.string().default('تصانیف'), publisher: z.string().optional(), year: z.union([z.string(),z.number()]).optional(),
  pages: z.union([z.string(),z.number()]).optional(), availability: z.string().optional(), price: z.string().optional(),
  pdfUrl: z.string().optional(), buyUrl: z.string().optional(), cover: z.string().optional(),
  excerpt: z.string().optional(), date: z.coerce.date().optional(), featured: z.boolean().default(false), draft: z.boolean().default(false),
})});
const articles = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/articles' }), schema: writing });
const columns = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/columns' }), schema: writing });
export const collections = { books, articles, columns };
