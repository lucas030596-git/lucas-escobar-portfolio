'use strict';
// Script transport also works in a local file:// preview. Only ciphertext is served.
window.PrivateMedia=(()=>{
 const encoder=new TextEncoder();
 const decoder=new TextDecoder();
 let catalog,sessionKey;
 let active;
 async function read(key,file,name){
  const encoded=await new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='assets/vault/'+file;
   script.onload=()=>{resolve(script.payload);script.remove();};
   script.onerror=()=>{script.remove();reject(Error('Media unavailable'));};
   document.head.append(script);
  });
  const binary=atob(encoded);
  const data=new Uint8Array(binary.length);
  for(let i=0;i<data.length;i++)data[i]=binary.charCodeAt(i);
  return crypto.subtle.decrypt({
   name:'AES-GCM',iv:data.subarray(0,12),additionalData:encoder.encode('portfolio-media-v1:'+name)
  },key,data.subarray(12));
 }
 async function open(key){
  if(catalog)return;
  const entries=JSON.parse(decoder.decode(await read(key,'manifest.js?v=reader-5a9f477347f9d815','@index')));
  for(const file of Object.values(entries))if(!/^[a-f0-9]{24}\.js$/.test(file))throw Error('Invalid media index');
  sessionKey=key;
  catalog=entries;
 }
 function release(){
  if(!active)return;
  active.observer?.disconnect();
  active.control.abort();
  for(const url of active.urls)URL.revokeObjectURL(url);
  active=null;
 }
 const mime={png:'image/png',webp:'image/webp',svg:'image/svg+xml',jpg:'image/jpeg',pdf:'application/pdf'};
 function mount(article){
  if(!article||!catalog)return;
  const state=active={urls:[],control:new AbortController()};
  const {signal}=state.control;
  const pending=new Map();
  async function bytes(name){
   if(!Object.hasOwn(catalog,name))throw Error('Unknown media');
   return read(sessionKey,catalog[name],name);
  }
  function url(name){
   if(!pending.has(name))pending.set(name,bytes(name).then(data=>{
    if(signal.aborted)return;
    const type=mime[name.split('.').pop().toLowerCase()];
    if(!type)throw Error('Unsupported media');
    const value=URL.createObjectURL(new Blob([data],{type}));
    state.urls.push(value);
    return value;
   }).catch(error=>{pending.delete(name);throw error;}));
   return pending.get(name);
  }
  async function load(el){
   const name=el.dataset.private;
   try {
    const value=await url(name);
    if(signal.aborted)return;
    if(el.tagName==='IMG')el.src=value;
    else {el.href=value;el.download=name.split('/').pop();}
    el.removeAttribute('aria-busy');
   }catch{
    if(!signal.aborted)el.dataset.failed='true';
   }
  }
  const observer=state.observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    observer.unobserve(entry.target);
    load(entry.target);
   }
  },{rootMargin:'600px 0px'});
  for(const el of article.querySelectorAll('[data-private]')){
   el.setAttribute('aria-busy','true');
   observer.observe(el);
   if(el.tagName==='A')el.addEventListener('click',async e=>{
    if(el.hasAttribute('download')&&el.href.startsWith('blob:'))return;
    e.preventDefault();
    await load(el);
    if(!signal.aborted&&el.href.startsWith('blob:'))el.click();
   },{signal});
  }
  const frame=article.querySelector('.case-walkthrough-frame');
  if(frame){
   window.addEventListener('message',async e=>{
    if(e.source!==frame.contentWindow||e.data!=='demo-ready'||!e.ports[0])return;
    const port=e.ports[0];
    try {
     // Resolve the original directory only from the authenticated, decrypted manifest.
     const entries=Object.keys(catalog).filter(path=>path.endsWith('-demo/index.html'));
     if(entries.length!==1)throw Error('Missing or ambiguous demo');
     const directory=entries[0].slice(0,-'index.html'.length);
     const file=name=>bytes(directory+name);
     const [html,css,js,...images]=await Promise.all(['index.html','player.css','player.js',...Array.from({length:7},(_,i)=>'image-'+(i+1)+'.webp')].map(file));
     if(!signal.aborted)port.postMessage({html:decoder.decode(html),css:decoder.decode(css),js:decoder.decode(js),images},images);
    }catch{if(!signal.aborted)frame.dataset.failed='true';}
    finally{port.close();}
   },{signal});
   frame.src='assets/demo-shell.html';
  }
 }
 async function readerScreens(names){
  if(!catalog||!names.every(name=>Object.hasOwn(catalog,name)))throw Error('Missing private screens');
  return Promise.all(names.map(async name=>{
   const data=await read(sessionKey,catalog[name],name);
   return new Blob([data],{type:'image/png'});
  }));
 }
 return {open,release,mount,readerScreens};
})();
