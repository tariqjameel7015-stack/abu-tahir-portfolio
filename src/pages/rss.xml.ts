import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import site from '../data/site.json';
import { slugOf, byDateDesc } from '../lib/utils';
export async function GET(context:any){
  const articles = await getCollection('articles', ({data}:any)=>!data.draft);
  const columns = await getCollection('columns', ({data}:any)=>!data.draft);
  const items = [
    ...articles.map((i:any)=>({ title:i.data.title, pubDate:i.data.date, description:i.data.excerpt||'', link:`/articles/${slugOf(i)}/` })),
    ...columns.map((i:any)=>({ title:i.data.title, pubDate:i.data.date, description:i.data.excerpt||'', link:`/columns/${slugOf(i)}/` })),
  ].sort((a,b)=>new Date(b.pubDate).valueOf()-new Date(a.pubDate).valueOf());
  return rss({ title: site.nameUr, description: site.tagline, site: context.site, items });
}
