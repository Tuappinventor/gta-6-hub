const origin='https://vicehubgta6.com';
const xml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
// Only editorial illustrations generated for this publication from its controlled public bucket.
// A credit line is NOT a licence for third-party game captures; those stay outside this sitemap.
const editorialCredit='Ilustración generada con IA · OpenAI';
const coverPath=/^\/storage\/v1\/object\/public\/article-images\/(?:cover\/[a-f0-9]{24}\.webp|[a-f0-9]{24}\.png)$/;
export function editorialImage(article,storageBase){
 if(article.image_credit!==editorialCredit)return '';
 try{const u=new URL(article.image_url),base=new URL(storageBase);return base.protocol==='https:'&&u.protocol==='https:'&&u.origin===base.origin&&!u.username&&!u.password&&!u.search&&!u.hash&&coverPath.test(u.pathname)?u.href:'';}catch{return '';}
}
export function imageSitemap(rows,storageBase){
 const entry=new Map();
 for(const a of rows){
  if(!/^[a-z0-9-]{1,200}$/.test(a.slug||''))continue;
  const image=editorialImage(a,storageBase);if(!image)continue;
  const page=origin+'/articulo/'+a.slug;
  entry.set(page,image);
  if(a.title_en&&a.summary_en&&a.body_en)entry.set(page+'?lang=en',image);
 }
 return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+[...entry].map(([page,image])=>'<url><loc>'+xml(page)+'</loc><image:image><image:loc>'+xml(image)+'</image:loc></image:image></url>').join('')+'</urlset>';
}
export default async function handler(req,res){
 if(!['GET','HEAD'].includes(req.method||'GET')){res.setHeader('Allow','GET, HEAD');return res.status(405).send('Método no permitido');}
 const base=process.env.SUPABASE_URL,key=process.env.SUPABASE_ANON_KEY;
 if(!base||!key)return res.status(503).send('Sitemap de imágenes no configurado');
 try{
  const endpoint=new URL('/rest/v1/articles',base);endpoint.search=new URLSearchParams({status:'eq.published',select:'slug,image_url,image_credit,title_en,summary_en,body_en',order:'published_at.desc',limit:'1000'});
  const r=await fetch(endpoint,{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(6000)});
  if(!r.ok)throw Error('database');const rows=await r.json();if(!Array.isArray(rows))throw Error('database');
  const sitemap=imageSitemap(rows,base);
  res.setHeader('Content-Type','application/xml; charset=utf-8');res.setHeader('Cache-Control','public, s-maxage=600, stale-while-revalidate=300');
  return res.status(200).send(req.method==='HEAD'?'':sitemap);
 }catch{return res.status(503).send('Sitemap de imágenes temporalmente no disponible');}
}
