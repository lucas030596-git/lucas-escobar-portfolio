'use strict';
const DATA=window.PORTFOLIO;

// Public project presentation. Internal case IDs, encryption and analytics stay stable.
const genericProjects = window.PORTFOLIO_CONFIG?.projectPresentation !== 'branded';
const publicProjects = {
 'accessibility-and-privacy': { slug:'accessibility-and-privacy', title:'Mobile checkout compliance', category:'Accessibility and privacy', number:'05' },
 'goodrec': { slug:'mobile-onboarding', title:'Mobile onboarding', category:'Consumer mobile app', kind:'onboarding', number:'01' },
 'qos': { slug:'network-monitoring', title:'Network monitoring', category:'Internal operations platform', kind:'monitoring', number:'02' },
 'b2b-plans': { slug:'plan-selection', title:'Plan selection', category:'B2B subscription platform', kind:'plans', number:'03' },
 'bulk-assignment': { slug:'bulk-workflows', title:'Bulk workflows', category:'B2B administration platform', kind:'bulk', number:'04' }
};
const openCases=DATA.openCases??Object.create(null);
const extraProjects=Object.fromEntries(Object.entries(DATA.publicCases??{}).filter(([id])=>(Object.hasOwn(DATA.encrypted.cases,id)||Object.hasOwn(openCases,id))&&!Object.hasOwn(publicProjects,id)).map(([id,p],i)=>[id,{...p,number:String(Object.keys(publicProjects).length+i+1).padStart(2,'0')}]));
Object.assign(publicProjects,extraProjects);
const projectIDsBySlug = Object.fromEntries(Object.entries(publicProjects).map(([id,project])=>[project.slug,id]));
function publicProjectHref(id){return '#/'+(genericProjects?publicProjects[id].slug:id);}
function normalizeProjectLinks(){
 for(const anchor of root.querySelectorAll('a[href^="#/"]')){
  const id=anchor.getAttribute('href').slice(2);
  if(genericProjects&&Object.hasOwn(publicProjects,id))anchor.setAttribute('href',publicProjectHref(id));
 }
}
function genericCover(kind,featured=false){
 const motifs={
  onboarding:'<div class="abstract-phones"><div class="abstract-phone"><i></i><b></b><span></span><span></span><em></em></div><div class="abstract-phone"><i></i><b></b><span></span><span></span><span></span><em></em></div><div class="abstract-phone"><i></i><b></b><span></span><span></span><em></em></div></div>',
  monitoring:'<div class="abstract-dashboard"><div class="abstract-sidebar"></div><div class="abstract-dashboard-main"><div class="abstract-stat-row"><i></i><i></i><i></i></div><div class="abstract-chart"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div><div class="abstract-table"><i></i><i></i><i></i></div></div></div>',
  plans:'<div class="abstract-plans"><div><i></i><b></b><span></span><span></span><em></em></div><div><i></i><b></b><span></span><span></span><em></em></div><div><i></i><b></b><span></span><span></span><em></em></div></div>',
  accessibility:'<div class="abstract-accessibility"><div><i></i><span></span><span></span><b></b></div><div><i></i><span></span><b></b></div></div>',
  bulk:'<div class="abstract-workflow"><div class="abstract-people"><i></i><i></i><i></i><i></i><i></i><i></i></div><b class="abstract-connector"></b><div class="abstract-summary"><i></i><span></span><span></span><em></em></div></div>'
 };
 return `<div class="${featured?'generic-featured-art':'project-image generic-cover'} generic-${kind}" aria-hidden="true"><div class="generic-cover-grid"></div>${motifs[kind]}</div>`;
}
function extraProjectText(p,k){return esc(p.translations?.[language]?.[k]??p[k]);}
function extraProjectCards(exclude=[]){return Object.entries(extraProjects).filter(([id])=>!exclude.includes(id)).map(([id,p])=>`<a class="project" href="${publicProjectHref(id)}" aria-label="${esc(t('Explore case study'))}: ${extraProjectText(p,'title')}" aria-describedby="project-access-${id}">${genericCover(p.kind)}<div class="project-info"><div><h3>${extraProjectText(p,'title')}</h3><p>${extraProjectText(p,'category')}</p></div><span class="arrow" aria-hidden="true">↗</span></div><span class="locked" id="project-access-${id}">${t(Object.hasOwn(openCases,id)?'Case study':'Password required · Case study')} ${p.number}</span></a>`).join('');}
function accessibilityProjectCard(){
 return `<a class="project" href="#/accessibility-and-privacy">${genericCover('accessibility')}<div class="project-info"><div><h3>${t('Mobile checkout compliance')}</h3><p>${t('Accessibility and privacy')}</p></div><span class="arrow" aria-hidden="true">↗</span></div><span class="locked">${t('Password required · Case study')} ${publicProjects['accessibility-and-privacy'].number}</span></a>`;
}
function publicProjectNote(){return genericProjects?'<p class="public-project-note">'+t("Project names and previews have been anonymized for confidentiality.")+'</p>':'';}
function genericProjectCards(){
 const project=publicProjects.goodrec;
 return `<a class="project featured generic-featured" href="${publicProjectHref('goodrec')}" aria-label="${t('Explore case study')}: ${t(project.title)}" aria-describedby="project-access-goodrec"><div class="featured-copy"><div><span class="tag">${t('Featured case study · Mobile product')}</span><h2>${t('A clearer start.<br>A connected journey.')}</h2><p>${t('Designing sign-up, initial preferences, and the paths that help people return.')}</p></div><div class="project-bottom"><div>${t(project.title)}<br><span class="locked" id="project-access-goodrec">${t('Password required · Case study')} 01</span></div><span class="arrow" aria-hidden="true">↗</span></div></div>${genericCover('onboarding',true)}</a><div class="projects-grid">${['qos','b2b-plans','bulk-assignment'].map(id=>{const project=publicProjects[id];return `<a class="project" href="${publicProjectHref(id)}" aria-label="${t('Explore case study')}: ${t(project.title)}" aria-describedby="project-access-${id}">${genericCover(project.kind)}<div class="project-info"><div><h3>${t(project.title)}</h3><p>${t(project.category)}</p></div><span class="arrow" aria-hidden="true">↗</span></div><span class="locked" id="project-access-${id}">${t('Password required · Case study')} ${project.number}</span></a>`;}).join('')}${accessibilityProjectCard()}${extraProjectCards()}</div>`;
}
// Public teasers use only anonymous topics and the existing work illustrations.
const previewCopy = {
 es: {
  labels:['El caso completo','Por confidencialidad, guardo las pantallas y el proceso detrás de una clave.','¿No tienes clave?','Siguiente proyecto','Cómo lo pienso','Vista previa'],
  questions:[
   ['¿Qué hace falta para empezar?', 'Cuando abro una app por primera vez, quiero probarla. Cada pregunta del registro me tiene que dar una buena razón para quedarme.', 'Tomo cada dato y me pregunto qué podría hacer la persona si lo dejara para después.'],
   ['¿Por dónde empiezo a investigar?', 'Cuando varias señales cambian a la vez, la más llamativa puede llevarse toda la atención.', 'Me interesa que se pueda pasar de una señal al contexto. Qué cambió, desde cuándo y a quién afecta.'],
   ['¿Qué cambia si elijo este plan?', 'Dos opciones pueden parecer casi iguales hasta que pienso en cómo voy a usarlas.', 'Antes de ordenar una lista de beneficios, busco qué diferencia haría que alguien cambiara de elección.'],
   ['¿A quién le afecta este cambio?', 'Seleccionar una fila es fácil. Con varias páginas de resultados, cuesta saber qué quedó seleccionado.', 'Antes de pedir una confirmación, quiero que la persona pueda revisar el grupo y sacar a alguien sin empezar de nuevo.'],
   ['¿Puedo pagar sin pedir ayuda?', 'Un campo que solo se pone rojo cuando algo falla deja a algunas personas sin pistas para continuar.', 'Me gusta recorrer el pago con el teclado. ¿Puedo encontrar el error, entenderlo y corregirlo sin perder lo que ya escribí?'],
   ['¿Qué vale la pena preguntar después de jugar?', 'Al terminar un partido, cada persona se lleva una historia distinta. Una puntuación puede dejar fuera justo lo que importa.', 'Empiezo por la decisión que se podría tomar con la respuesta. Si no la tengo clara, vuelvo a pensar la pregunta.']
  ]},
 en: {
  labels:['The full case study','I keep the screens and design process behind a password to respect confidentiality.','Need a password?','Next project','How I think about it','Preview'],
  questions:[
   ['What do I need to get started?', 'When I open an app for the first time, I want to try it out. Every question at sign-up has to give me a reason to stick around.', 'I look at each field and ask what someone could do if they filled it in later.'],
   ['Where do I start looking?', 'When several signals change at once, the one that stands out can grab all the attention.', 'I want people to be able to follow a signal back to its context. What changed, when did it start and who’s affected?'],
   ['What changes if I pick this plan?', 'Two options can look almost identical until I think about how I’ll use them.', 'Before sorting through a list of benefits, I look for the difference that might make someone change their mind.'],
   ['Who will this change affect?', 'Selecting one row is easy. Across several pages of results, it’s harder to tell who’s still selected.', 'Before asking for confirmation, I want people to be able to review the group and remove someone without starting over.'],
   ['Can I pay without asking for help?', 'If the only sign of an error is a field turning red, some people are left guessing what to do next.', 'I like to go through checkout with a keyboard. Can I find the error, understand it and fix it without losing what I typed?'],
   ['What’s worth asking after a game?', 'Everyone walks away from a game with a different story. A rating can leave out the part that matters most.', 'I start with the decision the answer could inform. If I can’t name it, I rethink the question.']
  ]},
 pt: {
  labels:['O estudo de caso completo','Por confidencialidade, as telas e o processo de design ficam protegidos por senha.','Ainda não tem senha?','Próximo projeto','Como eu penso','Prévia'],
  questions:[
   ['O que preciso para começar?', 'Quando abro um app pela primeira vez, quero experimentar. Cada pergunta no cadastro precisa me dar um bom motivo para continuar.', 'Olho para cada campo e me pergunto o que a pessoa poderia fazer se deixasse para preenchê-lo depois.'],
   ['Por onde começo a investigar?', 'Quando vários sinais mudam ao mesmo tempo, o que mais chama a atenção pode acabar ofuscando os outros.', 'Quero que a pessoa consiga partir de um sinal e entender o contexto. O que mudou, desde quando e quem foi afetado?'],
   ['O que muda se eu escolher este plano?', 'Duas opções podem parecer quase iguais até eu pensar em como vou usá-las.', 'Antes de organizar uma lista de benefícios, procuro a diferença que faria alguém mudar de ideia.'],
   ['Quem vai ser afetado pela mudança?', 'Selecionar uma linha é fácil. Com várias páginas de resultados, fica difícil saber quem continua na seleção.', 'Antes de pedir uma confirmação, quero que a pessoa possa conferir o grupo e tirar alguém sem começar tudo de novo.'],
   ['Consigo pagar sem pedir ajuda?', 'Se o único sinal de erro é um campo que fica vermelho, algumas pessoas ficam sem saber como continuar.', 'Gosto de percorrer o pagamento pelo teclado. Consigo encontrar o erro, entender o que houve e corrigir sem perder o que digitei?'],
   ['O que vale a pena perguntar depois do jogo?', 'Cada pessoa sai de uma partida com uma história diferente. Uma nota pode deixar de fora justamente o que mais importa.', 'Começo pela decisão que a resposta poderia orientar. Se ela ainda não está clara, repenso a pergunta.']
  ]}
};
function editorialFooter(){
 return `<footer class="editorial-end"><a href="#/">↑ Lucas Escobar</a><a href="#/privacy">${t('Cookie notice')}</a><button data-cookie="open">${t('Cookie choices')}</button></footer>`;
}
function publicPreview(slug){
 const project=publicProjects[slug], i=Number(project.number)-1;
 const [full,why,need,more,thinking]=previewCopy[language].labels;
 const [question,intro,lens]=previewCopy[language].questions[i];
 const labels=workLabels[language];
 const order=['goodrec','qos','b2b-plans','bulk-assignment','accessibility-and-privacy','post-game-feedback'];
 const next=order[(i+1)%order.length];
 const request='mailto:hello@lucasescobar.me?subject='+encodeURIComponent(t('Portfolio case study access')+' — '+labels[i+1]);
 return `<div class="editorial preview" data-case="${project.slug}">
  <div class="preview-line"><a href="#/projects">← ${labels[0]}</a><span>${project.number} / 06</span></div>
  <div class="preview-grid">
   <div class="preview-copy"><p class="preview-topic">${labels[i+1]}</p><h1>${question}</h1>
    <p>${intro}</p><h2>${thinking}</h2><p>${lens}</p></div>
   <work-sketch class="preview-art" data-lang="${language}"><img src="assets/work/${project.slug}.svg" alt=""></work-sketch>
  </div>
  <div class="preview-access">
   <div><h2>${full}</h2><p>${why}</p></div>
   <details class="case-key"><summary>${{es:'Tengo la clave',en:'I have the password',pt:'Tenho a senha'}[language]}<span aria-hidden="true">+</span></summary>
    <form id="access-form" data-slug="${slug}">
     <label for="case-password">${t('Case study password')}</label>
     <div><input id="case-password" type="password" name="password" autocomplete="current-password" required aria-describedby="case-error" placeholder="${t('Enter your password')}"><button type="submit">${t('Unlock case study')} ↗</button></div>
     <p id="case-error" role="alert"></p>
    </form>
   </details>
   <p class="preview-request">${need} <a href="${request}">${labels[10]} ↗</a></p>
  </div>
  <a class="preview-next" href="${publicProjectHref(next)}"><span>${more}</span><strong>${labels[Number(publicProjects[next].number)]} ↗</strong></a>
  ${editorialFooter()}
 </div>`;
}

function genericProjectGate(slug){
 if(Number(publicProjects[slug].number)<=6)return publicPreview(slug);
 const project=publicProjects[slug];
 return `<div class="wrap"><a class="back" href="#/projects">← ${t('All projects')}</a><section class="gate animate"><span class="tag">${Object.hasOwn(extraProjects,slug)?extraProjectText(project,'category'):t(project.category)} / ${t('Password required')}</span><h1>${Object.hasOwn(extraProjects,slug)?extraProjectText(project,'title'):t(project.title)}</h1><p>${t('This case study is available with a password. Have one? You can explore the full story below.')}</p><form id="access-form" data-slug="${slug}"><label class="field"><span>${t('Case study password')}</span><input type="password" name="password" autocomplete="current-password" required placeholder="${t('Enter your password')}"></label><button type="submit" class="button">${t('Unlock case study')} <span aria-hidden="true">↗</span></button><p class="form-status error" role="alert"></p></form><div class="page-action">${link(t('Request access'),'mailto:hello@lucasescobar.me?subject='+encodeURIComponent(t('Portfolio case study access')))}</div></section></div>${footer()}`;
}

const languages={en:'en',es:'es',pt:'pt-BR'};
function getLanguage(){
 const requested=new URLSearchParams(location.search).get('lang');
 return Object.hasOwn(languages,requested)?requested:'en';
}
let language=getLanguage();
const t=text=>window.PORTFOLIO_TRANSLATIONS?.[text]?.[['es','pt'].indexOf(language)]??text;
const languageLinks=document.querySelector('#language');
function languageURL(code){
 const url=new URL(location.href);
 if(code==='en')url.searchParams.delete('lang');
 else url.searchParams.set('lang',code);
 return url;
}
function updateLanguageLinks(){
 for(const link of languageLinks.querySelectorAll('[data-language]')){
  link.href=languageURL(link.dataset.language).href;
  if(link.dataset.language===language)link.setAttribute('aria-current','true');
  else link.removeAttribute('aria-current');
 }
}
function updateLanguage(){
 document.documentElement.lang=languages[language];
 languageLinks.setAttribute('aria-label',t('Language'));
 document.querySelector('.skip').textContent=t('Skip to content');
 document.querySelector('.brand').setAttribute('aria-label',t('Lucas Escobar home'));
 document.querySelector('.nav nav').setAttribute('aria-label',t('Main navigation'));
 document.querySelectorAll('[data-nav-label]').forEach(label=>{
  label.textContent=t(label.dataset.navLabel);
 });
}
const root=document.querySelector('main');
// The router restores a scene, not the previous document's pixel offset.
if ('scrollRestoration' in history) history.scrollRestoration='manual';
const lightbox=document.querySelector('#lightbox');
const unlocked=Object.create(null);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mediaAttribute(name){
 if(name==='lucas.webp')return 'src="assets/lucas.webp"';
 if(/^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(name))return 'src="'+name+'"';
 return 'data-private="'+esc(name)+'"';
}
const LINKEDIN='https://www.linkedin.com/in/lucasescobar-uxuidesigner/';
const CV='https://www.dropbox.com/scl/fi/fpqngu2htqx3f43pbw84t/CV-Lucas-Escobar-Product-Designer.pdf?rlkey=pfjb8fpx0lw7br0qf4uusk5in&st=hapngzck&dl=1';
let route='home';
function image(name,alt,cls='',lazy=true,width,height){return `<img ${mediaAttribute(name)} alt="${esc(alt)}" class="${cls}" ${width&&height?`width="${Number(width)}" height="${Number(height)}"`:''} ${lazy?'loading="lazy"':''} decoding="async">`;}
const link=(label,href)=>`<a class="text-link" href="${href}">${label}<span aria-hidden="true">↗</span></a>`;
function footer(){return `<div class="wrap"><section class="cta" aria-label="${t("Contact Lucas")}"><div class="cta-top"><h2>${t("Good work starts<br>with a conversation.")}</h2><a class="big-arrow" href="#/contact" aria-label="${t("Start a conversation with Lucas")}">↗</a></div><div class="cta-bottom"><p>${t("Working on a product challenge?<br>I’d like to hear what you’re thinking.")}</p><a class="email" href="mailto:hello@lucasescobar.me">hello@lucasescobar.me</a></div></section><footer class="footer"><span>© ${new Date().getFullYear()} Lucas Escobar · ${t("Built with intention.")}</span><div class="footer-links"><button type="button" class="cookie-footer-link" data-cookie="open">${t("Cookie choices")}</button><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a><a href="${CV}" target="_blank" rel="noopener">${t("Résumé")} ↗</a><a href="#/about">${t("Colombia · Working remotely")}</a></div></footer></div>`;}
function projectCover(kind){
 const top=label=>`<div class="cover-top"><span class="cover-brand">holafly</span><span>${label}</span></div>`;
 const foot=label=>`<div class="cover-foot"><span>${t("HOLΑFLY / PRODUCT DESIGN")}</span><span>${label}</span></div>`;
 if(kind==='qos')return `<div class="project-image case-cover cover-qos">${top(t("QoS Monitoring"))}<div class="cover-title">${t("From signal<br><em>to clarity.</em>")}</div><span class="cover-caption">${t("A clearer view of network incidents.")}</span><div class="cover-screen qos-screen">${image('qos-overview.png',t("QoS Monitoring interface with incident overview and investigation table"))}</div>${foot(t("DETECT → INVESTIGATE"))}</div>`;
 if(kind==='plans')return `<div class="project-image case-cover cover-plans">${top(t("Plans Redesign"))}<div class="cover-title">${t("The right<br>plan,<br><em>made clear.</em>")}</div><span class="cover-caption">${t("Compare.<br>Choose.<br>Keep moving.")}</span><div class="cover-screen plans-screen">${image('plans-cover.png',t("Holafly mobile screens for comparing plans and completing a purchase"))}</div>${foot(t("COMPARE → CHOOSE"))}</div>`;
 return `<div class="project-image case-cover cover-bulk">${top(t("Bulk Assignment"))}<div class="cover-title">${t("One plan.<br><em>Many people.</em>")}</div><span class="cover-caption">${t("A guided flow, from selection to assignment.")}</span><div class="bulk-path" aria-hidden="true"><span>${t("01 / Select")}</span><span>${t("02 / Review")}</span><span>${t("03 / Assign")}</span></div><div class="cover-screen bulk-screen">${image('bulk-1.webp',t("Holafly user management interface for assigning plans in bulk"))}</div><div class="cover-screen bulk-detail">${image('bulk-cover.png',t("Detail of selected users in the bulk assignment flow"))}</div>${foot(t("SELECT → ASSIGN"))}</div>`;
}
function projects(){if(genericProjects)return genericProjectCards();return `<a class="project featured" href="#/goodrec" aria-label="${t("Read GoodRec onboarding case study")}" aria-describedby="project-access-goodrec"><div class="featured-copy"><div><span class="tag">${t("Featured case study · Mobile product")}</span><h2>${t("A better start.<br>A clearer way<br>to play.")}</h2><p>${t("Designing the paths between signing up, finding games, and coming back to GoodRec.")}</p></div><div class="project-bottom"><div>${t("GoodRec — Onboarding")}<br><span class="locked" id="project-access-goodrec">${t("Password required · Case study")} 01</span></div><span class="arrow" aria-hidden="true">↗</span></div></div><div class="featured-art"><span class="art-label">${t("GoodRec / From sign-up to setup")}</span>${image(DATA.images.location,t("GoodRec location selection"))}${image(DATA.images.welcome,t("GoodRec welcome screen"))}${image(DATA.images.sport,t("GoodRec sport preferences"))}<span class="art-foot">${t("01 — 05 / Selected work")}</span></div></a><div class="projects-grid"><a class="project qos-project" href="#/qos" aria-label="${t("Read Holafly QoS Monitoring case study")}" aria-describedby="project-access-qos">${projectCover('qos')}<div class="project-info"><div><h3>${t("Holafly QoS Monitoring")}</h3><p>${t("Holafly · Incident detection and investigation")}</p></div><span class="arrow" aria-hidden="true">↗</span></div><span class="locked" id="project-access-qos">${t("Password required · Case study")} ${publicProjects.qos.number}</span></a><a class="project" href="#/b2b-plans">${projectCover('plans')}<div class="project-info"><div><h3>${t("HBC Plans Redesign")}</h3><p>${t("Holafly · B2B product experience")}</p></div><span class="arrow" aria-hidden="true">↗</span></div><span class="locked">${t("Password required · Case study")} ${publicProjects['b2b-plans'].number}</span></a><a class="project" href="#/bulk-assignment">${projectCover('bulk')}<div class="project-info"><div><h3>${t("HBC Bulk Assignment")}</h3><p>${t("Holafly · B2B workflows")}</p></div><span class="arrow" aria-hidden="true">↗</span></div><span class="locked">${t("Password required · Case study")} ${publicProjects['bulk-assignment'].number}</span></a>${accessibilityProjectCard()}${extraProjectCards()}</div>`;}
// The two editorial spreads share the public catalogue and protected routes.
const workLabels = {
 en: ['Work', 'Mobile onboarding', 'Network monitoring', 'Plan selection', 'Bulk workflows', 'Accessible checkout', 'Post-game feedback', 'More work', 'How I think', 'Public previews', 'Request access'],
 es: ['Proyectos', 'Registro móvil', 'Monitoreo de red', 'Selección de planes', 'Operaciones masivas', 'Pago accesible', 'Después del partido', 'Ver más', 'Cómo pienso', 'Vistas públicas', 'Solicitar acceso'],
 pt: ['Projetos', 'Cadastro no app', 'Monitoramento de rede', 'Escolha de planos', 'Ações em lote', 'Pagamento acessível', 'Depois do jogo', 'Ver mais', 'Como penso', 'Prévias públicas', 'Solicitar acesso']
};

function workIndex(standalone = false) {
 const labels = workLabels[language];
 const ids = ['goodrec','qos','b2b-plans','bulk-assignment','accessibility-and-privacy','post-game-feedback'];
 const card = id => {
  const project = publicProjects[id];
  const title = labels[Number(project.number)];
  const featured = id === 'goodrec' || id === 'post-game-feedback';
  return `<a class="folio-card${featured?' folio-large':''}" href="${publicProjectHref(id)}"
    aria-describedby="project-access-${id}" data-case="${project.slug}">
    <span>${title}</span><span aria-hidden="true">↗</span>
    <img src="assets/work/${project.slug}.svg" alt="" loading="lazy" width="${featured?570:254}" height="${featured?358:169}">
    <span class="folio-access" id="project-access-${id}">${previewCopy[language].labels[5]} ${project.number}</span>
  </a>`;
 };
 const spread = second => {
  const key = second ? 'more-work' : 'selected-work';
  const heading = standalone && !second ? 'h1' : 'h2';
  const list = second ? [ids[5],ids[3],ids[4]] : ids.slice(0,3);
  const next = second ? 'approach' : 'more-work';
  return `<section class="folio-spread" id="${key}" aria-labelledby="${key}-title" tabindex="-1">
    <header class="folio-heading">
      <${heading} id="${key}-title">${labels[0]}</${heading}>
      <span>${second?'04 — 06':'01 — 03'}</span>
    </header>
    <div class="folio-grid">${list.map(card).join('')}</div>
    <div class="folio-actions">
      <span>${labels[9]}</span>
      <a href="mailto:hello@lucasescobar.me?subject=${encodeURIComponent(t('Portfolio case study access'))}">${labels[10]} ↗</a>
      ${second && standalone ? '' : `<button data-section="${next}">${labels[second?8:7]} ↓</button>`}
    </div>
  </section>`;
 };
 return `<div class="folio${standalone?' folio-page':''}">${spread(false)}${spread(true)}
   ${publicProjectNote()}${Object.keys(publicProjects).length>ids.length ? '<div class="projects-grid">'+extraProjectCards(['post-game-feedback'])+'</div>' : ''}
 </div>`;
}
const thinkingCopy = {
  "en": {
    "title": "HOW I THINK",
    "back": "↑ Work",
    "next": "Next ↓",
    "experience": "Experience",
    "cv": "Download CV",
    "previous": "Previous question",
    "questions": [
      {
        "wide": [
          "What are we",
          "assuming?"
        ],
        "narrow": [
          "What",
          "are we",
          "assuming?"
        ],
        "body": "Before I sketch, I like to separate what we know from what we think we know. That’s usually where I find the question worth asking."
      },
      {
        "wide": [
          "What would",
          "change my mind?"
        ],
        "narrow": [
          "What would",
          "change",
          "my mind?"
        ],
        "body": "I share rough sketches with the team. I want to know what I’ve missed while it’s still easy to change direction."
      }
    ]
  },
  "es": {
    "title": "CÓMO PIENSO",
    "back": "↑ Proyectos",
    "next": "Siguiente ↓",
    "experience": "Experiencia",
    "cv": "Descargar CV",
    "previous": "Pregunta anterior",
    "questions": [
      {
        "wide": [
          "¿Qué damos",
          "por hecho?"
        ],
        "narrow": [
          "¿Qué",
          "damos",
          "por hecho?"
        ],
        "body": "Antes de dibujar, me gusta distinguir lo que sabemos de lo que creemos saber. Ahí suele aparecer la pregunta que vale la pena hacer."
      },
      {
        "wide": [
          "¿Qué me haría",
          "cambiar de idea?"
        ],
        "narrow": [
          "¿Qué me haría",
          "cambiar",
          "de idea?"
        ],
        "body": "Comparto mis ideas a medio hacer. Me interesa saber qué ve el equipo que a mí se me escapa, cuando todavía es fácil cambiar de rumbo."
      }
    ]
  },
  "pt": {
    "title": "COMO PENSO",
    "back": "↑ Projetos",
    "next": "Próxima ↓",
    "experience": "Experiência",
    "cv": "Baixar CV",
    "previous": "Pergunta anterior",
    "questions": [
      {
        "wide": [
          "O que estamos",
          "presumindo?"
        ],
        "narrow": [
          "O que",
          "estamos",
          "presumindo?"
        ],
        "body": "Antes de desenhar, gosto de separar o que sabemos do que achamos que sabemos. É aí que costuma surgir a pergunta que vale a pena fazer."
      },
      {
        "wide": [
          "O que me faria",
          "mudar de ideia?"
        ],
        "narrow": [
          "O que me",
          "faria mudar",
          "de ideia?"
        ],
        "body": "Gosto de compartilhar ideias ainda em rascunho. Assim descubro o que a equipe percebeu e eu deixei passar, enquanto ainda é fácil mudar de rumo."
      }
    ]
  }
};

// The single-screen index uses the short editorial copy, separate from the full About page.
const experienceIndex = [
  {
    "company": "GoodRec",
    "en": {
      "period": "Oct 2026 — Present",
      "role": "Freelance Product Designer",
      "body": "I mapped sign-up and the paths back for people who left halfway through or found no games nearby.",
      "skills": "User flows / Recovery states"
    },
    "es": {
      "period": "Oct 2026 — Actualidad",
      "role": "Diseñador de producto freelance",
      "body": "Diseñé el registro y las rutas para quienes vuelven a mitad del proceso o no encuentran partidos cerca.",
      "skills": "Flujos de usuario / Recuperación"
    },
    "pt": {
      "period": "Out 2026 — Hoje",
      "role": "Designer de produto freelancer",
      "body": "Desenhei o cadastro e os caminhos para quem volta no meio do processo ou não encontra jogos por perto.",
      "skills": "Fluxos de usuário / Recuperação"
    }
  },
  {
    "company": "Holafly",
    "en": {
      "period": "Jan 2024 — Present",
      "role": "Product Designer",
      "body": "I led the redesign of Holafly Hub 2.0, including how teams assign plans in bulk and manage permissions.",
      "skills": "B2B platforms / Operations"
    },
    "es": {
      "period": "Ene 2024 — Actualidad",
      "role": "Diseñador de producto",
      "body": "Lideré el rediseño de Holafly Hub 2.0, desde la asignación masiva de planes hasta la gestión de permisos.",
      "skills": "Plataformas B2B / Operaciones"
    },
    "pt": {
      "period": "Jan 2024 — Hoje",
      "role": "Designer de produto",
      "body": "Liderei o redesign do Holafly Hub 2.0, da atribuição de planos em lote até a gestão de permissões.",
      "skills": "Plataformas B2B / Operações"
    }
  },
  {
    "company": "VML",
    "en": {
      "period": "Jan — Feb 2024",
      "role": "Product Designer",
      "body": "I turned workshops with Mastercard and its partners into flows and prototypes for an internal dashboard.",
      "skills": "Workshops / Prototyping"
    },
    "es": {
      "period": "Ene — Feb 2024",
      "role": "Diseñador de producto",
      "body": "Convertí los requisitos de Mastercard y sus socios en flujos y prototipos para un panel interno.",
      "skills": "Talleres / Prototipado"
    },
    "pt": {
      "period": "Jan — Fev 2024",
      "role": "Designer de produto",
      "body": "Transformei os requisitos da Mastercard e de seus parceiros em fluxos e protótipos para um painel interno.",
      "skills": "Oficinas / Prototipagem"
    }
  },
  {
    "company": "Dynamic Devs",
    "en": {
      "period": "Aug — Nov 2023",
      "role": "Product Designer",
      "body": "I designed a chatbot, maintained the Gepeto design system and reviewed the interface with developers.",
      "skills": "Design systems / Design QA"
    },
    "es": {
      "period": "Ago — Nov 2023",
      "role": "Diseñador de producto",
      "body": "Diseñé un chatbot, mantuve el sistema de diseño Gepeto y revisé la implementación con desarrollo.",
      "skills": "Sistemas de diseño / Control de calidad"
    },
    "pt": {
      "period": "Ago — Nov 2023",
      "role": "Designer de produto",
      "body": "Desenhei um chatbot, mantive o sistema de design Gepeto e revisei a implementação com a equipe técnica.",
      "skills": "Sistemas de design / Qualidade"
    }
  },
  {
    "company": "Wunderman Thompson Studios",
    "en": {
      "period": "Aug 2022 — Jul 2023",
      "role": "Product Designer",
      "body": "I worked with strategy, content and engineering teams to design responsive sites and campaigns for global brands.",
      "skills": "Visual design / Responsive web"
    },
    "es": {
      "period": "Ago 2022 — Jul 2023",
      "role": "Diseñador de producto",
      "body": "Diseñé sitios y campañas para marcas globales en colaboración con los equipos de estrategia, contenido y desarrollo.",
      "skills": "Diseño visual / Web adaptable"
    },
    "pt": {
      "period": "Ago 2022 — Jul 2023",
      "role": "Designer de produto",
      "body": "Criei sites e campanhas para marcas globais com as equipes de estratégia, conteúdo e desenvolvimento.",
      "skills": "Design visual / Web responsiva"
    }
  },
  {
    "company": "GoDigg",
    "en": {
      "period": "Aug 2021 — Jul 2022",
      "role": "Product Designer",
      "body": "I redesigned the GoDigg and Ethnovate sites and developed a lead generation strategy for a mining app.",
      "skills": "Brand design / Lead generation"
    },
    "es": {
      "period": "Ago 2021 — Jul 2022",
      "role": "Diseñador de producto",
      "body": "Rediseñé los sitios de GoDigg y Ethnovate y definí cómo captar clientes para una aplicación del sector minero.",
      "skills": "Marca / Captación de clientes"
    },
    "pt": {
      "period": "Ago 2021 — Jul 2022",
      "role": "Designer de produto",
      "body": "Redesenhei os sites da GoDigg e da Ethnovate e defini como atrair clientes para um aplicativo de mineração.",
      "skills": "Marca / Captação de clientes"
    }
  }
];
let expandedCompany = null;

function experienceRows() {
 return experienceIndex.map((entry,i)=>{
  const {company} = entry;
  const {period,role,body,skills} = entry[language];
  const expanded = expandedCompany === company;
  return `<div class="position-row">
    <button type="button" class="position-toggle" id="job-${i}" aria-expanded="${expanded}" aria-controls="job-info-${i}">
      <span class="position-period">${period}</span>
      <strong>${company}</strong>
      <span class="position-role">${role}</span>
      <span class="position-icon" aria-hidden="true"></span>
    </button>
    <div class="position-detail" id="job-info-${i}" role="region" aria-labelledby="job-${i}" aria-hidden="${!expanded}">
      <div><div class="position-copy">
        <strong>${role}</strong>
        <p>${body}</p>
        <span>${skills}</span>
      </div></div>
    </div>
  </div>`;
 }).join('');
}

root.addEventListener('click',event=>{
 const selected = event.target.closest('.position-toggle');
 if (!selected) return;
 const list = selected.closest('.history-list');
 const opening = selected.getAttribute('aria-expanded') !== 'true';
 expandedCompany = opening ? selected.querySelector('strong').textContent : null;
 for (const button of list.querySelectorAll('.position-toggle')) {
  const active = opening && button === selected;
  button.setAttribute('aria-expanded',String(active));
  button.nextElementSibling.setAttribute('aria-hidden',String(!active));
 }
});

// On short landscape displays, reveal the selected item inside the list only.
function revealPosition(list) {
 const active = list.querySelector('[aria-expanded="true"]');
 if (!active || list.scrollHeight <= list.clientHeight) return;
 const row = active.parentElement.getBoundingClientRect();
 const box = list.getBoundingClientRect();
 const shift = row.top < box.top || row.height > box.height
  ? row.top - box.top : Math.max(0,row.bottom - box.bottom);
 if (Math.abs(shift)>1) list.scrollBy({top:shift,behavior:'instant'});
}

function thinkingScenes() {
 const c = thinkingCopy[language];
 const lines = words => words.map(line=>`<span><b>${line}</b></span>`).join(' ');
 const questions = c.questions.map((q,i)=>`
   <section class="thought" id="${i?'rethink':'approach'}" aria-labelledby="question-${i}">
     <div class="thought-meta">
       <span>${c.title}</span>
       ${i ? `<button data-section="approach" aria-label="${c.previous}">↑ 02 / 02</button>` : '<span>01 / 02</span>'}
     </div>
     <h2 id="question-${i}" aria-label="${q.wide.join(' ')}">
       <span class="wide-question" aria-hidden="true">${lines(q.wide)}</span>
       <span class="narrow-question" aria-hidden="true">${lines(q.narrow)}</span>
     </h2>
     <p>${q.body}</p>
     <div class="thought-actions">
       <button data-section="more-work">${c.back}</button>
       <button data-section="${i?'experience':'rethink'}">${i?c.experience+' ↓':c.next}</button>
     </div>
   </section>`).join('');
 return questions+`
   <section id="experience" aria-labelledby="experience-title">
     <h2 id="experience-title">${c.experience}</h2>
     <a class="history-cv" href="${CV}" target="_blank" rel="noopener">${c.cv} ↗</a>
     <div class="history-list">${experienceRows()}</div>
     <button class="history-back" data-section="rethink" aria-label="${c.title}">↑ <span>${workLabels[language][8]}</span></button>
   </section>`;
}

function contactScene() {
 const c = {
  en: ['Let’s talk','What could we explore together?', 'Résumé', 'Privacy & cookies', 'About me', 'Back to top', 'Colombia'],
  es: ['Hablemos','¿Y si exploramos algo juntos?', 'CV', 'Privacidad y cookies', 'Sobre mí', 'Volver arriba', 'Colombia'],
  pt: ['Bora falar','Que tal explorar algo juntos?', 'Currículo', 'Privacidade e cookies', 'Sobre mim', 'Voltar ao topo', 'Colômbia']
 }[language];
 const [title,question,resume,privacy,aboutLabel,top,country] = c;
 return `<section id="connect" aria-labelledby="contact-heading">
   <a class="contact-letter" href="mailto:hello@lucasescobar.me">
     <h2 id="contact-heading">${title}</h2>
     <svg viewBox="0 0 160 160" fill="currentColor" aria-hidden="true"><path d="M10 130L108 32H24V4H156V136H128V52L30 150Z"/></svg>
     <span class="contact-question">${question}</span>
     <span class="contact-email">hello@lucasescobar.me</span>
   </a>
   <footer class="contact-end">
     <div class="contact-info"><strong>Lucas Escobar Rigol</strong>Medellín, ${country}</div>
     <a class="contact-network" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
     <a class="contact-cv" href="${CV}" target="_blank" rel="noopener">${resume} ↗</a>
     <div class="contact-policy">
       <a href="#/privacy">${privacy} ↗</a>
       <button type="button" data-cookie="open">${t('Cookie choices')}</button>
     </div>
     <small>© ${new Date().getFullYear()}<span> Lucas Escobar</span></small>
     <div class="contact-controls">
       <button data-section="bio">↑ ${aboutLabel}</button>
       <button data-section="intro">${top} ↑</button>
     </div>
   </footer>
 </section>`;
}
function home(){return `${Petalo.html(language)}${genericProjects ? workIndex() : `<div class="wrap"><section id="selected-work" class="work" aria-label="${t("Selected work")}"><div class="section-top"><p class="eyebrow">${t("Selected work")} <span aria-hidden="true">↓</span></p>${link(t('Request case study access'),'mailto:hello@lucasescobar.me?subject='+encodeURIComponent(t('Portfolio case study access')))}</div>${publicProjectNote()}${projects()}</section></div>`}${genericProjects ? thinkingScenes() : `<section id="approach" class="approach"><div class="wrap approach-grid"><p class="eyebrow">${t("How I think / How I work")}</p><div><h2>${t("The happy path is<br>only the beginning.")}</h2><div class="principles"><div><span class="index">${t("01 / Ask better questions")}</span><h3>${t("Make the decision explicit.")}</h3><p>${t("What needs to happen now? What can wait? I work with product and engineering to turn those questions into a clear direction.")}</p></div><div><span class="index">${t("02 / Design for continuity")}</span><h3>${t("Keep people moving.")}</h3><p>${t("Interrupted sessions, missing information, and empty states deserve the same care as the ideal experience.")}</p></div></div></div></div></section>`}${genericProjects ? Bio.html(language) : `<div class="wrap"><section class="about-strip"><p>${t("From mobile onboarding to business tools, I connect the larger product journey with the details that make it work.")}</p>${link(t("A little more about me"),'#/about')}</section></div>`}${genericProjects ? contactScene() : footer()}`;}
function listing(){if(genericProjects)return workIndex(true)+footer();return `<div class="wrap"><header class="page-heading animate"><p class="eyebrow">${t("Selected work / 2026")}</p><h1>${t("Different challenges.<br>One thoughtful approach.")}</h1><p>${t("A closer look at the problems, decisions, and details behind my work.")}</p></header><section class="work" aria-label="${t("All projects")}">${publicProjectNote()}${projects()}</section></div>${footer()}`;}
function workHistory(){
 return [
  {company:'GoodRec',role:t("Freelance Product Designer"),period:t("Oct 2026 — Present"),summary:t("Designing a clearer start for a community built around pickup games."),detail:t("My work covers sign-up, initial preferences, interrupted registrations, and existing accounts with missing information. I map the scenarios around the main journey, including cities with no games, city suggestions, and the invitation to become a host after onboarding."),contribution:t("Benchmarking, user flows, a state matrix, interface design, and implementation documentation — developed with product, engineering, and content."),tags:[t("Mobile onboarding"),t("Returning users"),t("Recovery states")]},
  {company:'Holafly',role:t("Product Designer"),period:t("Jan 2024 — Present"),summary:t("Connecting customer experiences with the operational systems behind them."),detail:t("I design B2B platforms, internal tools, and customer-facing experiences across web and mobile. The work means understanding the needs of product, engineering, operations, and regional teams, then translating them into flows people can use."),contribution:t("I led the design of Holafly Hub 2.0, covering customers, eSIM plans, users, and operational workflows. My B2B work includes bulk plan assignment, permissions, fraud management, and payment-status scenarios. I also designed experiences for the Japanese market, working with regional stakeholders to adapt flows and priorities."),tags:[t("B2B platforms"),t("Internal tools"),t("Regional experiences")]},
  {company:'VML',role:t("Product Designer"),period:t("Jan — Feb 2024"),summary:t("Turning partner requirements into a dashboard for Mastercard."),detail:t("At VML, I designed an internal dashboard experience for Mastercard and its partner network. I worked with stakeholders to define requirements and translate business needs into clear product flows."),contribution:t("The work spanned workshops, user flows, wireframes, high-fidelity interfaces, interactive prototypes, and design specifications for development handoff."),tags:[t("Partner dashboard"),t("Stakeholder alignment"),t("End-to-end design")]},
  {company:'Dynamic Devs',role:t("Product Designer"),period:t("Aug — Nov 2023"),summary:t("Expanding from individual interfaces to reusable product patterns."),detail:t("I designed conversational interfaces, dashboards, websites, and marketing experiences for international clients, collaborating with developers and stakeholders throughout delivery."),contribution:t("I designed and supported the implementation of a chatbot experience, established and maintained the Gepeto Design System, and reviewed implementations to keep the final product consistent with the design."),tags:[t("Conversational UI"),t("Design systems"),t("Design QA")]},
  {company:'Wunderman Thompson Studios',role:t("Product Designer"),period:t("Aug 2022 — Jul 2023"),summary:t("Building my interface craft in multidisciplinary agency teams."),detail:t("I designed responsive websites, landing pages, campaign experiences, and high-fidelity interfaces for global brands. Working alongside content, strategy, and development teams taught me to connect visual decisions with a broader brief."),contribution:t("I created wireframes, prototypes, interface concepts, and mockups for client presentations and commercial proposals."),tags:[t("Responsive websites"),t("Campaign experiences"),t("Visual design")]},
  {company:'GoDigg',role:t("Product Designer"),period:t("Aug 2021 — Jul 2022"),summary:t("Shaping digital experiences across very different industries."),detail:t("I designed websites and digital experiences for clients in real estate, cryptomining, and technology. This work combined interface design with brand and visual design across client projects."),contribution:t("I redesigned the GoDigg and Ethnovate websites and designed a lead-generation strategy and digital experience for a mining-sector application, alongside landing pages, wireframes, and high-fidelity prototypes."),tags:[t("Website redesigns"),t("Lead generation"),t("Brand & interface")]}
 ];
}
function about(){
 const roles=workHistory();
 return `<div class="wrap"><header class="page-heading animate"><p class="eyebrow">${t("About / Lucas Escobar")}</p><h1>${t("From visual craft<br>to product thinking.")}</h1><p>${t("A foundation in graphic design. A journey through agencies, digital products, and the systems that connect them.")}</p></header><section class="about-page about-intro"><div>${image('lucas.webp',t("Portrait of Lucas Escobar"),'about-photo',false)}<p class="about-photo-note">${t("Based in Medellín, Colombia.<br>Working across teams, markets, and time zones.")}</p></div><div><p class="about-lead">${t("I’m Lucas, a Product Designer whose work has grown from websites and visual interfaces to the decisions behind complex digital products.")}</p><p>${t("My background in graphic design shaped my attention to composition, hierarchy, and detail. Agency roles at GoDigg, Wunderman Thompson Studios, and Dynamic Devs gave me experience across industries and formats — from responsive websites and campaigns to dashboards, conversational interfaces, and design systems.")}</p><p>${t("At VML, I brought that experience into a partner dashboard for Mastercard. At Holafly, my scope expanded to B2B platforms, internal tools, and regional customer experiences. Today, I also work with GoodRec on mobile onboarding and the paths that help people find their way back into the product.")}</p><p>${t("Across these roles, I’ve become increasingly interested in what sits behind the interface: defining the problem with stakeholders, making trade-offs with engineering, and designing for the scenarios that are easy to overlook.")}</p><div class="about-resume">${link(t("View my résumé"),CV)}</div></div></section><section class="career-section" aria-labelledby="career-title"><div class="career-heading"><p class="eyebrow">${t("Experience / The journey so far")}</p><h2 id="career-title">${t("Different teams.<br>A growing perspective.")}</h2></div><ol class="career-list">${roles.map((job,i)=>`<li class="career-row"><div class="career-company"><span class="index">${String(i+1).padStart(2,'0')} / ${esc(job.period)}</span><h3>${esc(job.company)}</h3><p>${esc(job.role)}</p></div><div class="career-detail"><h4>${esc(job.summary)}</h4><p>${esc(job.detail)}</p><p>${esc(job.contribution)}</p><ul class="career-tags" aria-label="${t("Areas of work")}">${job.tags.map(tag=>`<li>${esc(tag)}</li>`).join('')}</ul></div></li>`).join('')}</ol></section><section class="career-foundation" aria-label="${t("Education and life outside work")}"><div><p class="eyebrow">${t("The foundation")}</p><h2>${t("Trained in design.<br>Always learning.")}</h2><p>${t("I studied Graphic Design at Universidad Católica Luis Amigó. I’ve continued building my practice through learning in user experience and design systems, and I use AI-assisted workflows and rapid prototyping to explore and communicate ideas.")}</p></div><div><p class="eyebrow">${t("Away from the screen")}</p><h2>${t("Still curious.")}</h2><p>${t("Outside work, I’m usually reading, learning Portuguese, or working on my chess. I enjoy activities that reward patience, attention, and seeing things from another perspective.")}</p></div></section></div>${footer()}`;
}
function contact(){return `<div class="wrap"><header class="page-heading animate"><p class="eyebrow">${t("Contact / Open a conversation")}</p><h1>${t("What are you<br>working on?")}</h1></header><div class="contact-grid"><div class="contact-copy"><p>${t("A product that needs untangling, a team looking for a designer, or an idea worth exploring — let’s talk.")}</p>${image('lucas.webp','Lucas Escobar','portrait')}<p class="contact-location">Lucas Escobar<br>${t("Medellín, Colombia · Remote")}</p>${link(t("Find me on LinkedIn"),LINKEDIN)}</div><form id="contact-form"><label class="field"><span>${t("Your name")}</span><input name="name" autocomplete="name" placeholder="${t("What should I call you?")}" required maxlength="150"></label><label class="field"><span>${t("Email address")}</span><input name="email" type="email" autocomplete="email" placeholder="${t("you@company.com")}" required maxlength="254"></label><label class="field"><span>${t("What’s on your mind?")}</span><textarea name="message" placeholder="${t("A little about your project or opportunity…")}" required maxlength="6000"></textarea></label><button type="submit" class="button">${t("Create email draft")} <span aria-hidden="true">↗</span></button><p class="form-note">${t("Opens your email app. You review and send the message there.")}</p><p id="contact-status" class="form-status" role="status"></p></form></div></div>${footer()}`;}
function zoomImage(name,alt,width,height){return `<button type="button" class="zoom" data-image="${esc(name)}" data-caption="${esc(alt)}" aria-label="${esc(t("Enlarge"))}: ${esc(alt)}">${image(name,alt,'',true,width,height)}</button>`;}
function phones(items){return `<div class="phone-gallery" role="region" aria-label="Project screens; swipe to explore on mobile" tabindex="0">${items.map(([key,caption])=>`<figure>${zoomImage(DATA.images[key],caption)}<figcaption>${esc(caption)}</figcaption></figure>`).join('')}</div>`;}
function caseGallery(items){return `<div class="case-gallery ${items.length===1?'single':''}">${items.map(item=>`<figure>${item.label?`<p class="index case-frame-label">${esc(item.label)}</p>`:""}${zoomImage(item.image,item.alt||item.caption,item.width,item.height)}<figcaption><span>${esc(item.caption)}</span>${item.source?`<a class="source-download" href="#" data-private="${esc(item.source)}" download>${t("Download source PDF")} ↗</a>`:''}</figcaption></figure>`).join('')}</div>`;}
function caseEvidence(items,title){return `<details class="case-evidence"><summary>${esc(title)}</summary>${caseGallery(items)}</details>`;}
function localizeCase(c, locale) {
 const copy = c.translations?.[locale];
 if (!copy) return { content: c, locale: 'en' };
 const sections = c.sections.map((section, index) => {
  const translation = copy.sections?.[index];
  if (!translation) return section;
  const localized = { ...section, ...translation };
  for (const field of ['gallery', 'evidence']) {
   if (section[field] && translation[field]) {
    localized[field] = section[field].map((media, i) => ({ ...media, ...translation[field][i] }));
   }
  }
  return localized;
 });
 return { content: { ...c, ...copy, sections }, locale };
}
function renderCase(source,slug){const {content:c,locale}=localizeCase(source,language);const label=text=>locale==='en'?text:t(text);const meta=[['Role',c.responsibilities],['Product',c.product],['Platform',c.platforms],...(c.period?[['Timeline',c.period]]:[]),...(c.status?[['Status',c.status]]:[])];return `${language===locale?'':`<div class="wrap"><p class="form-note">${t('Full case study in English.')}</p></div>`}<article class="wrap" lang="${languages[locale]}"><a class="back" href="#/projects">← ${label("All projects")}</a><header class="case-head animate"><p class="eyebrow">${esc(c.eyebrow||(slug==='goodrec'?'01 / Mobile onboarding':'Holafly / B2B product design'))}</p><h1>${esc(c.title)}</h1></header><div class="case-summary"><div class="lead">${c.intro.map(p=>`<p>${esc(p)}</p>`).join('')}</div><dl class="case-meta">${meta.map(([k,v])=>`<div><dt>${esc(label(k))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>${slug==='goodrec'?`<nav class="case-overview" aria-label="${label("Case study sections")}"><a href="#section-0" data-section="section-0">${esc(label("The problem"))} ↓</a><a href="#section-3" data-section="section-3">${esc(label("Returning users"))} ↓</a><a href="#section-4" data-section="section-4">${esc(label("No games nearby"))} ↓</a><a href="#section-7" data-section="section-7">${esc(label("Outcomes & validation"))} ↓</a></nav>`:''}${c.overview?`<nav class="case-overview" aria-label="${label("Case study sections")}">${c.overview.map(([label,i])=>`<a href="#section-${i}" data-section="section-${i}">${esc(label)} ↓</a>`).join('')}</nav>`:''}${c.sections.map((s,i)=>`<section class="case-row" id="section-${i}"><p class="case-label">${String(i+1).padStart(2,'0')} / ${esc(s.label)}</p><div class="case-copy">${s.heading?`<h2>${esc(s.heading)}</h2>`:''}${s.html||''}${s.stats?`<div class="metrics">${s.stats.map(([n,t])=>`<div class="metric"><strong>${esc(n)}</strong><p>${esc(t)}</p></div>`).join('')}</div>`:''}${s.steps?`<div class="steps">${s.steps.map(([h,t])=>`<div class="step"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`:''}</div>${s.gallery?(slug==='post-game-feedback'&&i===1?caseEvidence(s.gallery,label('View current flow screenshots')):caseGallery(s.gallery)):''}${s.evidence?caseEvidence(s.evidence,s.evidenceTitle||label('Explore supporting material')):''}${s.phones?phones(s.phones):''}${s.image?`<figure class="case-media">${zoomImage(s.image,s.imageAlt||s.label+' — Holafly B2B interface')}<figcaption>${esc(s.caption||s.label+' · Holafly B2B Center')}</figcaption></figure>`:''}${s.video?`<div class="video video-placeholder"><p>${t("Video hosted by YouTube. Loading it connects your browser to YouTube.")}</p><button type="button" class="button" data-youtube="${esc(s.video)}">${t("Load YouTube video")}</button></div>`:''}${s.note?`<p class="case-note">${esc(s.note)}</p>`:''}${slug==='goodrec'&&i===2?`<section class="case-demo" aria-labelledby="goodrec-demo-title"><div class="case-demo-heading"><h3 id="goodrec-demo-title">${esc(label("The first-time journey, in motion."))}</h3><p>${esc(label("An animated walkthrough of sign-up and initial setup."))}</p></div><iframe class="goodrec-demo-frame" title="${esc(label("GoodRec onboarding animated walkthrough"))}" loading="lazy" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe><p class="case-demo-note">${esc(label("40-second walkthrough · Press play to explore the first-time experience."))}</p></section>`:''}</section>`).join('')}<nav class="case-next" aria-label="${label("Project navigation")}"><a href="#/projects">← ${label('Selected work')}</a><a href="${slug==='goodrec'?'#/b2b-plans':'#/goodrec'}">${label(slug==='goodrec'?'Next: HBC Plans Redesign':'Explore GoodRec Onboarding')} ↗</a></nav></article>${footer()}`;}
function gate(slug){if(genericProjects||slug==='accessibility-and-privacy'||Object.hasOwn(extraProjects,slug))return genericProjectGate(slug);const cases={'goodrec':[t("GoodRec / Password required"),'GoodRec<br>Onboarding'],'qos':[t("Holafly / Password required"),t("Holafly QoS<br>Monitoring")],'b2b-plans':[t("Holafly / Password required"),t("HBC Plans<br>Redesign")],'bulk-assignment':[t("Holafly / Password required"),t("HBC Bulk<br>Assignment")]},[label,title]=cases[slug];return `<div class="wrap"><a class="back" href="#/projects">← ${t("All projects")}</a><section class="gate animate"><span class="tag">${label}</span><h1>${title}</h1><p>${t("This case study is available with a password. Have one? You can explore the full story below.")}</p><form id="access-form" data-slug="${slug}"><label class="field"><span>${t("Case study password")}</span><input type="password" name="password" autocomplete="current-password" required placeholder="${t("Enter your password")}"></label><button type="submit" class="button">${t("Unlock case study")} <span aria-hidden="true">↗</span></button><p class="form-status error" role="alert"></p></form><div class="page-action">${link(t("Request access"),'mailto:hello@lucasescobar.me?subject='+encodeURIComponent(t('Portfolio case study access')))}</div></section></div>${footer()}`;}
function getRoute(){const hash=location.hash;if(!hash||hash==='#/')return 'home';if(!hash.startsWith('#/'))return null;const candidate=hash.slice(2).split('?')[0]||'home';return Object.hasOwn(projectIDsBySlug,candidate)?projectIDsBySlug[candidate]:candidate;}
const cookiePanel = document.querySelector('#cookie-panel');
let cookieOpener = null;
let cookiePanelLanguage;
function updateCookiePanel() {
 const consent = window.PORTFOLIO_CONSENT;
 if (!consent) return;
 if (!cookieOpener?.isConnected) cookieOpener = null;
 cookiePanel.classList.toggle('cookie-requested', Boolean(cookieOpener));
 cookiePanel.hidden = !cookieOpener && (consent.choice() !== null || route === 'privacy' || !!root.querySelector('.preview'));
 if (cookiePanel.hidden) { cookiePanel.innerHTML = ''; cookiePanelLanguage = undefined; return; }
 if (cookiePanelLanguage === language) return;
 cookiePanelLanguage = language;
 cookiePanel.innerHTML = `<h2 id="cookie-heading" tabindex="-1">${t('Help me improve this space?')}</h2>
 <p>${t('Google Analytics cookies help me understand how you explore my portfolio.')} <a href="#/privacy">${t('Cookie notice')}</a></p>
 <div class="cookie-actions"><button type="button" data-cookie="reject">${t('No thanks')}</button><button type="button" data-cookie="accept">${t('Yes, sure')} <span aria-hidden="true">↗</span></button></div>`;
}
function closeCookiePanel() {
 const restoreFocus = cookiePanel.contains(document.activeElement);
 const target = cookieOpener?.isConnected ? cookieOpener : root;
 cookieOpener = null;
 updateCookiePanel();
 if (restoreFocus) target.focus({preventScroll:true});
}
document.addEventListener('click', event => {
 const button = event.target.closest('[data-cookie]');
 if (!button) return;
 const action = button.dataset.cookie;
 if (action === 'open') {
  cookieOpener = button;
  updateCookiePanel();
  cookiePanel.querySelector('h2').focus({preventScroll:true});
  return;
 }
 window.PORTFOLIO_CONSENT.set(action === 'accept');
 closeCookiePanel();
});
cookiePanel.addEventListener('keydown', event => {
 if (event.key !== 'Escape' || !cookieOpener) return;
 event.preventDefault();
 closeCookiePanel();
});
window.addEventListener('portfolio-consent-change', () => {
 if (!cookiePanel.contains(document.activeElement)) updateCookiePanel();
});
function cookieNotice() {
 return `<div class="editorial privacy-page"><header class="privacy-head"><h1>${t('Cookie notice')}</h1><p>${t('How this portfolio uses cookies and similar storage.')}</p></header>
 <div class="cookie-notice">
 <section><h2>${t('Your choice')}</h2><p>${t('This site stores your preference in your browser for up to 180 days using local storage. You can change or withdraw it at any time using Cookie choices in the footer.')}</p><button type="button" class="button" data-cookie="open">${t('Cookie choices')}</button></section>
 <section><h2>${t('Optional analytics')}</h2><p>${esc(t('If you consent, Google Analytics can set _ga to distinguish browsers and _ga_<id> to keep track of sessions. This site sets those cookies to expire after 180 days.'))}</p><p>${t('Google receives analytics events, including the routes you visit and some actions on the site. Custom events do not include your password or contact form contents. Google Signals and ad personalization are disabled by the site’s tag.')}</p><a href="https://policies.google.com/technologies/partner-sites">${t('How Google uses data')}</a></section>
 <section><h2>${t('YouTube videos')}</h2><p>${t('Some projects include videos. The video only connects to YouTube when you choose to load it. YouTube handles that interaction under its own privacy policy.')}</p><a href="https://policies.google.com/privacy">${t('Google privacy policy')}</a></section>
 <section><h2>${t('Questions about your data')}</h2><p>${t('Lucas Escobar manages this portfolio. For questions or requests about your personal data, contact')} <a href="mailto:hello@lucasescobar.me">hello@lucasescobar.me</a>.</p></section>
 </div></div>${editorialFooter()}`;
}
document.addEventListener('click', event => {
 const video = event.target.closest('[data-youtube]');
 if (!video) return;
 const frame = document.createElement('iframe');
 frame.title = t('Project walkthrough');
 frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.dataset.youtube);
 frame.allow = 'encrypted-media; picture-in-picture';
 frame.referrerPolicy = 'strict-origin-when-cross-origin';
 frame.allowFullscreen = true;
 const container = video.closest('.video');
 container.replaceChildren(frame);
 container.classList.remove('video-placeholder');
 frame.focus();
});

const titles={privacy:'Cookie notice','accessibility-and-privacy':'Mobile checkout compliance',qos:'Holafly QoS Monitoring',projects:'Selected work',about:'About',contact:'Let’s talk',goodrec:'GoodRec Onboarding','b2b-plans':'HBC Plans Redesign','bulk-assignment':'HBC Bulk Assignment'};
// Only the public landing pages have search metadata. Never derive it from a decrypted case.
const canonical = document.createElement('link');
canonical.rel = 'canonical';
document.head.append(canonical);
const descriptions = {
 en: document.querySelector('meta[name="description"]').content,
 es: 'Lucas Escobar, diseñador de producto en Medellín, Colombia. Conoce cómo diseño experiencias móviles, productos accesibles y herramientas para equipos.',
 pt: 'Lucas Escobar, designer de produto em Medellín, Colômbia. Conheça meu trabalho com experiências mobile, acessibilidade e ferramentas para equipes.'
};
function updateSearchMetadata(){
 const publicHome = route === 'home';
 const protectedCase = Object.hasOwn(DATA.encrypted.cases,route);
 canonical.href = document.querySelector('link[rel="alternate"][hreflang="'+languages[language]+'"]').href;
 document.querySelector('meta[name="robots"]').content = publicHome ? 'index, follow, noimageindex' : 'noindex, nofollow, noimageindex, nosnippet';
 document.querySelector('meta[name="description"]').content = descriptions[language];
 if(publicHome || protectedCase){
  document.title = 'Lucas Escobar — '+t('Product Designer');
 }else{
  document.title = t(Object.hasOwn(titles,route)?titles[route]:'Page not found')+' — Lucas Escobar';
 }
}
function render(focus=false, keepPosition=false){const startY=keepPosition?window.scrollY:0;updateLanguageLinks();const next=getRoute();if(next===null)return;route=next;if(genericProjects&&Object.hasOwn(publicProjects,route)&&location.hash!==publicProjectHref(route)){history.replaceState(null,'',location.pathname+location.search+publicProjectHref(route));}if(lightbox.open)lightbox.close();PrivateMedia.release();lightbox.querySelector("img").removeAttribute("src");updateSearchMetadata();root.innerHTML=route==='home'?home():route==='projects'?listing():route==='about'?about():route==='contact'?contact():route==='privacy'?cookieNotice():Object.hasOwn(openCases,route)?renderCase(openCases[route],route):unlocked[route]?renderCase(unlocked[route],route):Object.hasOwn(DATA.encrypted.cases,route)?gate(route):`<div class="wrap"><header class="page-heading"><p class="eyebrow">${t("404 / A different path")}</p><h1>${t("This page isn’t here.")}</h1><p>${t("Let’s get you back to the work.")}</p><div class="page-action">${link(t("Explore my projects"),'#/projects')}</div></header></div>${footer()}`;document.body.classList.toggle("editorial-page",!!root.querySelector(".editorial"));PrivateMedia.mount(root.querySelector("article"));normalizeProjectLinks();updateLanguageLinks();updateCookiePanel();document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});window.scrollTo({top:startY,behavior:'instant'});Petalo.mount(language,startY);if(focus)root.focus({preventScroll:true});window.PORTFOLIO_ANALYTICS?.view(route,language,Boolean(unlocked[route]));}
async function unlock(form){const slug=form.dataset.slug,input=form.elements.password,btn=form.querySelector('button'),err=form.querySelector('[role=alert]');btn.disabled=true;btn.textContent=t("Opening…");err.textContent='';try{if(!window.crypto?.subtle)throw new Error('unavailable');const bytes=b64=>Uint8Array.from(atob(b64),c=>c.charCodeAt(0));const cfg=DATA.encrypted,c=cfg.cases[slug],mat=await crypto.subtle.importKey('raw',new TextEncoder().encode(input.value),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes(cfg.salt),iterations:cfg.iterations,hash:'SHA-256'},mat,{name:'AES-GCM',length:256},false,['decrypt']);const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(c.iv)},key,bytes(c.cipher));try{await PrivateMedia.open(key);}catch{throw Error('media');}unlocked[slug]=JSON.parse(new TextDecoder().decode(plain));input.value='';window.PORTFOLIO_ANALYTICS?.unlock(slug);if(route===slug)render(true);}catch(e){if(form.isConnected){err.textContent=e.message==='media'?t('Could not load the protected files. Please try again.'):e.message==='unavailable'?t("Please open this portfolio using HTTPS to unlock the case study."):t("That password didn’t match. Please try again.");input.value='';input.focus();}}finally{if(form.isConnected){btn.disabled=false;btn.innerHTML=`${t('Unlock case study')} <span aria-hidden="true">↗</span>`;}}}
document.addEventListener('submit',e=>{if(e.target.id==='access-form'){e.preventDefault();unlock(e.target);}if(e.target.id==='contact-form'){e.preventDefault();const f=new FormData(e.target),name=String(f.get('name')).trim(),msg=String(f.get('message')).trim();if(!name||!msg){document.querySelector('#contact-status').textContent=t("Please add your name and a short message.");return;}window.PORTFOLIO_ANALYTICS?.contactDraft();location.href='mailto:hello@lucasescobar.me?subject='+encodeURIComponent(t("Portfolio enquiry from ")+name)+'&body='+encodeURIComponent(t("Name: ")+name+'\n'+t('Email: ')+f.get('email')+'\n\n'+msg);document.querySelector('#contact-status').textContent=t("Your email app should open with a draft. If it doesn’t, email hello@lucasescobar.me directly.");}});
document.addEventListener('click',e=>{const section=e.target.closest('[data-section]');if(section){e.preventDefault();const target=document.getElementById(section.dataset.section);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});target.tabIndex=-1;target.focus({preventScroll:true});return;}const skip=e.target.closest('.skip');if(skip){e.preventDefault();root.focus();root.scrollIntoView();return;}const zoom=e.target.closest('[data-image]');if(zoom){const preview=zoom.querySelector('img');if(!preview?.getAttribute('src'))return;lightbox.querySelector('img').src=preview.src;lightbox.querySelector('img').alt=zoom.dataset.caption;lightbox.querySelector('p').textContent=zoom.dataset.caption;lightbox.showModal();document.body.classList.add('modal-open');}});
lightbox.querySelector('.close').addEventListener('click',()=>lightbox.close());lightbox.addEventListener('close',()=>document.body.classList.remove('modal-open'));lightbox.addEventListener('click',e=>{if(e.target===lightbox){const r=lightbox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lightbox.close();}});
languageLinks.addEventListener('click',event=>{
 const link=event.target.closest('[data-language]');
 if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(link.dataset.language===language)return;
 history.pushState(null,'',link.href);
 const contactForm=document.querySelector('#contact-form');
 language=getLanguage();
 updateLanguage();
 render(false,route===getRoute() && (route==='home'||route==='projects'));
 if(contactForm){
  const newForm=document.querySelector('#contact-form');
  for(const field of ['name','email','message'])newForm.elements[field].value=contactForm.elements[field].value;
 }
});
window.addEventListener('popstate',()=>{
 const nextLanguage=getLanguage();
 if(nextLanguage===language)return;
 language=nextLanguage;
 updateLanguage();
 render(false,route===getRoute() && (route==='home'||route==='projects'));
});
// Save only the public slug and viewport offset in this history entry.
document.addEventListener('click',event=>{
 const card=event.target.closest('.folio-card');
 if(!card || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
 const workReturn={slug:card.dataset.case,top:card.getBoundingClientRect().top};
 history.replaceState({...history.state,workReturn},'');
});
window.addEventListener('hashchange',()=>{
 render(true);
 const saved=history.state?.workReturn;
 if(!saved || !['home','projects'].includes(route))return;
 const card=Array.from(root.querySelectorAll('.folio-card')).find(el=>el.dataset.case===saved.slug);
 if(!card)return;
 if(route==='home')Petalo.restore(card);
 else window.scrollBy({top:card.getBoundingClientRect().top-saved.top,behavior:'instant'});
 card.focus({preventScroll:true});
});
const workCount=document.querySelector('[data-nav="projects"] sup');if(workCount)workCount.textContent=String(Object.keys(publicProjects).length).padStart(2,'0');
updateLanguage();
render();
