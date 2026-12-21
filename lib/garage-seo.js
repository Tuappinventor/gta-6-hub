import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
export const origin='https://vicehubgta6.com';
export const key=name=>String(name??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export const slug=name=>String(name??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const safe=v=>{try{const u=new URL(v);return u.protocol==='https:'?u.href:''}catch{return ''}};
const window={};
for(const file of ['garaje-catalogo.js','garaje-datos.js','garaje-inspiraciones.js']) runInNewContext(readFileSync(new URL('../'+file,import.meta.url),'utf8'),{window},{timeout:1000});
const initial=new Map();
for(const car of [...window.VICEHUB_GARAGE_CATALOG,...window.VICEHUB_GARAGE_CARS]) initial.set(key(car.name),{...initial.get(key(car.name)),...car});
const inspirations=new Map(Object.entries(window.VICEHUB_GARAGE_INSPIRATIONS??{}).map(([n,v])=>[key(n),v]));
export async function cars(){
 const map=new Map(initial);
 const base=process.env.SUPABASE_URL, token=process.env.SUPABASE_ANON_KEY;
 if(base&&token){try{const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/vehicles?verified=eq.true&select=name,category,description,image_url&order=name&limit=1000',{headers:{apikey:token,Authorization:'Bearer '+token}});if(r.ok)for(const row of await r.json()){const k=key(row.name),old=map.get(k)||{};map.set(k,{...old,name:row.name,category:row.category||old.category,description:row.description||old.description,image_url:row.image_url||old.image_url});}}catch{}}
 return [...map.values()].map(c=>({...c,name:c.displayName || c.name,slug:slug(c.name),inspiration:inspirations.get(key(c.name))})).filter(c=>c.slug);
}
