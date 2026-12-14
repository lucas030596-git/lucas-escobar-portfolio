import { readFile, writeFile, rename } from 'node:fs/promises';
import { webcrypto, randomBytes } from 'node:crypto';
import { resolve, dirname, join } from 'node:path';
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import assert from 'node:assert/strict';
const { subtle } = webcrypto;
const bytes = s => Buffer.from(s, 'base64');
const encode = b => Buffer.from(b).toString('base64');
const derive = async (password, cfg) => {
  const material = await subtle.importKey('raw', Buffer.from(password), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey({name:'PBKDF2', salt:bytes(cfg.salt), iterations:cfg.iterations, hash:'SHA-256'}, material, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
};
async function decrypt(key, entry) {
  return JSON.parse(Buffer.from(await subtle.decrypt({name:'AES-GCM',iv:bytes(entry.iv)},key,bytes(entry.cipher))).toString('utf8'));
}
async function encrypt(key, draft) {
  const iv = randomBytes(12);
  return {iv:encode(iv),cipher:encode(await subtle.encrypt({name:'AES-GCM',iv},key,Buffer.from(JSON.stringify(draft))))};
}
const isImage = s => typeof s==='string' && /^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(s) && (()=>{const b=bytes(s.split(',')[1]);return b.length>=12&&b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WEBP';})();
async function embedMedia(draft, folder) {
  for(const c of [draft,draft.translations?.es,draft.translations?.pt].filter(Boolean)) {
    for(const s of c.sections??[]) {
      const targets=[s,...(s.gallery??[]),...(s.evidence??[])];
      for(const m of targets) if(m.image&&!isImage(m.image)){
        assert(typeof m.image==='string'&&m.image.toLowerCase().endsWith('.webp'),'Use local .webp images');
        const b=await readFile(resolve(folder,m.image));
        assert(b.length<=4*1024*1024,'Image exceeds 4 MiB');
        m.image='data:image/webp;base64,'+encode(b);
        assert(isImage(m.image),'Invalid WebP header');
      }
    }
  }
}
function validatePublic(p,id,data) {
  assert(p&&typeof p==='object'&&!Array.isArray(p),'Missing public metadata');
  assert(Object.keys(p).every(k=>['slug','title','category','kind','translations'].includes(k)),'Unexpected public metadata field');
  const reserved=['home','projects','about','contact','privacy','goodrec','qos','b2b-plans','bulk-assignment','accessibility-and-privacy','mobile-onboarding','network-monitoring','plan-selection','bulk-workflows'];
  const used=new Set([...reserved,...Object.keys(data.encrypted.cases),...Object.keys(data.openCases??{}),...Object.values(data.publicCases??{}).map(x=>x.slug)]);
  assert(!used.has(id)&&!used.has(p.slug),'ID or slug already reserved');
  assert(typeof p.slug==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)&&p.slug.length<=70,'Invalid public slug');
  assert(['onboarding','monitoring','plans','accessibility','bulk'].includes(p.kind),'Use existing abstract cover kind');
  const safe=v=>typeof v==='string'&&v.trim()&&v.length<=100&&!/[<>&"']/.test(v);
  assert(safe(p.title)&&safe(p.category),'Invalid public title/category');
  assert(Object.keys(p.translations??{}).length===2,'Expected two public translations');
  for(const lang of ['es','pt']){const l=p.translations[lang];assert(l&&Object.keys(l).every(k=>['title','category'].includes(k))&&safe(l.title)&&safe(l.category),'Invalid localized public metadata');}
}
function validate(draft) {
  const required = ['title','responsibilities','product','platforms'];
  const fields = [...required,...['eyebrow','period','status'].filter(k=>draft[k]!==undefined)];
  function check(c) {
    for (const f of fields) assert(typeof c[f]==='string' && c[f].trim(), 'Missing localized field: '+f);
    assert(Array.isArray(c.intro)&&c.intro.length&&c.intro.every(x=>typeof x==='string'&&x.trim()),'Missing intro');
    assert(Array.isArray(c.sections)&&c.sections.length===draft.sections.length,'Section count mismatch');
    for(let i=0;i<c.sections.length;i++){
      const s=c.sections[i], base=draft.sections[i];
      for(const f of ['label','heading','html','note'].filter(f=>f==='label'||base[f]!==undefined)) assert(typeof s[f]==='string'&&s[f].trim(),'Missing section text: '+f);
      for(const f of ['steps','stats']) if(base[f]) assert(Array.isArray(s[f])&&s[f].length===base[f].length&&s[f].every(row=>Array.isArray(row)&&row.length===2&&row.every(v=>typeof v==='string'&&v.trim())),'Missing localized '+f);
      for(const f of ['phones','video']) assert(!s[f],'Unsupported media format');
      if(base.image){assert(isImage(s.image??base.image)&&typeof s.imageAlt==='string'&&s.imageAlt.trim()&&typeof s.caption==='string'&&s.caption.trim(),'Protected image and localized caption required');}
      for(const f of ['gallery','evidence']) if(base[f]) {
        assert(Array.isArray(s[f])&&s[f].length===base[f].length,'Media count mismatch');
        for(let j=0;j<s[f].length;j++){const m=s[f][j];assert(typeof m.alt==='string'&&m.alt.trim()&&typeof m.caption==='string'&&m.caption.trim()&&!m.source,'Missing localized media text or unsupported source');assert(isImage(m.image??base[f][j].image),'Media must be embedded WebP');}
      }
      for(const f of ['gallery','evidence','image']) if(!base[f]) assert(!s[f],'Media must match English root');
    }
    if(draft.overview) assert(Array.isArray(c.overview)&&c.overview.length===draft.overview.length&&c.overview.every((row,i)=>Array.isArray(row)&&typeof row[0]==='string'&&row[1]===draft.overview[i][1]&&Number.isInteger(row[1])&&row[1]>=0&&row[1]<draft.sections.length),'Overview mismatch');
  }
  assert(Array.isArray(draft.sections)&&draft.sections.length,'Missing sections');
  check(draft);
  for(const locale of ['es','pt']) { assert(draft.translations?.[locale],'Missing '+locale); check(draft.translations[locale]); }
  // Disallow external image embeds and executable markup in authored HTML.
  function scan(value){ if(typeof value==='string') assert(!/<\s*(?:img|picture|source|svg|iframe|video|audio|script|object|embed|link|style)\b|\bon\w+\s*=|javascript\s*:/i.test(value),'Unsupported HTML or media'); else if(value&&typeof value==='object') Object.values(value).forEach(scan); }
  scan(draft);
}
async function hiddenPassword(){
  if(!process.stdin.isTTY||!process.stdout.isTTY) throw Error('Run in an interactive local terminal.');
  process.stdout.write('Existing portfolio password: ');
  const muted=new Writable({write(_chunk,_encoding,cb){cb();}});
  const rl=createInterface({input:process.stdin,output:muted,terminal:true});
  try { return await new Promise((ok,no)=>{rl.once('SIGINT',()=>no(Error('Cancelled')));rl.once('close',()=>no(Error('Cancelled')));rl.question('',ok);}); }
  finally {rl.close();process.stdout.write('\n');}
}
async function selfTest(){
  const cfg={salt:encode(randomBytes(16)),iterations:210000};
  const sample={title:'Synthetic',responsibilities:'Designer',product:'Test',platforms:'Mobile',intro:['Test'],sections:[{label:'Test',heading:'Test',html:'<p>Test</p>'}]};
  const draft={...sample,translations:{es:structuredClone(sample),pt:structuredClone(sample)}};
  validate(draft);
  assert.throws(()=>validate({...draft,translations:{es:sample}}));
  assert.throws(()=>validate({...draft,sections:[{...sample.sections[0],image:'private.png'}]}));
  const media='data:image/webp;base64,'+encode(Buffer.from('RIFF0000WEBP'));
  const gallery=[{image:media,alt:'Example',caption:'Example'}];
  const withMedia=structuredClone(draft);withMedia.sections[0].gallery=gallery;for(const l of ['es','pt'])withMedia.translations[l].sections[0].gallery=[{alt:'Example',caption:'Example'}];validate(withMedia);
  const key=await derive('synthetic-test-only',cfg);
  const entry=await encrypt(key,withMedia);
  assert.deepEqual(await decrypt(key,entry),withMedia);
  assert.notEqual((await encrypt(key,draft)).iv,entry.iv);
  await assert.rejects(decrypt(await derive('wrong-test-only',cfg),entry));
  console.log('PASS: three locales, media rejection, round trip, unique IV, incorrect password rejection.');
}
async function main(){
  const [id,draftPath,publicPath,...extra]=process.argv.slice(2);
  if(id==='--self-test'&&!draftPath)return selfTest();
  if(!id||!draftPath||!publicPath||extra.length||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))throw Error('Usage: node scripts/encrypt-case.mjs CASE_ID PATH_TO_PRIVATE_JSON PATH_TO_PUBLIC_METADATA_JSON');
  const file=resolve('content.js');
  const original=await readFile(file,'utf8');
  const match=original.match(/^\s*window\.PORTFOLIO\s*=\s*([\s\S]*?);?\s*$/);
  if(!match)throw Error('Unsupported content.js format');
  const data=JSON.parse(match[1]);
  const cfg=data.encrypted;
  assert(cfg&&cfg.iterations===210000&&bytes(cfg.salt).length===16,'Unexpected encryption configuration');
  assert(!Object.hasOwn(cfg.cases,id),'Case ID already exists; refusing overwrite');
  const draft=JSON.parse(await readFile(resolve(draftPath),'utf8'));
  await embedMedia(draft,dirname(resolve(draftPath)));
  validate(draft);
  const publicMetadata=JSON.parse(await readFile(resolve(publicPath),'utf8'));
  validatePublic(publicMetadata,id,data);
  let password=await hiddenPassword();
  const key=await derive(password,cfg);password='';
  const entries=Object.values(cfg.cases);
  assert(entries.length,'No existing case to verify the password against');
  try{await decrypt(key,entries[0]);}catch{throw Error('Incorrect portfolio password; no files changed');}
  const entry=await encrypt(key,draft);
  assert.deepEqual(await decrypt(key,entry),draft);
  cfg.cases[id]=entry;
  data.publicCases??={};
  data.publicCases[id]=publicMetadata;
  const output='window.PORTFOLIO='+JSON.stringify(data)+';\n';
  assert.equal(await readFile(file,'utf8'),original,'content.js changed during execution; retry');
  const temp=join(dirname(file),'.content-encrypted-'+randomBytes(8).toString('hex')+'.tmp');
  await writeFile(temp,output,{flag:'wx',mode:0o600});
  await rename(temp,file);
  console.log('Encrypted case added to content.js. Public metadata added. No plaintext case content written. Review and commit only content.js.');
}
main().catch(e=>{console.error('Stopped:',e instanceof SyntaxError?'Invalid JSON input':e.message);process.exitCode=1;});
