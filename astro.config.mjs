import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Deploy ke baad apna asal domain yahan badal dein (SEO/sitemap ke liye).
export default defineConfig({ site: 'https://abu-tahir-portfolio-virid.vercel.app', integrations: [sitemap()], trailingSlash: 'ignore' });
