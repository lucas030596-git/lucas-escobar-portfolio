// Run locally from the repository root. Never supply passwords on the command line.
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {randomBytes,webcrypto} from 'node:crypto';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createInterface} from 'node:readline';
import {Writable} from 'node:stream';
import assert from 'node:assert/strict';

const {subtle}=webcrypto;
const from64=value=>Buffer.from(value,'base64');
const vault='assets/vault';
const manifest='manifest.js';
const tag=name=>Buffer.from('portfolio-media-v1:'+name);
const header='document.currentScript.payload="';
const suffix='";';
const pack=bytes=>header+bytes.toString('base64')+suffix+'\n';
async function unpack(file){
 const source=(await readFile(join(vault,file),'utf8')).trim();
 assert(source.startsWith(header)&&source.endsWith(suffix));
 const encoded=source.slice(header.length,-suffix.length);
 const payload=from64(encoded);
 assert(payload.toString('base64')===encoded && payload.length>28);
 return payload;
}
async function files(dir){
 const result=[];
 for(const f of await readdir(dir,{withFileTypes:true})){
  assert(!f.isSymbolicLink());
  if(f.isDirectory())for(const sub of await files(join(dir,f.name))) result.push(f.name+'/'+sub);
  else result.push(f.name);
 }
 return result.sort();
}
export const isPublic=name=>/^(?:bio\/[a-z-]+\.svg|work\/[a-z-]+\.svg|lucas\.webp|petalo(?:-lime)?\.svg|petalo-social\.png|social-preview-v1\.jpg|font-\d+\.woff2|archivo-latin-900-normal\.woff2|archivo-LICENSE\.txt|(?:petalo|contact|preview|bio|thinking|work|experience)\.css|(?:petalo|bio|sketches|private-media|demo-shell)\.js|reader\.(?:html|css|js)|demo-shell\.html)$/.test(name);
export const originals=async()=> (await files('assets')).filter(n=>!n.startsWith('vault/')&&!isPublic(n));
const fileId=payload=>payload.subarray(0,12).toString('hex');
export async function checkVault(cases){
 assert((await originals()).length===0,'Unexpected unprotected files in assets');
 const used=new Set(Object.values(cases).map(c=>from64(c.iv).toString('hex')));
 const list=await files(vault);
 assert(list.includes(manifest)&&list.length>1);
 for(const file of list){
  const payload=await unpack(file),id=fileId(payload);
  assert(file===manifest||file===id+'.js');
  assert(!used.has(id),'Reused encryption nonce');
  used.add(id);
 }
 return list.length-1;
}
export async function verifyKey(password){
 const cfg=JSON.parse((await readFile('content.js','utf8')).trim().replace(/^window\.PORTFOLIO\s*=\s*/,'').replace(/;$/,'')).encrypted;
 const mat=await subtle.importKey('raw',Buffer.from(password),'PBKDF2',false,['deriveKey']);
 const key=await subtle.deriveKey({name:'PBKDF2',salt:from64(cfg.salt),iterations:cfg.iterations,hash:'SHA-256'},mat,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 assert(Object.keys(cfg.cases).length);
 for(const entry of Object.values(cfg.cases))await subtle.decrypt({name:'AES-GCM',iv:from64(entry.iv)},key,from64(entry.cipher));
 return key;
}
async function seal(key,name,bytes){
 const iv=randomBytes(12);
 const cipher=await subtle.encrypt({name:'AES-GCM',iv,additionalData:tag(name)},key,bytes);
 const payload=Buffer.concat([iv,Buffer.from(cipher)]);
 const file=name==='@index'?manifest:fileId(payload)+'.js';
 await writeFile(join(vault,file),pack(payload),{flag:'wx'});
 const saved=await unpack(file);
 const restored=await subtle.decrypt({name:'AES-GCM',iv:saved.subarray(0,12),additionalData:tag(name)},key,saved.subarray(12));
 assert(bytes.equals(Buffer.from(restored)),'Encrypted media verification failed');
 return file;
}
export async function migrate(key){
 const names=await originals();
 assert(names.length>0);
 await mkdir(vault);
 const index=Object.create(null);
 for(const name of names)index[name]=await seal(key,name,await readFile(join('assets',name)));
 await seal(key,'@index',Buffer.from(JSON.stringify(index)));
 return names.length;
}
export async function verifyMedia(key){
 async function open(file,name){
  const data=await unpack(file);
  return Buffer.from(await subtle.decrypt({name:'AES-GCM',iv:data.subarray(0,12),additionalData:tag(name)},key,data.subarray(12)));
 }
 const index=JSON.parse((await open(manifest,'@index')).toString());
 const names=Object.keys(index);
 assert(names.length+1===(await files(vault)).length);
 for(const name of names){
  assert(/^[a-f0-9]{24}\.js$/.test(index[name]));
  const bytes=await open(index[name],name);
  const path=resolve('assets',name);
  assert(path.startsWith(resolve('assets')+ (process.platform==='win32'?'\\':'/')));
  const original=await readFile(path).catch(e=>{if(e.code!=='ENOENT')throw e;});
  if(original)assert(bytes.equals(original),'Media mismatch');
 }
 return names;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 assert(process.stdin.isTTY&&process.stdout.isTTY,'Use a local interactive terminal');
 const prompt=createInterface({input:process.stdin,output:new Writable({write(_b,_e,cb){cb();}}),terminal:true});
 process.stdout.write('Existing portfolio password: ');
 const password=await new Promise(ok=>prompt.question('',ok));
 prompt.close();
 const key=await verifyKey(password);
 if(process.argv[2]==='--migrate')await migrate(key);
 console.log('\nVerified protected files:',(await verifyMedia(key)).length);
}
