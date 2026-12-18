'use strict';
window.startReader=function({copy,brand,screens,locale,play,leave,setLanguage,reader}){
 document.documentElement.lang=locale;
const modal=document.querySelector('dialog');
const num=i=>String(i+1).padStart(2,'0');

let lang=locale, chapter=0, tab=0, panel='';
const action=(key,text,cls='',active=false)=>`<button class="${cls}" data-go="${key}" ${active?'aria-current="true"':''}>${text}</button>`;
// Existing encrypted records predate the optional reader configuration.
const walkthrough=reader?reader.mode==='guided':!!copy[lang].steps;
const config=reader??(walkthrough
 ?{art:'bulk-workflows',number:'04',platform:'B2B'}
 :{art:'mobile-onboarding',motion:'reader-motion',platform:'iOS + ANDROID',
   groups:[3,3,3,3],matrix:6,demo:3});
const editorial=config.mode==='editorial';
if(editorial)document.documentElement.classList.add('editorial');
const compare=config.mode==='compare';
if(compare)document.documentElement.classList.add('compare');
const groups=editorial||compare?[]:walkthrough?[6]:config.groups;
const lengths=editorial?[1,...config.pages.map(p=>p?.length??1)]:compare?[1,1,1,1,7,1,1,1]:[1,1,1,...groups,...(walkthrough?[1,1]:[1])];
const count=lengths.length;
const offsetsByGroup=groups.map((_,i)=>groups.slice(0,i).reduce((sum,n)=>sum+n,0));
const still='work/'+config.art+'.svg';
const picture=config.motion
 ?`<source media="(prefers-reduced-motion: reduce)" srcset="${still}"><img src="work/${config.motion}.svg" alt="01">`
 :`<img src="${still}" alt="">`;
const total=String(count).padStart(2,'0');
const percent=100/count;
if(walkthrough)document.documentElement.classList.add('guided');
let limited=false;
function gallery(d,i){
 const [name,caption]=d.images[i];
 const tabs=d.images.map(([label],j)=>action('image'+j,label,'',i===j)).join('');
 return `<section class="panel gallery"><h1>${name}</h1><div class="choices">${tabs}</div>
 <button class="preview crop${i}" data-go="zoom"><img src="${screens[(config.gallery??[0,0,0,2,1])[i]]}" alt="${caption}"><b>↗ ${d.labels[4]}</b></button><p>${caption}</p></section>`;
}
function guidedPage(d,c,t){
 const u=d.ui;
 const open=i=>action('image'+i,u[7]+' ↗','source');
 if(c===1){
  const [title,intro,label,context,table,profile]=d.challenge;
  return `<h1>${title}</h1><p>${intro}</p><div class="evidence"><small>${label}</small>
  <button class="focus-crop" data-go="image1"><img src="${screens[0]}" alt="${d.images[1][1]}"></button></div>
  <p>${context}</p><div class="choices">${action('image0',table+' ↗')+action('image4',profile+' ↗')}</div>`;
 }
 if(c===2)return '<div class="blue"><h1>'+d.ideas[0]+'</h1></div>'+rows(d.ideas.slice(1));
 if(c>3){
  const [title,intro,...pairs]=c===4?d.limit:d.end;
  const label=pairs.pop();
  const video=c===5&&d.video?'<a href="https://www.youtube.com/watch?v='+d.video+'" target="_blank" rel="noopener noreferrer">'+u[16]+' ↗</a>':'';
  return `<div class="summary"><h1>${title}</h1><p>${intro}</p>${rows(pairs)}
   <div class="choices">${action(c===4?'limit':'s0',label+' ↗')}${video}</div></div>`;
 }
 const [title,intro]=d.steps[t===3&&limited?6:t];
 const done=t===5,selected=t>=2;
 const person=(name,i)=>{
  const checked=selected&&i<2;
  const status=i===3?u[3]:done&&checked?d.plans[1]:u[2];
  return `<div class="person ${checked?'chosen':''}"><span class="check">${checked?'✓':''}</span><strong>${name}</strong><span class="dept">${u[4+i%2]}</span><span>${status}</span></div>`;
 };
 const plan=(label,i)=>`<button class="option ${!i&&limited?'short':''}" data-go="${i?'s4':'limit'}"><strong>${label}</strong><span>${u[9+i]}</span><b>${u[11+i]} ↗</b></button>`;
 const heading=done?u[14]+' · 2 / 2':t===4?d.plans[1]+' × 2':(t===3?u[8]:u[1])+' · '+(selected?2:0);
 const filter=t<3?action(t?'s0':'s1',u[2]+' · 3','filter',!!t):'';
 const content=t===3?d.plans.map(plan).join(''):d.people.slice(0,t===0?4:t===4?2:3).map(person).join('');
 const control=t===1?action('s2',d.steps[1][2]+' →','primary'):t===2?action('s1',u[6]):t===4?action('s1',u[13]+' ↗'):done?action('s0',d.steps[5][2]+' ↺'):'';
 return `<h1>${title}</h1><p>${intro}</p><div class="simulation">
 <small>${u[0]}</small><div class="workspace"><div class="toolbar">${heading}${filter}</div>
 ${content}<div class="controls">${control}</div></div>${done?'':open([0,1,2,3,3][t])}</div>`;
}

// A comparison has two parallel paths through the same six stops.
let branch=0;
function comparePage(d,c,t){
 const {challenge:a,ideas:b,choice:q,labels:l,ui:u,stages}=d;
 const link=(k,title)=>action(k,title+' ↗','route');
 const pair=(left,right)=>'<div class="routes">'+left+right+'</div>';
 const tile=(k,label,title,subtitle='')=>action(k,`<span>${label}</span><strong>${title}</strong>${subtitle}<i>↗</i>`,'tile');
 const intro=v=>`<h1>${v[0]}</h1><p>${v[1]}</p>`;
 if(c===1)return intro(a)+`<div class="callout">${a[2]}</div><p>${a[3]}</p>`+link('find0',u[10]);
 if(c===2)return intro(b)+pair(tile('ref0',b[2],b[3]),tile('find0',b[4],b[5]))+link('archive',b[6]);
 if(c===4&&!t)return intro(q)+pair(tile('path01',q[2],q[3],q[4]),tile('path11',q[5],q[6],q[7]))+`<p class="note">${q[8]}</p>`;
 if(c!==4){
  const v=({3:d.architecture,5:d.uncertain,6:d.recovery,7:d.end})[c];
  const links=({3:link(4,l[8])+link('archive',u[1]),5:link('path02',q[3])+link('path12',q[6]),
   6:link('path05',stages[4]+' · '+q[3])+link('path15',q[6]),7:link('archive',u[1])+link(4,l[8])})[c];
  return `<h1>${v[0]}</h1><div class="decisions">${rows(v.slice(1))}</div>${links}`;
 }
 const [title,desc,tip]=d.examples[branch*6+t-1];
 const name=q[3+branch*3],src=screens[4+branch*2+Number(t>1)];
 const codes=d.codes??['P0','P2'];
 const switches=[0,1].map(i=>action('path'+i+t,codes[i]+' '+q[3+i*3],'',i===branch)).join('');
 const tabs=stages.map((v,i)=>action('t'+(i+1),v,'',t===i+1)).join('');
 const alt=name+' · '+stages[t-1]+' · '+title;
 const img=`<img src="${src}" alt="${alt}">`;
 let art=img;
 if(t>1&&t<6&&config.crops[branch*4+t-2][0].length){
  const crop=([w,h,width,x,y])=>`<span class="cut" style="aspect-ratio:${w}/${h};--size:${100*width/w}%;--x:${100*x/w}%;--y:${100*y/h}%">${img}</span>`;
  const [wide,narrow]=config.crops[branch*4+t-2];
  const v=d.timeline;
  const timeline=(d.times??['09:41','09:45','10:00','…']).map((time,i)=>`<span><b>${time}</b>${v[i?i+1:branch]}</span>`).join('');
  art=`<span class="wide">${wide.map(crop).join('')}</span><span class="narrow">${narrow.length?narrow.map(crop).join(''):t===5?timeline:wide.map(crop).join('')}</span>`;
 }
 return `<div class="switch">${switches}${action(4,'← '+u[6])}</div><div class="steps">${tabs}</div>
 <div class="comparison"><div><h1>${title}</h1><p>${desc}</p>${tip?'<p>'+tip+'</p>':''}</div>
 <button class="preview" data-go="zoom"><span class="canvas">${art}</span><span>${l[4]} ↗ <em>${u[5]}</em></span></button></div>`;
}
function comparePanel(d,key){
 const {ui:u,labels:l,refs,choice:q}=d;
 const i=Number(key.at(-1));
 if(key==='archive'){
  const items=refs.map(([name],j)=>action('ref'+j,name)).join('');
  const paths=[0,1].map(j=>action('path'+j+'1',u[6]+' · '+q[3+j*3])+action('path'+j+'6',u[8]+' · '+q[3+j*3])).join('');
  return `<section class="panel"><h1>${u[1]}</h1><nav>${items}${action('find0',u[3])}${paths}</nav></section>`;
 }
 if(key.startsWith('ref')){
  const [name,label,desc,decision]=refs[i];
  return `<section class="panel"><h1>${name}</h1><div class="reference"><button class="preview" data-go="zoom"><img src="${screens[i]}" alt="${name} · ${desc}">${l[4]} ↗</button>
   <div><small>${label}</small><p>${desc}</p><p>${decision}</p>${action('find0',u[10]+' ↗','route')}</div></div></section>`;
 }
 const list=d.findings.slice(i*9,i*9+9);
 return `<section class="panel"><h1>${u[3]} ${i+1} / 4</h1>${list.map((v,j)=>j%3?'':`<div class="row"><strong>${v}</strong><div><p>${list[j+1]}</p><p>${list[j+2]}</p></div></div>`).join('')}</section>`;
}
let expanded=false, selected=false, confirmed=false;
if(config.examples)document.documentElement.classList.add('examples');
function examplePage(d,c){
 const a=c===1?d.challenge:d.ideas,u=d.ui;
 const money=n=>new Intl.NumberFormat(lang,{style:'currency',currency:'EUR'}).format(n);
 const sample=c===1?
  '<button data-go="expand" aria-expanded="'+expanded+'">'+a[1]+'<b aria-hidden="true">'+(expanded?'−':'+')+'</b></button>'+
  '<p>'+u[1]+'<strong>'+money(29)+'</strong></p>'+
  (expanded?'<div>'+[money(24),money(5),u[5]].map((v,i)=>'<p>'+u[i+2]+'<strong>'+v+'</strong></p>').join('')+'</div>':'')
  :'<strong>'+u[6]+'</strong>'+(confirmed?'<p role="status">'+a[selected?5:4]+'</p>'+action('edit',a[6]):
  '<label><input type="checkbox" '+(selected?'checked':'')+'>'+a[2]+'</label>'+action('confirm',a[3]));
 return '<div class="sample"><div><h1>'+a[0]+'</h1><p>'+a[c===1?2:1]+'</p></div>'+
  '<section><small>'+u[0]+'</small><div class="example-box">'+sample+'</div><p>'+a[c===1?3:7]+'</p></section></div>';
}
function editorialPage(d,c,t){
 const group=config.pages[c-1],items=d.chapters[c-1];
 if(!group)return '<div class="summary"><h1>'+items[0]+'</h1><p>'+items[1]+'</p>'+rows(items.slice(2))+'</div>';
 const [title,body,label,caption,alt]=items[t];
 const [image,desktop,mobile]=group[t];
 const crop=([w,h,width,x,y],cls)=>
  '<span class="slice '+cls+'" style="aspect-ratio:'+w+'/'+h+';max-width:'+Math.round((cls==='wide'?426:326)*w/h)+'rem">'+
  '<img src="'+screens[image]+'" alt="'+alt+'" style="width:'+100*width/w+'%;left:'+100*x/w+'%;top:'+100*y/h+'%"></span>';
 const tabs=group.length>1?'<div class="tabs" style="--position:'+t+';--count:'+group.length+'">'+
  items.map((row,i)=>action('t'+i,row[2],'',i===t)).join('')+'</div>':'';
 return '<div class="study"><div><h1>'+title+'</h1><p>'+body+'</p>'+tabs+'</div>'+
  '<button class="preview" data-go="zoom"><span class="mat">'+crop(desktop,'wide')+crop(mobile,'narrow')+
  '</span><span class="legend">'+caption+' <b>'+d.labels[4]+' ↗</b></span></button></div>';
}
function render(chapter,tab,panel){
 const d=copy[lang],l=d.labels,titles=l.slice(9);
 const start=offsetsByGroup[chapter-3],idx=start+tab;
 const flow=!walkthrough&&start!==undefined&&d.flows[idx];
 const link=`<a href="#projects">← ${l[2]}</a>`;
 const menu=titles.map((title,i)=>action(i,num(i)+'　'+title,'',chapter===i)).join('');
 const head=`<header>${action(0,'<img src="petalo.svg" alt="01">','mark')}<strong>${brand}　/　${l[0]}</strong>${action('index',l[1]+' ☰','menu')}<div class="languages">${['en','es','pt'].map(x=>action(x,x.toUpperCase(),'',lang===x)).join('')}</div></header>
 <div class="progress"><div style="width:${(chapter+1)*percent}%"></div></div>`;
 const counter=config.number&&!chapter?config.number:num(chapter)+' / '+total;
 const platform=compare?d.ui[0]:config.platform;
 const kicker=`<small>${counter}　 ${chapter?titles[chapter].toUpperCase():brand.toUpperCase()+'　·　'+platform}</small>`;
 let html='', [title,role,date,intro,scope]=d.cover;
 if(panel==='index')html=`<section class="panel"><h1>${l[1]}</h1><nav>${menu}</nav></section>`;
 else if(panel.startsWith('image'))html=gallery(d,Number(panel.slice(5)));
 else if(panel==='matrix')html=`<section class="panel"><h1>${d.matrix[0]}</h1>${rows(d.matrix.slice(1))}</section>`;
 else if(compare&&panel)html=comparePanel(d,panel);
 else if(!chapter)html=`<div class="story-cover"><section class="cover"><div>${kicker}<h1>${title}</h1></div><picture>${picture}</picture></section>
 <section class="about"><div><strong>${role}</strong><b>${date}</b><span>${scope}</span></div><p>${intro}</p></section></div>`;
 else {
 const a=d.challenge, b=chapter===2?d.ideas:d.end;
 let body='';
 if(editorial)body=editorialPage(d,chapter,tab);
 else if(compare)body=comparePage(d,chapter,tab);
 else if(walkthrough)body=guidedPage(d,chapter,tab);
 else if(config.examples&&chapter<=2)body=examplePage(d,chapter);
 else if(chapter===1)body=`<div class="blue"><h1>${a[0]}</h1><strong>${a[1]}</strong></div><div class="cols"><p>${a[2]}</p><p>${a[3]}</p></div>`;
 else if(flow){
 const tabs=d.flows.slice(start,start+lengths[chapter]).map((item,i)=>action('t'+i,item[2],'',tab===i)).join('');
 const extra=chapter===config.matrix?action('matrix',l[5]+' ↗'):chapter===config.demo?'<button data-go="demo">Demo · 40 s ↗</button>':'';
 body=`<div class="flow"><h1>${flow[0]}</h1><p>${flow[1]}</p><div class="tabs">${tabs}</div>
 <button class="screen" data-go="zoom"><span class="device"><img src="${screens[idx]}" alt="${config.examples?flow[3]:flow[2]+" · "+flow[0]}"></span><span>↗<em>${l[4]}</em></span></button>
 <p class="caption">${flow[3]}</p><div class="extra">${extra}</div></div>`;
 }else body=`<div class="summary"><h1>${b[0]}</h1><p>${b[1]}</p>${rows(b.slice(2,8))}${chapter===2?action(3,l[8]+' ↓'):'<strong>'+b[8]+'</strong>'}</div>`;
 html=`<aside><nav>${menu}</nav>${link}</aside><section class="story">${kicker}${body}</section>`;
 }
 const next=tab+1<lengths[chapter]?(walkthrough?'s':'t')+(tab+1):chapter+1;
 let footer=panel?action('back','← '+(panel==='matrix'?titles[config.matrix]:l[6]),'forward'):
 (chapter?action('prev','← '+l[3]):link)+`<span>${num(chapter)}　/　${total}</span>`+(chapter===count-1?link.replace('<a ','<a class="forward" ').replace('← ','').replace('</a>',' ↗</a>'):action(next,(typeof next==='string'?editorial?d.chapters[chapter-1][tab+1][2]:compare?(tab?d.stages[tab]:d.choice[3+3*branch]+' · '+(d.codes?.[branch]??'P'+branch*2)):walkthrough?d.steps[tab][2]:d.flows[idx+1][2]:titles[next])+' →','forward'));
 if(compare&&/^(ref|find)/.test(panel)){
  const i=Number(panel.at(-1)),prefix=panel.slice(0,-1);
  footer=action('back','← '+l[6])+'<div>'+(i?action(prefix+(i-1),'← '+l[3]):'')+'</div>'+
   (i<3?action(prefix+(i+1),d.ui[2]+' →','forward'):action('archive',d.ui[1]+' ↗','forward'));
 }
 return head+`<main tabindex="-1" class="${panel?'overlay':chapter?'inside':'opening'}">${html}</main><footer>${footer}</footer>`;
}
function rows(a){
 return a.map((v,i)=>i%2?'':`<div class="row"><strong>${v}</strong><p>${a[i+1]}</p></div>`).join('');
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const easing='cubic-bezier(.55,0,.18,1)';
const stops=lengths.flatMap((length,i)=>Array.from({length},(_,t)=>[i,t]));
const track=document.querySelector('#case');
let pages=[],offsets=[],active=-1,root,savedY=0,views=[],passing;
function build(){
 track.innerHTML=stops.map(([c,t])=>'<div class="stop"><div class="stage">'+render(c,t,'')+'</div></div>').join('');
 pages=[...track.querySelectorAll('.stop')];
 // Prepare adjacent images once. A swipe never adds or removes a screenshot.
 views=pages.map((page,i)=>{
  page.inert=true;
  const stage=page.firstElementChild;
  const find=selector=>stage.querySelector(selector);
  const photo=find('.device img');
  if(photo){
   for(const delta of [-1,1]){
    const src=screens[i-3+delta];
    if(!src)continue;
    const img=new Image();
    img.alt='';img.className='wipe';img.src=src;
    img.style.transform='translateY('+delta*100+'%)';
    photo.parentElement.append(img);
   }
   const tabs=find('.tabs');
   tabs.style.setProperty('--position',stops[i][1]);
   if(tabs.childElementCount!==3)tabs.style.setProperty('--count',tabs.childElementCount);
  }
  return {stage,photo,body:find('.story,.story-cover'),progress:find('.progress div'),tabs:find('.tabs')};
 });
 passing=null;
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
 if(active>=0){
  if(limited&&stops[active][1]===3)updateLimit(false);
  pages[active].inert=true;
  const old=views[active];
  old.stage.style.removeProperty('--travel');
  old.stage.style.removeProperty('--fade');
  old.stage.style.removeProperty('--chapter-fade');
  old.stage.style.removeProperty('--step');
  old.tabs?.style.setProperty('--position',tab);
 }
 active=i;
 [chapter,tab]=stops[i];
 root=views[i].stage;
 pages[i].inert=false;
 document.title=brand+' · '+copy[lang].labels[9+chapter]+' · Lucas Escobar';
}
function paint(){
 if(panel)return;
 const y=window.scrollY,h=window.innerHeight;
 let a=0;
 while(a<pages.length-1 && offsets[a+1]<=y+0.5)a++;
 const b=Math.min(a+1,pages.length-1);
 const t=a===b?0:Math.min(1,Math.max(0,1-(offsets[b]-y)/h));
 const blend=t*t*(3-2*t);
 select(blend<.5?a:b);
 const same=stops[a][0]===stops[b][0];
 const devices=views[a].photo&&views[b].photo;
 const progress=(stops[a][0]+1+(stops[b][0]-stops[a][0])*blend)*percent;
 const incoming=active!==a;
 const stage=views[active];
 const distance=incoming?blend-1:blend;
 const shift=incoming?y-offsets[b]:t*h;
 stage.stage.style.transform='translate3d(0,'+shift+'px,0)';
 stage.progress.style.width=progress+'%';
 const moving=!reduced.matches&&t>0&&t<1;
 const swap=moving&&!devices;
 const other=swap?pages[incoming?a:b]:null;
 if(passing!==other){
  passing?.classList.remove('passing');
  passing=other;
  passing?.classList.add('passing');
 }
 if(swap){
  for(const i of [a,b]){
   const pane=views[i];
   pane.stage.style.transform='translate3d(0,'+(i===a?t*h:y-offsets[b])+'px,0)';
   const amount=i===a?-blend:1-blend;
   pane.body.style.transform='translate3d(0,'+amount*104+'%,0)';
   pane.body.style.opacity=1-Math.abs(amount)*.48;
  }
 }else{
  stage.body.style.opacity=1;
  stage.body.style.transform='none';
 }
 if(!stage.photo)return;
 // A single coordinate drives the image strip, copy and active tab, even
 // when moving from the final screen of one chapter to the next chapter.
 const phase=moving&&devices?distance:0;
 stage.stage.style.setProperty('--travel',(-phase*100)+'%');
 stage.stage.style.setProperty('--step',(-phase*64)+'px');
 const fade=Math.max(0,1-Math.abs(phase)*2);
 stage.stage.style.setProperty('--fade',fade);
 stage.stage.style.setProperty('--chapter-fade',same?1:fade);
 stage.tabs.style.setProperty('--position',same?tab+phase:tab);
}
// Native scroll events already run before paint. Deferring again puts the
// counter-translation a frame behind the browser's scroll position.
window.addEventListener('scroll',paint,{passive:true});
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
let lastWheel=-Infinity,lastDirection=0,consumed=false,delta=0;
window.addEventListener('wheel',event=>{
 // Let continuous trackpad gestures scroll natively. A mouse notch on its
 // own can be too short to move past the browser's nearest snap point.
 if(walkthrough&&!event.deltaMode&&![100,120].includes(Math.abs(event.deltaY)))return;
 if(panel||modal.open||event.ctrlKey||event.metaKey||event.shiftKey||
    !event.cancelable||Math.abs(event.deltaX)>=Math.abs(event.deltaY))return;
 const now=performance.now(),dir=Math.sign(event.deltaY);
 const gap=now-lastWheel;
 lastWheel=now;
 if(gap>125||lastDirection!==dir){
  consumed=false;
  delta=0;
 }
 lastDirection=dir;
 if(consumed){event.preventDefault();return}
 const start=offsets[active],end=start+pages[active].offsetHeight-innerHeight;
 const room=dir>0?end-scrollY:scrollY-start;
 const pixels=event.deltaY*(event.deltaMode===1?18:event.deltaMode===2?innerHeight:1);
 if(room>6){
  if(Math.abs(pixels)>=room){
   event.preventDefault();
   consumed=true;
   window.scrollTo({top:dir>0?end:start,behavior:reduced.matches?'instant':'smooth'});
  }
  return;
 }
 if(active+dir<0||active+dir>=pages.length)return;
 event.preventDefault();
 delta+=pixels;
 if(Math.abs(delta)<32)return;
 delta=0;
 consumed=true;
 jump(active+dir);
},{passive:false});
let gesture;
window.addEventListener('touchstart',e=>{
 const point=e.touches[0];
 gesture=!walkthrough&&e.touches.length===1&&!panel&&!modal.open
  ?{x:point.clientX,y:point.clientY,index:active,top:scrollY}:null;
},{passive:true});
// At page boundaries let the single-stop gesture own the swipe, without native momentum.
if(editorial)window.addEventListener('touchmove',e=>{
 if(!gesture||e.touches.length!==1||!e.cancelable)return;
 const {index:i,top,x,y}=gesture,point=e.touches[0],dy=y-point.clientY;
 if(Math.abs(dy)<=Math.abs(x-point.clientX))return;
 const edge=offsets[i]+(dy>0?pages[i].offsetHeight-innerHeight:0);
 if(Math.abs(top-edge)<=6)e.preventDefault();
},{passive:false});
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
 const thumb=root.querySelector(editorial?'.mat':'.screen img,.preview img'), image=modal.querySelector('img');
 flight?.cancel();
 if(!thumb||reduced.matches||!image.animate){if(close)modal.close();return}
 const a=thumb.getBoundingClientRect(),b=image.getBoundingClientRect();
 if(!b.width){if(close)modal.close();return}
 const x=a.x+a.width/2-b.x-b.width/2,y=a.y+a.height/2-b.y-b.height/2;
 flight=image.animate([{transform:'translate('+x+'px,'+y+'px) scale('+a.width/b.width+')',borderRadius:'38px'},
  {transform:'none',borderRadius:'0'}],{duration:close?320:460,easing,direction:close?'reverse':'normal'});
 if(close)flight.onfinish=()=>modal.close();
}
function updateLimit(show){
 const i=stops.findIndex(([c,t])=>c===3&&t===3);
 if(limited!==show){
  limited=show;
  const body=views[i].body;
  body.innerHTML=body.firstElementChild.outerHTML+guidedPage(copy[lang],3,3);
  body.querySelector('h1').setAttribute('role','status');
 }
 return i;
}
document.addEventListener('change',e=>{
 if(e.target.matches('.example-box input'))selected=e.target.checked;
});
function go(key){
 if(config.examples&&['expand','confirm','edit'].includes(key)){
  if(key==='expand')expanded=!expanded;
  else confirmed=key==='confirm';
  root.querySelector('.sample').outerHTML=examplePage(copy[lang],chapter);
  root.querySelector('.example-box input,.example-box button').focus({preventScroll:true});
  measure();return;
 }
 if(compare){
  if(/^(archive|ref[0-3]|find[0-3])$/.test(key)){
   panelTransition(()=>showPanel(key),true);
   return;
  }
  if(/^path[01][1-6]$/.test(key)){
   if(panel)dismiss();
   const target=stops.findIndex(([c,t])=>c===4&&t===Number(key[5]));
   if(branch!==Number(key[4])){
    branch=Number(key[4]);
    for(const [i,[c,t]] of stops.entries()){
     if(c!==4)continue;
     const v=views[i];
     v.stage.innerHTML=render(c,t,'');
     v.body=v.stage.querySelector('.story');
     v.progress=v.stage.querySelector('.progress div');
    }
    measure();
    jump(target,true);
    root.querySelector('.switch [aria-current]').focus({preventScroll:true});
    if(!reduced.matches)root.querySelector('.comparison').animate([{opacity:.2,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:320,easing});
   }else jump(target);
   return;
  }
  if(/^t[1-6]$/.test(key)){jump(active-tab+Number(key[1]));return}
 }
 if(/^image[0-4]$/.test(key)){
  if(panel.startsWith('image')){
   showPanel(key);
   root.querySelector('.choices [aria-current]').focus({preventScroll:true});
   if(!reduced.matches)root.querySelector('.preview').animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:250,easing});
  }else panelTransition(()=>showPanel(key),true);
  return;
 }
 if(key==='limit'||/^s[0-5]$/.test(key)){
  if(key==='limit'){
   const i=updateLimit(true);
   measure();
   jump(i);
   if(i===active)views[i].body.querySelector('.short').focus({preventScroll:true});
  }else jump(stops.findIndex(([c,t])=>c===3&&t===Number(key[1])));
  return;
 }

 if(key==='demo'){play(copy[lang].labels[7]);return}
 if(key==='zoom'){
  const src=root.querySelector('.screen img,.preview img');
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
modal.onclick=e=>{
 e.preventDefault();
 if((editorial||compare||walkthrough||config.examples)&&e.target.tagName==='IMG'){modal.classList.toggle('magnified');return}
 modal.classList.remove('magnified');zoom(true)
};
modal.oncancel=e=>{e.preventDefault();modal.classList.remove('magnified');zoom(true)};
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(compare&&panel&&/^(ref|find)/.test(panel)&&['ArrowRight','ArrowLeft'].includes(e.key)){
  const n=Number(panel.at(-1))+(e.key==='ArrowRight'?1:-1);
  if(n>=0&&n<4)go(panel.slice(0,-1)+n);
 }else if(e.key==='Escape'&&panel)go('back');
 else if(!panel&&['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();jump(active+(e.key==='ArrowRight'?1:-1));
 }
});
build();
if(!reduced.matches)root.querySelectorAll('.cover h1,.about>div,.about p').forEach((el,i)=>el.animate(
 [{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],
 {duration:500,delay:50+i*85,easing:'ease-out',fill:'backwards'}));

};
