const origin='https://vicehubgta6.com';const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export default async function handler(req,res){
 const base=process.env.SUPABASE_URL,key=process.env.SUPABASE_ANON_KEY;
 if(!base||!key)return res.status(503).send('Unavailable');
 try{
 const cutoff=new Date(Date.now()-48*3600000).toISOString();
 const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/articles?status=eq.published&kind=eq.news&published_at=gte.'+encodeURIComponent(cutoff)+'&select=slug,title,published_at&order=published_at.desc&limit=1000',{headers:{apikey:key,Authorization:'Bearer '+key}});
 if(!r.ok)throw Error('database');
 const rows=await r.json();
 const entries=rows.filter(a=>/^[a-z0-9-]+$/.test(a.slug)).map(a=>'<url><loc>'+origin+'/articulo/'+esc(a.slug)+'</loc><news:news><news:publication><news:name>VICE HUB</news:name><news:language>es</news:language></news:publication><news:publication_date>'+esc(a.published_at)+'</news:publication_date><news:title>'+esc(a.title)+'</news:title></news:news></url>');
 res.setHeader('Content-Type','application/xml; charset=utf-8');res.setHeader('Cache-Control','public, s-maxage=300');return res.status(200).send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">'+entries.join('')+'</urlset>');
 }catch{return res.status(503).send('Unavailable')}
}
