'use strict';
window.startReader=function({copy,brand,screens,locale,play,leave,setLanguage}){
 document.documentElement.lang=locale;
const modal=document.querySelector('dialog');
const num=i=>String(i+1).padStart(2,'0');

let lang=locale, chapter=0, tab=0, panel='';
const action=(key,text,cls='',active=false)=>`<button class="${cls}" data-go="${key}" ${active?'aria-current="true"':''}>${text}</button>`;
function render(chapter,tab,panel){
 const d=copy[lang],l=d.labels, titles=l.slice(9), idx=(chapter-3)*3+tab, flow=d.flows[idx];
 const link=`<a href="#projects">← ${l[2]}</a>`;
 const menu=titles.map((title,i)=>action(i,num(i)+'　'+title,'',chapter===i)).join('');
 const head=`<header>${action(0,'<img src="petalo.svg" alt="01">','mark')}<strong>${brand}　/　${l[0]}</strong>${action('index',l[1]+' ☰','menu')}<div class="languages">${['en','es','pt'].map(x=>action(x,x.toUpperCase(),'',lang===x)).join('')}</div></header>
 <div class="progress"><div style="width:${(chapter+1)*12.5}%"></div></div>`;
 const kicker=`<small>${num(chapter)} / 08　 ${chapter?titles[chapter].toUpperCase():brand.toUpperCase()+'　·　iOS + ANDROID'}</small>`;
 let html='', [title,role,date,intro,scope]=d.cover;
 if(panel==='index')html=`<section class="panel"><h1>${l[1]}</h1><nav>${menu}</nav></section>`;
 else if(panel==='matrix')html=`<section class="panel"><h1>${d.matrix[0]}</h1>${rows(d.matrix.slice(1))}</section>`;
 else if(!chapter)html=`<div class="story-cover"><section class="cover"><div>${kicker}<h1>${title}</h1></div><picture><source media="(prefers-reduced-motion: reduce)" srcset="work/mobile-onboarding.svg"><img src="work/reader-motion.svg" alt="01"></picture></section>
 <section class="about"><div><strong>${role}</strong><b>${date}</b><span>${scope}</span></div><p>${intro}</p></section></div>`;
 else {
 const a=d.challenge, b=chapter===2?d.ideas:d.end;
 let body='';
 if(chapter===1)body=`<div class="blue"><h1>${a[0]}</h1><strong>${a[1]}</strong></div><div class="cols"><p>${a[2]}</p><p>${a[3]}</p></div>`;
 else if(flow){
 const tabs=d.flows.slice(idx-tab,idx-tab+3).map((item,i)=>action('t'+i,item[2],'',tab===i)).join('');
 const extra=chapter===6?action('matrix',l[5]+' ↗'):chapter===3?'<button data-go="demo">Demo · 40 s ↗</button>':'';
 body=`<div class="flow"><h1>${flow[0]}</h1><p>${flow[1]}</p><div class="tabs">${tabs}</div>
 <button class="screen" data-go="zoom"><span class="device"><img src="${screens[idx]}" alt="${flow[2]} · ${flow[0]}"></span><span>↗<em>${l[4]}</em></span></button>
 <p class="caption">${flow[3]}</p><div class="extra">${extra}</div></div>`;
 }else body=`<div class="summary"><h1>${b[0]}</h1><p>${b[1]}</p>${rows(b.slice(2,8))}${chapter===2?action(3,l[8]+' ↓'):'<strong>'+b[8]+'</strong>'}</div>`;
 html=`<aside><nav>${menu}</nav>${link}</aside><section class="story">${kicker}${body}</section>`;
 }
 const next=flow&&tab<2?'t'+(tab+1):chapter+1;
 const footer=panel?action('back','← '+(panel==='matrix'?titles[6]:l[6]),'forward'):
 (chapter?action('prev','← '+l[3]):link)+`<span>${num(chapter)}　/　08</span>`+(chapter===7?link.replace('<a ','<a class="forward" ').replace('← ','').replace('</a>',' ↗</a>'):action(next,(typeof next==='string'?d.flows[idx+1][2]:titles[next])+' →','forward'));
 return head+`<main tabindex="-1" class="${panel?'overlay':chapter?'inside':'opening'}">${html}</main><footer>${footer}</footer>`;
}
function rows(a){
 return a.map((v,i)=>i%2?'':`<div class="row"><strong>${v}</strong><p>${a[i+1]}</p></div>`).join('');
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const easing='cubic-bezier(.55,0,.18,1)';
const stops=Array.from({length:8},(_,i)=>Array.from({length:i>=3&&i<=6?3:1},(_,t)=>[i,t])).flat();
const track=document.querySelector('#case');
let pages=[],offsets=[],active=-1,root,frame=0,savedY=0;
function build(){
 track.innerHTML=stops.map(([c,t])=>'<div class="stop"><div class="stage">'+render(c,t,'')+'</div></div>').join('');
 pages=[...track.querySelectorAll('.stop')];
 active=-1;
 measure();
}
function measure(){
 if(panel)return;
 offsets=pages.map(p=>p.offsetTop);
 paint();
}
function select(i){
 if(active===i)return;
 active=i;
 [chapter,tab]=stops[i];
 root=pages[i].firstElementChild;
 pages.forEach((p,k)=>{
  p.inert=k!==i;
  if(k!==i){
   p.querySelector('.wipe')?.remove();
   p.querySelectorAll('.flow h1,.flow>p,.device img').forEach(el=>el.removeAttribute('style'));
   p.querySelector('.tabs')?.style.setProperty('--position',stops[k][1]);
  }
 });
 document.title=brand+' · '+copy[lang].labels[9+chapter]+' · Lucas Escobar';
}
function paint(){
 frame=0;
 if(panel)return;
 const y=window.scrollY,h=window.innerHeight;
 let a=0;
 while(a<pages.length-1 && offsets[a+1]<=y+0.5)a++;
 const b=Math.min(a+1,pages.length-1);
 const t=a===b?0:Math.min(1,Math.max(0,1-(offsets[b]-y)/h));
 const blend=t*t*(3-2*t);
 select(blend<.5?a:b);
 const same=stops[a][0]===stops[b][0];
 const progress=(stops[a][0]+1+(stops[b][0]-stops[a][0])*blend)*12.5;
 const stage=root, incoming=active!==a;
 const distance=incoming?blend-1:blend;
 const drift=reduced.matches?0:-distance*Math.min(86,h*.12);
 const opacity=reduced.matches?1:Math.max(0,1-Math.abs(distance)*2.2);
 const shift=incoming?y-offsets[b]:t*h;
 stage.style.transform='translateY('+shift+'px)';
 stage.querySelector('.progress div').style.width=progress+'%';
 const body=stage.querySelector('.story, .story-cover');
 body.style.opacity=1;
 body.style.transform='none';
 const swap=!same&&!reduced.matches&&t>0&&t<1;
 const otherPage=swap?pages[incoming?a:b]:null;
 const prior=track.querySelector('.passing');
 if(prior&&prior!==otherPage)prior.classList.remove('passing');
 if(swap){
  otherPage.classList.add('passing');
  for(const i of [a,b]){
   const pane=pages[i].firstElementChild;
   pane.style.transform='translateY('+(i===a?t*h:y-offsets[b])+'px)';
   const content=pane.querySelector('.story,.story-cover');
   const amount=i===a?-blend:1-blend;
   content.style.transform='translateY('+amount*104+'%)';
   content.style.opacity=1-Math.abs(amount)*.48;
  }
 }
 const photo=stage.querySelector('.screen img');
 if(!photo)return;
 for(const el of stage.querySelectorAll('.flow h1,.flow>p')){
  el.style.transform='translateY('+(same?drift*.72:0)+'px)';
  el.style.opacity=same?opacity:1;
 }
 const tabs=stage.querySelector('.tabs');
 const slide=same&&!reduced.matches&&t>0&&t<1;
 tabs.style.setProperty('--position',slide?stops[a][1]+blend:tab);
 let overlay=stage.querySelector('.wipe');
 if(!slide){
  overlay?.remove();
  photo.style.transform='none';
  return;
 }
 // The two screenshots slide inside a stationary phone frame.
 if(!overlay){
  overlay=document.createElement('img');
  overlay.className='wipe';overlay.alt='';
  photo.after(overlay);
 }
 const other=pages[incoming?a:b].querySelector('.screen img').src;
 if(overlay.src!==other)overlay.src=other;
 const offset=incoming?1-blend:-blend;
 photo.style.transform='translateY('+offset*100+'%)';
 overlay.style.transform='translateY('+(offset+(incoming?-1:1))*100+'%)';
}
function schedule(){
 if(!frame)frame=requestAnimationFrame(paint);
}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',measure);
new ResizeObserver(measure).observe(track);
document.fonts.ready.then(measure);
function jump(i,immediate=false){
 if(i<0||i>=pages.length)return;
 const adjacent=Math.abs(i-active)===1;
 if(adjacent&&!immediate&&!reduced.matches){
  window.scrollTo({top:offsets[i],behavior:'smooth'});
  return;
 }
 const old=root;
 window.scrollTo({top:offsets[i],behavior:'instant'});
 paint();
 if(!immediate&&!reduced.matches&&old!==root){
  root.querySelector('main').animate([{opacity:.25,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:420,easing});
 }
}
// Leave tall pages readable. At an edge, group wheel momentum into one stop.
let lastWheel=-Infinity,lockedUntil=0,delta=0;
window.addEventListener('wheel',event=>{
 if(panel||modal.open||event.ctrlKey||event.metaKey||event.shiftKey||
    !event.cancelable||Math.abs(event.deltaX)>=Math.abs(event.deltaY))return;
 const now=performance.now(),dir=Math.sign(event.deltaY);
 const gap=now-lastWheel;
 lastWheel=now;
 if(gap>145||Math.sign(delta)!==dir)delta=0;
 if(now<lockedUntil){
  event.preventDefault();
  if(gap<110)lockedUntil=Math.max(lockedUntil,now+130);
  return;
 }
 const start=offsets[active],end=start+pages[active].offsetHeight-innerHeight;
 const room=dir>0?end-scrollY:scrollY-start;
 const pixels=event.deltaY*(event.deltaMode===1?18:event.deltaMode===2?innerHeight:1);
 if(room>6){
  if(Math.abs(pixels)>=room){
   event.preventDefault();
   window.scrollTo({top:dir>0?end:start,behavior:'instant'});
  }
  return;
 }
 if(active+dir<0||active+dir>=pages.length)return;
 event.preventDefault();
 delta+=pixels;
 if(Math.abs(delta)<32)return;
 delta=0;
 lockedUntil=now+(reduced.matches?160:550);
 jump(active+dir);
},{passive:false});
let gesture;
window.addEventListener('touchstart',e=>{
 const point=e.touches[0];
 gesture=e.touches.length===1&&!panel&&!modal.open
  ?{x:point.clientX,y:point.clientY,index:active,top:scrollY}:null;
},{passive:true});
window.addEventListener('touchend',e=>{
 const start=gesture;
 gesture=null;
 if(!start||panel||modal.open||e.touches.length)return;
 const point=e.changedTouches[0],dy=start.y-point.clientY;
 if(Math.abs(dy)<64||Math.abs(dy)<Math.abs(start.x-point.clientX))return;
 const i=start.index,dir=Math.sign(dy);
 const edge=offsets[i]+(dir>0?pages[i].offsetHeight-innerHeight:0);
 if(Math.abs(start.top-edge)>6||i+dir<0||i+dir>=pages.length)return;
 if(e.cancelable)e.preventDefault();
 requestAnimationFrame(()=>{
  if(!panel&&!modal.open)window.scrollTo({top:offsets[i+dir],behavior:reduced.matches?'instant':'smooth'});
 });
},{passive:false});
// Keep the header still while the index and the reading surface trade places.
function panelTransition(change,opening){
 document.querySelector('.panel-exit')?.remove();
 if(reduced.matches||!root.animate){change();return}
 const source=root.querySelector('main');
 const box=source.getBoundingClientRect();
 const ghost=source.cloneNode(true);
 ghost.classList.add('panel-exit');
 ghost.inert=true;
 Object.assign(ghost.style,{left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px'});
 document.body.append(ghost);
 change();
 const motion='cubic-bezier(.22,.72,.18,1)';
 const exit=ghost.animate([{opacity:1,transform:'none'},
  {opacity:0,transform:'translateY('+(opening?-22:18)+'px)'}],
  {duration:220,easing:'ease-in',fill:'forwards'});
 exit.onfinish=()=>ghost.remove();
 const target=root.querySelector('main');
 const items=opening?target.querySelectorAll('h1,nav button,.row'):[target];
 items.forEach((el,i)=>el.animate([
  {opacity:0,transform:'translateY('+(opening?24:-20)+'px)'},
  {opacity:1,transform:'none'}
 ],{duration:410,delay:145+i*31,easing:motion,fill:'backwards'}));
 root.querySelector('footer').animate([{opacity:0},{opacity:1}],{duration:320,delay:130,fill:'backwards'});
}
function showPanel(key){
 if(!panel)savedY=scrollY;
 panel=key;
 document.documentElement.classList.add('in-panel');
 track.hidden=true;
 root=document.querySelector('#detail');
 root.hidden=false;
 root.innerHTML=render(chapter,tab,panel);
 window.scrollTo(0,0);
 root.querySelector('main').focus({preventScroll:true});
}
function dismiss(){
 panel='';
 document.querySelector('#detail').hidden=true;
 document.documentElement.classList.remove('in-panel');
 track.hidden=false;
 active=-1;
 measure();
 window.scrollTo({top:savedY,behavior:'instant'});
 paint();
}
let flight;
function zoom(close=false){
 const thumb=root.querySelector('.screen img'), image=modal.querySelector('img');
 flight?.cancel();
 if(!thumb||reduced.matches||!image.animate){if(close)modal.close();return}
 const a=thumb.getBoundingClientRect(),b=image.getBoundingClientRect();
 if(!b.width){if(close)modal.close();return}
 const x=a.x+a.width/2-b.x-b.width/2,y=a.y+a.height/2-b.y-b.height/2;
 flight=image.animate([{transform:'translate('+x+'px,'+y+'px) scale('+a.width/b.width+')',borderRadius:'38px'},
  {transform:'none',borderRadius:'0'}],{duration:close?320:460,easing,direction:close?'reverse':'normal'});
 if(close)flight.onfinish=()=>modal.close();
}
function go(key){

 if(key==='demo'){play(copy[lang].labels[7]);return}
 if(key==='zoom'){
  const src=root.querySelector('.screen img');
  modal.querySelector('img').src=src.src;
  modal.querySelector('img').alt=src.alt;
  modal.querySelector('button').textContent='× '+copy[lang].labels[7];
  modal.showModal();zoom();return;
 }
 if(Object.hasOwn(copy,key)){
  const i=active,overlay=panel;
  if(panel)dismiss();
  lang=key;setLanguage(key);document.documentElement.lang=lang;
  build();jump(i,true);
  if(overlay)showPanel(overlay);
  return;
 }
 if(key==='index'||key==='matrix'){
  panelTransition(()=>{if(panel===key)dismiss();else showPanel(key)},panel!==key);
  return;
 }
 if(panel){
  panelTransition(()=>{
   dismiss();
   if(key!=='back')jump(stops.findIndex(([c])=>c===Number(key)),true);
   root.querySelector(key==='back'?'.menu':'main').focus({preventScroll:true});
  },false);
  return;
 }
 if(key==='back')return;
 if(key==='prev')jump(active-1);
 else if(/^t[012]$/.test(key))jump(active-tab+Number(key[1]));
 else jump(stops.findIndex(([c])=>c===Number(key)));
}
document.addEventListener('click',e=>{
 if(e.target.closest('a[href="#projects"]')){e.preventDefault();leave();return}
 const btn=e.target.closest('[data-go]');
 if(btn&&root.contains(btn))go(btn.dataset.go);
});
modal.onclick=e=>{e.preventDefault();zoom(true)};
modal.oncancel=e=>{e.preventDefault();zoom(true)};
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'&&panel)go('back');
 else if(!panel&&['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();jump(active+(e.key==='ArrowRight'?1:-1));
 }
});
build();
if(!reduced.matches)root.querySelectorAll('.cover h1,.about>div,.about p').forEach((el,i)=>el.animate(
 [{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],
 {duration:500,delay:50+i*85,easing:'ease-out',fill:'backwards'}));

};
