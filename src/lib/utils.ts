export const slugOf = (e:any)=> e.data.slug || e.id.replace(/\.md$/,'');
export const byDateDesc = (a:any,b:any)=> new Date(b.data.date||0).valueOf()-new Date(a.data.date||0).valueOf();
export const fmtDate = (d:any)=> d ? new Intl.DateTimeFormat('ur-PK',{day:'numeric',month:'long',year:'numeric'}).format(new Date(d)) : '';
export function categories(items:any[]){ const m=new Map(); items.forEach(i=>m.set(i.data.category,(m.get(i.data.category)||0)+1)); return [...m.entries()].map(([name,count])=>({name,count})); }
export const PAGE_SIZE=9;
