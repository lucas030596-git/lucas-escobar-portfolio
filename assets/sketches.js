(function(){
 'use strict';
 // Only public, fictional scenarios. Choices live in memory for this tab.
 const copy = {
 "es": {
  "common": [
   "Ejemplo ficticio",
   "Reiniciar",
   "Seleccionar todo",
   "Quitar selección"
  ],
  "mobile-onboarding": [
   "¿Qué dejarías para después?",
   [
    "Cuenta",
    "Foto",
    "Intereses"
   ],
   "Elige qué saltar. La cuenta es el único paso necesario.",
   "Con solo la cuenta ya puedes entrar. El resto puede esperar.",
   "Puedes entrar sin añadir la foto.",
   "Puedes elegir tus intereses más adelante.",
   "Obligatorio",
   "Para después",
   "Ahora"
  ],
  "network-monitoring": [
   "Explora las señales de la red.",
   [
    "Inicio",
    "Pico",
    "Cierre"
   ],
   "08:00 · La red responde en 40 ms. Este es el punto de partida.",
   "08:15 · La red tarda 120 ms en responder. Es el triple que al inicio.",
   "08:30 · El tiempo de respuesta volvió a su nivel inicial."
  ],
  "plan-selection": [
   "¿Cuántos datos usas al mes?",
   [
    "Con 2 GB te alcanza.",
    "Con 5 GB cubres el mes.",
    "Para ese uso necesitas el plan de 10 GB."
   ],
   "Te queda 1 GB de margen.",
   "Te quedan 2 GB de margen.",
   "Plan sugerido"
  ],
  "bulk-workflows": [
   "Elige quién recibe el cambio.",
   "Nadie seleccionado. El cambio no afectaría a nadie.",
   "Solo una persona recibiría el cambio.",
   "de 6 personas recibirían el cambio.",
   "Persona",
   "Las seis personas recibirían el cambio."
  ],
  "accessibility-and-privacy": [
   "¿Qué te dice el error?",
   [
    "Solo color",
    "Con explicación"
   ],
   "Un borde rojo indica un problema. ¿Qué hay que corregir?",
   "La pista identifica el campo y explica cómo corregirlo.",
   "Fecha de vencimiento",
   "El mes debe estar entre 01 y 12.",
   "Corregir el ejemplo",
   "Con 12 en lugar de 14, la fecha ya es válida.",
   "Probar de nuevo",
   "Válida"
  ],
  "post-game-feedback": [
   "¿Cómo estuvo el partido?",
   "Elige una puntuación para ver cómo cambia la siguiente pregunta.",
   "¿Qué te habría hecho sentir más a gusto?",
   "¿Qué cambiarías para el próximo partido?",
   "¿Qué te gustaría repetir la próxima vez?",
   "de 5"
  ]
 },
 "en": {
  "common": [
   "Fictional example",
   "Reset",
   "Select all",
   "Clear selection"
  ],
  "mobile-onboarding": [
   "What would you leave for later?",
   [
    "Account",
    "Photo",
    "Interests"
   ],
   "Choose what to skip. Only the account is required.",
   "An account is enough to get started. The rest can wait.",
   "You can get started without a photo.",
   "You can choose your interests later.",
   "Required",
   "Later",
   "Now"
  ],
  "network-monitoring": [
   "Explore the network signals.",
   [
    "Start",
    "Peak",
    "End"
   ],
   "08:00 · The network responds in 40 ms. This is our baseline.",
   "08:15 · Response time hits 120 ms. That’s three times as long.",
   "08:30 · Response time is back to its initial level."
  ],
  "plan-selection": [
   "How much data do you use a month?",
   [
    "2 GB is enough.",
    "5 GB covers the month.",
    "For that usage, you need the 10 GB plan."
   ],
   "You have 1 GB to spare.",
   "You have 2 GB to spare.",
   "Suggested plan"
  ],
  "bulk-workflows": [
   "Choose who gets the change.",
   "Nobody selected. The change would affect no one.",
   "Only one person would be affected.",
   "of 6 people would be affected.",
   "Person",
   "All six people would be affected."
  ],
  "accessibility-and-privacy": [
   "What does the error tell you?",
   [
    "Color only",
    "With a hint"
   ],
   "A red border signals a problem. What needs fixing?",
   "The hint identifies the field and explains how to fix it.",
   "Expiration date",
   "The month must be between 01 and 12.",
   "Fix the example",
   "Changing the month from 14 to 12 makes the date valid.",
   "Try again",
   "Valid"
  ],
  "post-game-feedback": [
   "How was the game?",
   "Pick a rating to see how the next question changes.",
   "What would have made you feel more comfortable?",
   "What would you change for the next game?",
   "What would you like to do again next time?",
   "out of 5"
  ]
 },
 "pt": {
  "common": [
   "Exemplo fictício",
   "Reiniciar",
   "Selecionar todos",
   "Limpar seleção"
  ],
  "mobile-onboarding": [
   "O que você deixaria para depois?",
   [
    "Conta",
    "Foto",
    "Interesses"
   ],
   "Escolha o que pular. Só a conta é obrigatória.",
   "Só a conta já basta para entrar. O resto pode esperar.",
   "Você pode entrar sem adicionar uma foto.",
   "Você pode escolher seus interesses mais tarde.",
   "Obrigatória",
   "Depois",
   "Agora"
  ],
  "network-monitoring": [
   "Explore os sinais da rede.",
   [
    "Início",
    "Pico",
    "Fim"
   ],
   "08:00 · A rede responde em 40 ms. Esse é o ponto de partida.",
   "08:15 · A rede leva 120 ms para responder. É o triplo do tempo inicial.",
   "08:30 · O tempo de resposta voltou ao nível inicial."
  ],
  "plan-selection": [
   "Quantos dados você usa por mês?",
   [
    "2 GB são suficientes.",
    "5 GB cobrem o mês.",
    "Para esse uso, você precisa do plano de 10 GB."
   ],
   "Sobra 1 GB.",
   "Sobram 2 GB.",
   "Plano sugerido"
  ],
  "bulk-workflows": [
   "Quem vai receber a mudança?",
   "Ninguém selecionado. A mudança não afetaria ninguém.",
   "A mudança afetaria uma pessoa.",
   "de 6 pessoas seriam afetadas.",
   "Pessoa",
   "A mudança afetaria as seis pessoas."
  ],
  "accessibility-and-privacy": [
   "O que o erro te diz?",
   [
    "Só a cor",
    "Com uma dica"
   ],
   "Uma borda vermelha indica um problema. O que precisa ser corrigido?",
   "A dica mostra qual é o campo e como corrigir o erro.",
   "Data de validade",
   "O mês deve estar entre 01 e 12.",
   "Corrigir o exemplo",
   "Ao trocar o mês de 14 para 12, a data fica válida.",
   "Tentar de novo",
   "Válida"
  ],
  "post-game-feedback": [
   "Como foi o jogo?",
   "Escolha uma nota para ver como a próxima pergunta muda.",
   "O que teria feito você se sentir mais à vontade?",
   "O que você mudaria no próximo jogo?",
   "O que você gostaria de repetir na próxima vez?",
   "de 5"
  ]
 }
};
 const choices = new Map();
 const ink='#302146',paper='#fff8ec',lime='#ddfa64',blue='#5367ef',purple='#c8b6f3',coral='#ff957a';
 const icon=(box,shapes,style="")=>`<svg class="${style}" aria-hidden="true" focusable="false" viewBox="0 0 ${box}" fill="none" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" stroke-width="4">${shapes}</svg>`;
 const check=(x,y,r=13)=>`<g transform="translate(${x} ${y}) scale(${r/14})"><circle r="14" fill="${lime}"/><path d="M-6 0l4 5 9-10"/></g>`;
 const star=(x,y)=>`<path d="M0 -10Q1 0 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10Z" transform="translate(${x} ${y})" fill="${lime}" stroke-width="2.5"/>`;
 function pick(labels,current){
  return `<div class="sk-picks">${labels.map((label,i)=>`<button type="button" data-action="${i}" aria-pressed="${i===current}">${label}</button>`).join('')}</div>`;
 }
 function phones(c,value){
  const art=c[1].map((label,i)=>{
   const later=Boolean(value & 1<<i);
   const phone=icon('100 152',`<rect x="13" y="12" width="76" height="132" rx="12" fill="${ink}"/><rect x="10" y="8" width="76" height="132" rx="12" fill="${paper}"/>
    <path d="M39 17h18"/><circle cx="48" cy="54" r="18" fill="${[coral,purple,lime][i]}" stroke-width="3"/>
    <path d="M26 86h44M26 95h32" stroke-width="3"/><rect x="23" y="111" width="50" height="13" rx="6" fill="${later?paper:lime}" stroke-width="3"/>
    ${later?'<circle cx="80" cy="23" r="14" fill="#fff8ec"/><path d="M74 23h12"/>':check(80,23)}`);
   return `<button type="button" data-action="${i}" ${i?`aria-pressed="${later}" aria-label="${label} · ${c[7]}"`:'disabled'}>${phone}<b>${label}</b><small>${i?later?c[7]:c[8]:c[6]}</small></button>`;
  }).join('');
  return [`<div class="sk-phones">${art}</div>`,c[value===6?3:value===2?4:value===4?5:2]];
 }
 function signals(c,value){
  const x=[51,160,268][value],y=[111,53,111][value];
  const chart=icon('320 164',`<rect x="16" y="17" width="290" height="137" rx="12" fill="${ink}"/><rect x="11" y="12" width="290" height="137" rx="12" fill="${paper}"/>
   <path d="M12 35H300"/><path d="M26 24h1m9 0h1m9 0h1" stroke-width="6"/>
   <path d="M51 36v112m54-112v112m55-112v112m54-112v112m54-112v112M14 75h284M14 111h284" opacity=".2" stroke-width="1.5"/>
   <path d="M${x} 38v106" stroke-dasharray="3 6" stroke-width="2.5"/>
   <path d="M26 111h25l36-18 34 26 39-66 33 45 39-16 36 29h18" stroke-width="9"/>
   <path d="M26 111h25l36-18 34 26 39-66 33 45 39-16 36 29h18" stroke="${blue}" stroke-width="4"/>
   ${[51,160,268].map((a,i)=>`<circle cx="${a}" cy="${[111,53,111][i]}" r="7" fill="${i===1?coral:purple}"/>`).join('')}
   <circle class="sk-pop" cx="${x}" cy="${y}" r="13" fill="${lime}"/><circle cx="${x}" cy="${y}" r="4" fill="${ink}"/>${star(14,144)}${star(298,17)}`,"sk-chart");
  return [chart+pick(c[1],value),c[value+2]];
 }
 function plans(c,value){
  const art=[2,5,10].map((size,i)=>`<div class="sk-plan ${i===value?'chosen':''}">${icon('100 133',`<rect x="9" y="14" width="82" height="112" rx="9" fill="${ink}"/><rect x="6" y="10" width="82" height="112" rx="9" fill="${i===value?lime:paper}"/><path d="M20 27h24" stroke-width="6"/>
   ${[0,1,2].map(j=>`<rect x="${19+j*20}" y="${69-j*13}" width="14" height="${11+j*13}" stroke-width="3" rx="2" fill="${j<=i? [coral,purple,blue][j]:paper}"/>`).join('')}
   ${i===value?check(78,18):''}`)}<b>${size} GB</b></div>`).join('');
  return [`<div class="sk-plans" aria-hidden="true">${art}</div>${pick(['1 GB','4 GB','8 GB'],value)}`,`${c[1][value]} ${c[value===2?3:2]}`];
 }
 function group(c,value,common){
  let count=0;
  const people=Array.from({length:6},(_,i)=>{
   const on=Boolean(value & 1<<i);
   if(on)count++;
   return `<button type="button" data-action="${i}" aria-pressed="${on}" aria-label="${c[4]} ${i+1}">${icon('84 76',`<rect x="9" y="13" width="66" height="56" rx="10" fill="${ink}"/><rect x="5" y="9" width="66" height="56" rx="10" fill="${on?[purple,lime,coral][i%3]:paper}"/><circle cx="38" cy="28" r="10" fill="${paper}"/><path d="M20 54c1-18 35-18 36 0Z" fill="${paper}"/>${on?check(67,15,12):''}`)}</button>`;
  }).join('');
  return [`<div class="sk-people">${people}</div><button type="button" class="sk-link" data-action="6">${common[value===63?3:2]}</button>`,count===6?c[5]:count<2?c[count+1]:`${count} ${c[3]}`];
 }
 function payment(c,value){
  const fixed=value===2;
  return [`<div class="sk-payment">
   <div class="sk-credit" aria-hidden="true"><i></i>••••</div>
   <div class="sk-field"><strong>${c[4]}</strong><div class="${fixed?'valid':''}">${fixed?'12':'14'} / 29 ${value===1?'<b>!</b>':fixed?'✓':''}</div>
   <small aria-live="polite">${fixed?c[9]:value===1?c[5]:''}</small></div></div>
   ${pick(c[1],value===0?0:1)}<button type="button" class="sk-link" data-action="2">${fixed?c[8]:c[6]}</button>`,fixed?c[7]:c[value+2]];
 }
 function game(c,value){
  const scores=[1,2,3,4,5].map(n=>`<button type="button" data-action="${n}" aria-label="${n} ${c[5]}" aria-pressed="${n===value}"><span>${n}</span></button>`).join('');
  const smile=['M136 71h28','M134 78q16-22 32 0','M134 77q16-14 32 0','M136 71h28','M134 66q16 16 32 0','M132 63q18 30 36 0Z'][value];
  return [`<div class="sk-game">${icon('300 116',`<rect x="25" y="25" width="155" height="80" rx="10" transform="rotate(-10 25 25)" fill="${paper}"/><rect x="136" y="4" width="148" height="82" rx="10" transform="rotate(9 136 4)" fill="${purple}"/>
   <rect x="61" y="22" width="182" height="89" rx="10" fill="${ink}"/><rect x="57" y="18" width="182" height="89" rx="10" fill="${lime}"/>
   <circle cx="150" cy="61" r="36" fill="${paper}"/><path d="M138 48v6m24-6v6" stroke-width="6"/><path d="${smile}" fill="${value===5?coral:'none'}"/>${star(82,74)}${star(215,48)}`)}
   <div class="sk-scores">${scores}</div></div>`,c[value===0?1:value<=2?2:value===3?3:4]];
 }
 const examples={
  'mobile-onboarding':[phones,0],
  'network-monitoring':[signals,1],
  'plan-selection':[plans,1],
  'bulk-workflows':[group,63],
  'accessibility-and-privacy':[payment,0],
  'post-game-feedback':[game,0]
 };
 class WorkSketch extends HTMLElement{
  connectedCallback(){
   const id=this.closest('[data-case]').dataset.case;
   if(!Object.hasOwn(examples,id))return;
   const [draw,initial]=examples[id];
   const {common,[id]:c}=copy[this.dataset.lang];
   let value=choices.get(id)??initial;
   this.innerHTML=`<div class="sk-head"><span>${common[0]}</span><button type="button" data-action="reset">${common[1]} ↺</button></div>
    <h2 id="sk-prompt">${c[0]}</h2><div class="sk-stage" role="group" aria-labelledby="sk-prompt"></div><p class="sk-answer" aria-live="polite" aria-atomic="true"></p>`;
   const stage=this.querySelector('.sk-stage');
   const answer=this.querySelector('.sk-answer');
   function paint(){
    const [art,caption]=draw(c,value,common);
    if(!stage.firstChild)stage.innerHTML=art;
    else {
     // Each exercise keeps the same controls. Preserve focus and animate only changed items.
     const next=document.createElement('template');
     next.innerHTML=art;
     next.content.querySelectorAll('button').forEach(button=>{
      const current=stage.querySelector('[data-action="'+button.dataset.action+'"]');
      if(button.hasAttribute('aria-pressed'))current.setAttribute('aria-pressed',button.getAttribute('aria-pressed'));
      if(current.innerHTML!==button.innerHTML)current.replaceChildren(...button.childNodes);
     });
     const visuals='.sk-plan, .sk-field, .sk-game > svg, .sk-chart';
     const previous=stage.querySelectorAll(visuals);
     next.content.querySelectorAll(visuals).forEach((el,i)=>{
      if(!previous[i].isEqualNode(el))previous[i].replaceWith(el);
     });
    }
    answer.textContent=caption;
   }
   stage.onkeydown=event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key)||event.altKey||event.metaKey||event.ctrlKey)return;
    const row=event.target.closest('.sk-picks,.sk-scores');
    if(!row)return;
    event.preventDefault();
    const buttons=[...row.querySelectorAll('button')];
    const delta=event.key==='ArrowRight'?1:-1;
    const next=buttons[(buttons.indexOf(event.target)+delta+buttons.length)%buttons.length];
    next.focus({preventScroll:true});
    next.click();
   };
   this.onclick=event=>{
    const button=event.target.closest('button[data-action]');
    if(!button||button.disabled)return;
    const action=button.dataset.action;
    const n=Number(action);
    if(action==='reset')value=initial;
    else if(draw===phones)value^=1<<n;
    else if(draw===group)value=n===6?(value===63?0:63):value^(1<<n);
    else if(draw===payment&&n===2)value=value===2?0:2;
    else value=n;
    choices.set(id,value);
    paint();

   };
   paint();
  }
 }
 customElements.define('work-sketch',WorkSketch);
})();
