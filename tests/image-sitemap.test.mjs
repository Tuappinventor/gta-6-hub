import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import handler,{imageSitemap,editorialImage} from '../api/image-sitemap.js';
const base='https://example.supabase.co';
const image=base+'/storage/v1/object/public/article-images/cover/0123456789abcdef01234567.webp';
const article={slug:'test-post',image_url:image,image_credit:'Ilustración generada con IA · OpenAI',title_en:'English',summary_en:'Summary',body_en:'Body'};
test('indexable editorial cover has both confirmed canonical language pages, no duplicate page entries',()=>{
 const s=imageSitemap([article,article],base);assert.equal((s.match(/<image:image>/g)||[]).length,2);assert.ok(s.includes('<loc>https://vicehubgta6.com/articulo/test-post</loc>'));assert.ok(s.includes('<loc>https://vicehubgta6.com/articulo/test-post?lang=en</loc>'));assert.ok(s.includes('<image:loc>'+image+'</image:loc>'));assert.match(s,/xmlns:image="http:\/\/www.google.com\/schemas\/sitemap-image\/1.1"/);
 const es=imageSitemap([{...article,body_en:''}],base);assert.equal((es.match(/<image:image>/g)||[]).length,1);assert.ok(!es.includes('?lang=en'));
});
test('exclude fallback, third-party captures, unknown credit, wrong storage, thumbnails, malformed paths and credentials',()=>{
 for(const a of [{...article,image_credit:'Portada editorial · VICE HUB'},{...article,image_credit:'Rockstar'},{...article,image_credit:null},{...article,image_url:'https://other.invalid/image.webp'},{...article,image_url:image.replace('/cover/','/thumb/')},{...article,image_url:image.replace('0123456789abcdef01234567','portada-editorial-vice-hub')},{...article,image_url:image+'?token=secret'},{...article,image_url:image.replace('https://','https://foo:bar@')}])assert.equal(editorialImage(a,base),'');
 assert.ok(!imageSitemap([{...article,slug:'bad<script>'}],base).includes('<image:image>'));
});
test('real route requests only published records, provides XML, supports HEAD and denies POST',async()=>{
 const old=globalThis.fetch;const oldBase=process.env.SUPABASE_URL,oldKey=process.env.SUPABASE_ANON_KEY;process.env.SUPABASE_URL=base;process.env.SUPABASE_ANON_KEY='public-test';
 globalThis.fetch=async url=>{assert.equal(url.searchParams.get('status'),'eq.published');assert.equal(url.origin,base);return {ok:true,json:async()=>[article]};};
 const response=()=>({headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},send(v){this.body=v;return this}});
 try{const get=await handler({method:'GET'},response());assert.equal(get.code,200);assert.equal(get.headers['Content-Type'],'application/xml; charset=utf-8');assert.ok(get.body.includes(image));const head=await handler({method:'HEAD'},response());assert.equal(head.code,200);assert.equal(head.body,'');const post=await handler({method:'POST'},response());assert.equal(post.code,405);globalThis.fetch=async()=>({ok:false});assert.equal((await handler({method:'GET'},response())).code,503);}finally{globalThis.fetch=old;if(oldBase===undefined)delete process.env.SUPABASE_URL;else process.env.SUPABASE_URL=oldBase;if(oldKey===undefined)delete process.env.SUPABASE_ANON_KEY;else process.env.SUPABASE_ANON_KEY=oldKey;}
});
test('favicon square PNG 96px declared on all public page types and sitemap discoverable from robots',async()=>{
 const b=await readFile(new URL('../favicon.png',import.meta.url));assert.equal(b.readUInt32BE(16),96);assert.equal(b.readUInt32BE(20),96);
 for(const path of ['index.html','coches.html','mapa-v8.html','privacidad.html','api/article.js','api/vehicle.js']){const html=await readFile(new URL('../'+path,import.meta.url),'utf8');assert.ok(html.includes('rel="icon" href="/favicon.png"'));}
 const robots=await readFile(new URL('../robots.txt',import.meta.url),'utf8');assert.ok(robots.includes('Sitemap: https://vicehubgta6.com/image-sitemap.xml'));const config=JSON.parse(await readFile(new URL('../vercel.json',import.meta.url),'utf8'));assert.ok(config.routes.some(r=>r.dest==='/api/image-sitemap'));
});
