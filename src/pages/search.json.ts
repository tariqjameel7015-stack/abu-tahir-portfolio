import { getCollection } from 'astro:content';
import { slugOf } from '../lib/utils';
export async function GET(){
  const out:any[] = [];
  for (const [name,label,base] of [['books','تصانیف','/books/'],['articles','تحقیقی مضامین','/articles/'],['columns','کالمز','/columns/']] as const){
    const items = await getCollection(name, ({data}:any)=>!data.draft);
    items.forEach((i:any)=>out.push({ title:i.data.title, excerpt:i.data.excerpt||'', category:i.data.category||'', type:label, url:`${base}${slugOf(i)}/` }));
  }
  return new Response(JSON.stringify(out), { headers:{ 'Content-Type':'application/json' } });
}
