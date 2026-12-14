'use strict';

// Copy follows the three localized B flows. Keep the labels outside the SVG.
window.Petalo = (() => {
  const copy = {
    en: {
      hello: 'Hi, I’m<br>Lucas Escobar.', intro: 'I’m a product designer and a pretty curious person.',
      idea: 'I think design is a way to stay curious.',
      question: 'To ask questions, try things out and let the answers surprise me.',
      cover: 'Here are a few questions I’ve tried to answer through design.',
      skip: 'Skip intro', work: 'Explore projects', next: 'Next step'
    },
    es: {
      hello: 'Hola, soy<br>Lucas Escobar.', intro: 'Diseñador de producto y una persona bastante curiosa.',
      idea: 'Creo que diseñar es una forma de mantener viva la curiosidad.',
      question: 'De hacer preguntas, probar cosas y dejar que las respuestas me sorprendan.',
      cover: 'Estas son algunas de las preguntas que he intentado responder a través del diseño.',
      skip: 'Saltar intro', work: 'Explorar proyectos', next: 'Siguiente paso'
    },
    pt: {
      hello: 'Oi, eu sou o<br>Lucas Escobar.', intro: 'Designer de produto e uma pessoa bem curiosa.',
      idea: 'Acho que o design é um jeito de manter a curiosidade viva.',
      question: 'De fazer perguntas, experimentar e me deixar surpreender pelas respostas.',
      cover: 'Aqui estão algumas das perguntas que tentei responder por meio do design.',
      skip: 'Pular intro', work: 'Explorar projetos', next: 'Próxima etapa'
    }
  };
  function html(lang) {
    const c = copy[lang];
    return `<section class="petalo" aria-label="Lucas Escobar">
      <div class="petalo-stage">
        <div class="petalo-grid" aria-hidden="true"></div>
        <div class="petalo-card">
          <div class="petalo-hello"><p>${c.hello}</p><p>${c.intro}</p></div>
          <div class="petalo-idea"><p>${c.idea}</p><p>${c.question}</p></div>
          <svg class="petalo-mark" viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
            <path d="M4 6Q36 6 36 38V80H78Q114 80 114 116H44Q4 116 4 76Z"/>
            <path d="M43 74V39Q43 4 79 4H116Q116 30 87 30H70V36H107Q107 54 82 54H70V60H95Q116 60 116 74Z"/>
          </svg>
        </div>
        <button class="petalo-next" aria-label="${c.next}"><span aria-hidden="true">SCROLL<br><b>SCROLL</b><br>SCROLL</span><span aria-hidden="true">↓</span></button>
        <div class="petalo-cover">
          <h1 tabindex="-1">Lucas<br>Escobar</h1>
          <img src="assets/lucas.webp" alt="" width="284" height="284" fetchpriority="high">
          <p class="petalo-questions">${c.cover}</p>
          <button data-section="selected-work">${c.work}<span aria-hidden="true">↘</span></button>
          <a href="mailto:hello@lucasescobar.me">hello@lucasescobar.me<span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>`;
  }

  let dispose, restorePanel;
  let opened = false;
  const clamp = x => Math.max(0, Math.min(1, x));
  // All three petals share a spine. Only the outer curves grow.
  function bloom(base, middle, top) {
    const tip = 79 + 37*top;
    const mid = 70 + 37*middle;
    const foot = 70 + 46*base;
    return `M43 74V39Q43 4 79 4H${tip}Q${tip} 30 ${70+17*top} 30H70V36H${mid}Q${mid} 54 ${70+12*middle} 54H70V60H${70+25*base}Q${foot} 60 ${foot} 74Z`;
  }
  function mount(lang, startY = 0) {
    const previous = dispose?.();
    restorePanel = null;
    const scene = document.querySelector('.petalo');
    document.body.classList.toggle('petalo-home', !!scene);
    if (!scene) return;
    const controller = new AbortController();
    const {signal} = controller;
    const stage = scene.querySelector('.petalo-stage');
    const mark = scene.querySelector('.petalo-mark');
    const cover = scene.querySelector('.petalo-cover');
    const next = scene.querySelector('.petalo-next');
    const brand = document.querySelector('.brand');
    const skip = document.querySelector('.petalo-skip');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const folio = document.querySelector('main > .folio');
    const panels = [cover];
    const introStops = [.31,.735,1];
    // The panels share a fixed stage. Place real snap targets on the scroll track.
    const stops = [];
    function placeStops(){
      const offsets = distance ? [0,...introStops.slice(0,-1).map(t=>distance*t)] : [];
      panels.forEach((_,i)=>offsets.push(distance+i*stride));
      while(stops.length>offsets.length) stops.pop().remove();
      offsets.forEach((offset,i)=>{
        if(!stops[i]){
          const stop=document.createElement('span');
          stop.className='petalo-stop';
          stop.setAttribute('aria-hidden','true');
          scene.append(stop);
          stops.push(stop);
        }
        stops[i].style.top=Math.round(offset)+'px';
      });
    }
    let active = -1;
    let restoring = startY > 0 && previous >= 0;
    let stride = 0;
    let arrangeBoard;
    if (folio) {
      const thoughts = [...document.querySelectorAll('main > .thought')];
      const experience = document.querySelector('#experience');
      const list = experience.querySelector('.history-list');
      const positionObserver = new ResizeObserver(()=>revealPosition(list));
      positionObserver.observe(list);
      for (const item of list.querySelectorAll('.position-detail')) positionObserver.observe(item);
      signal.addEventListener('abort',()=>positionObserver.disconnect(),{once:true});
      list.addEventListener('keydown',event=>{
        const current = event.target.closest('.position-toggle');
        if (!current || event.metaKey || event.ctrlKey || event.altKey) return;
        const items = [...list.querySelectorAll('.position-toggle')];
        const index = items.indexOf(current);
        const target = {ArrowDown:index+1,ArrowUp:index-1,Home:0,End:items.length-1}[event.key];
        if (target !== undefined) {
          event.preventDefault();
          items[(target+items.length)%items.length].focus();
        } else if (event.key==='Escape') {
          event.preventDefault();
          list.querySelector('[aria-expanded="true"]')?.click();
        }
      },{signal});
      const about = experience.nextElementSibling;
      const chess = about.nextElementSibling;
      const end = chess.nextElementSibling;
      end.id = 'connect';
      const spreads = [...folio.querySelectorAll('.folio-spread')];
      panels.push(...spreads, ...thoughts, experience, about, chess, end);
      stage.append(folio, ...thoughts, experience, about, chess, end);
      Bio.bind(stage,lang,signal);
      scene.classList.add('petalo-deck');
      scene.style.setProperty('--steps', panels.length - 1);
      for (const panel of panels) {
        panel.classList.add('deck-panel');
        panel.tabIndex = -1;
        panel.inert = true;
      }
      const separateBoard = matchMedia('(orientation:portrait), (max-width:900px)');
      const game = about.querySelector('.bio-game');
      const mosaic = about.querySelector('.bio-mosaic');
      let resumeBoard = false;
      game.addEventListener('click',()=>{resumeBoard=true;},{signal});
      chess.prepend(game);
      arrangeBoard = () => {
        const split = separateBoard.matches;
        if (split === panels.includes(chess)) return false;
        const current = panels[active];
        if (split) {
          panels.splice(panels.indexOf(end),0,chess);
          chess.prepend(game);
        } else {
          resumeBoard = current===chess;
          mosaic.append(game);
          panels.splice(panels.indexOf(chess),1);
        }
        scene.style.setProperty('--steps',panels.length-1);
        const destination = split ? chess : about;
        if (current===chess || (current===about && split && resumeBoard)) {
          current.classList.remove('deck-current','deck-built');
          current.inert = true;
          destination.classList.add('deck-current');
          destination.inert = false;
          active = panels.indexOf(destination);
        } else {
          active = panels.indexOf(current);
        }
        return true;
      };
      const aboutButton = document.createElement('button');
      aboutButton.className = 'deck-next';
      aboutButton.dataset.section = 'bio';
      aboutButton.textContent = {en:'About me',es:'Sobre mí',pt:'Sobre mim'}[lang] + ' ↓';
      experience.append(aboutButton);
      function visit(index, focus = true) {
        // Move the native scroll cursor to the middle of the scene's hold.
        window.scrollTo({top:distance+index*stride,behavior:'instant'});
        progress = 1;
        paint();
        if (focus) panels[index].focus({preventScroll:true});
      }
      restorePanel = id => {
        const index=panels.findIndex(panel=>panel.id===id);
        if(index<1)return;
        // A restored spread must be at its final geometry before measuring the artwork.
        visit(index);
        const panel=panels[index];
        panel.classList.remove('deck-built');
        panel.getAnimations().forEach(animation=>animation.finish());
      };
      stage.addEventListener('click',event=>{
        const button = event.target.closest('[data-section]');
        if (!button) return;
        event.stopPropagation();
        if (button.dataset.section==='intro') {
          returnHome();
          return;
        }
        const index = panels.findIndex(panel=>panel.id===button.dataset.section);
        if (index>0) visit(index);
      },{signal});
      window.addEventListener('keydown',event=>{
        if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey ||
            event.target.closest('input, textarea, dialog, #cookie-panel, [contenteditable]')) return;
        const step = {ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[event.key];
        if (!step || active<0 || active+step<0 || active+step>=panels.length) return;
        event.preventDefault();
        if (!event.repeat) visit(active+step);
      },{signal});
    }
    // Keep the outgoing artwork intact while its parent fades. A quick
    // reversal can then resume the same animation instead of replaying it.
    stage.addEventListener('transitionend',event=>{
      const panel = event.target;
      if (event.propertyName==='opacity' && panel.matches('.deck-panel:not(.deck-current)')) {
        panel.classList.remove('deck-built');
      }
    },{signal});
    function syncPanels(done) {
      if (!folio) {
        cover.inert = !done;
        return;
      }
      const position = (scrollY-distance)/stride;
      // A small dead band absorbs finger jitter at a scene boundary.
      const anchor = restoring ? previous : active;
      const hold = anchor >= 0 && Math.abs(position-anchor) < .56;
      const index = done ? (hold ? anchor : Math.max(0,Math.min(panels.length-1,Math.round(position)))) : -1;
      if (index===active) return;
      // Only fade the cover on the way back from projects. On the way
      // in, its opacity is driven continuously by the intro progress.
      stage.classList.toggle('deck-return',index===0 && active>0);
      stage.classList.toggle('deck-open',index>0);
      document.body.classList.toggle('thinking',!!panels[index]?.classList.contains('thought'));
      panels.forEach((panel,i)=>{
        // A fling can leave a panel before its opacity delay expires.
        // In that case there's no transitionend to clean up the artwork.
        if (i!==index && i!==active) panel.classList.remove('deck-built');
        if (i===index && i>0 && !restoring && !reduce.matches && !panel.classList.contains('deck-built')) {
          panel.style.setProperty('--direction',i<active ? -1 : 1);
          panel.classList.add('deck-built');
        }
        panel.classList.toggle('deck-current',i===index);
        panel.inert = i!==index;
      });
      active = index;
      restoring = false;
    }
    skip.textContent = copy[lang].skip;
    const [stem, petals] = mark.children;
    const grid = scene.querySelector('.petalo-grid');
    const card = scene.querySelector('.petalo-card');
    const mobile = matchMedia('(max-width:760px)');
    // Anchor all rules to the same square. Reuse them when mobile chrome resizes.
    function alignGrid() {
      const columns = mobile.matches ? 4 : 3;
      const size = card.offsetWidth;
      const step = size/columns;
      let index = 0;
      for (const vertical of [true,false]) {
        const offset = ((vertical ? stage.clientWidth : stage.clientHeight)-size)/2;
        const extra = Math.max(0,Math.floor(offset/step));
        for (let i=-extra; i<=columns+extra; i++) {
          const rule = grid.children[index++] || grid.appendChild(document.createElement('i'));
          const pos = Math.round(offset+i*step);
          const delay = Math.abs(i-columns/2)*45 + (vertical ? 0 : 95);
          const origin = i%2 ? '0% 0%' : '100% 100%';
          rule.style.setProperty('--x',vertical ? pos+'px' : '0');
          rule.style.setProperty('--y',vertical ? '0' : pos+'px');
          rule.style.setProperty('--w',vertical ? '1px' : '100%');
          rule.style.setProperty('--h',vertical ? '100%' : '1px');
          rule.style.setProperty('--start',vertical ? 'scaleY(0)' : 'scaleX(0)');
          rule.style.setProperty('--delay',delay+'ms');
          rule.style.setProperty('--origin',origin);
        }
      }
      while (grid.childElementCount > index) grid.lastChild.remove();
    }
    if (!opened && scrollY === 0 && !reduce.matches) {
      stage.classList.add('petalo-enter');
      opened = true;
    }
    let distance, dx, dy, scale, frame, progress, lastTime, lastShape, measuredReduce;
    function measure() {
      const changedBoard = arrangeBoard?.();
      const oldStride = stride;
      const oldDistance = distance;
      // The visible stage follows the mobile toolbar. Only the stable
      // scroll track determines the distance between panels.
      const track = scene.offsetHeight-stage.offsetHeight;
      const styles = getComputedStyle(scene);
      const intro = Number(styles.getPropertyValue('--intro-length'));
      const step = Number(styles.getPropertyValue('--panel-length'));
      stride = folio ? track/(panels.length-1+intro/step) : stage.clientHeight*.76;
      distance = Math.max(0,track-stride*(panels.length-1));
      measuredReduce = reduce.matches;
      if (measuredReduce) distance = 0;
      if (folio) placeStops();
      if (folio && !oldStride) {
        window.scrollTo({top:startY,behavior:'instant'});
      } else if (folio && oldStride && (changedBoard || Math.abs(oldStride-stride)>1 || Math.abs(distance-oldDistance)>1)) {
        const position = active >= 0 ? distance+active*stride : progress*distance;
        window.scrollTo({top:position,behavior:'instant'});
      }
      const target = brand.getBoundingClientRect();
      dx = target.left + target.width / 2 - stage.clientWidth / 2;
      dy = target.top + target.height / 2 - stage.clientHeight / 2;
      scale = target.width / mark.clientWidth;
      alignGrid();
      if (progress === undefined || reduce.matches) progress = targetProgress();
      paint();
      schedule();
    }
    const targetProgress = () => distance > 0 ? clamp(scrollY / distance) : 1;
    function paint() {
      const between = (a,b) => {
        const x = clamp((progress-a)/(b-a));
        return x*x*(3-2*x);
      };
      const dock = between(.746,.975);
      const done = progress >= .975;
      const reading = !folio && done && scrollY > distance + 8;
      document.body.classList.toggle('petalo-docked', done);
      document.body.classList.toggle('intro-ending', progress >= .75);
      document.body.classList.toggle('petalo-reading', reading);
      syncPanels(done);
      next.disabled = done;
      const set = (key,value) => stage.style.setProperty('--'+key,value);
      set('idea',between(.10,.255));
      set('hello',1-between(.105,.182));
      set('message',between(.168,.253)*(1-between(.355,.445)));
      set('blue',between(.37,.49));
      set('away',between(.734,.875));
      set('cover',between(.876,.987));
      skip.style.opacity = 1-between(.78,.89);
      skip.inert = progress >= .89;
      const lift = between(.746,.944);
      mark.style.transform = `translate(${dx*dock}px,${dy*lift}px) scale(${1-(1-scale)*lift})`;
      const rise = between(.426,.535);
      stem.style.opacity = rise;
      stem.style.transform = `scale(${.82+.18*rise})`;
      const open = between(.49,.62);
      petals.style.opacity = between(.49,.553);
      petals.style.transform = `scale(${.58+.42*open})`;
      const shape = clamp((progress-.49)/.195);
      if (shape !== lastShape) {
        petals.setAttribute('d',bloom(between(.49,.59),between(.525,.635),between(.558,.685)));
        lastShape = shape;
      }
    }
    // Ease the artwork only. The browser owns touch, momentum and scrolling.
    function tick(now) {
      frame = 0;
      // Changing motion preferences can clamp scrollY before ResizeObserver runs.
      // Recalculate the scene offsets while we still have the previous active index.
      if (reduce.matches !== measuredReduce) return measure();
      const target = targetProgress();
      if (folio && target===1 && progress===1) {
        syncPanels(true);
        lastTime = undefined;
        return;
      }
      const dt = lastTime == null ? 16 : Math.min(48,now-lastTime);
      lastTime = now;
      const delta = target-progress;
      const settle = reduce.matches || Math.abs(delta)<.0003;
      // Catch up during a fast fling before the sticky panel leaves the viewport.
      const lag = 78 / (1 + Math.abs(delta)*6);
      progress = settle ? target : progress + delta*(1-Math.exp(-dt/lag));
      if (progress === 1 && target === 1 && document.body.classList.contains('petalo-reading')
          && scrollY > distance + 8) return;
      paint();
      if (!settle) schedule();
      else lastTime = undefined;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function jump(to, instant) {
      window.scrollTo({top: Math.round(to*distance),behavior:instant || reduce.matches?'instant':'smooth'});
      if (instant) {
        progress = to;
        paint();
        cover.querySelector('h1').focus({preventScroll:true});
      }
    }
    let cancelReturn;
    function returnHome() {
      if (cancelReturn) return;
      const focusStart = () => {
        window.scrollTo({top:0,behavior:'instant'});
        progress = targetProgress();
        paint();
        (reduce.matches ? cover.querySelector('h1') : skip).focus({preventScroll:true});
      };
      if (reduce.matches) return focusStart();
      const overlay = document.createElement('div');
      overlay.className = 'return-signature';
      overlay.setAttribute('aria-hidden','true');
      overlay.innerHTML = '<div></div><img alt="" src="assets/petalo-lime.svg">';
      stage.append(overlay);
      const square = overlay.firstElementChild;
      const logo = overlay.lastElementChild;
      const origin = brand.getBoundingClientRect();
      const side = square.offsetWidth*.65;
      const x = origin.left + origin.width/2 - stage.clientWidth/2;
      const y = origin.top + origin.height/2 - stage.clientHeight/2;
      const motion = {duration:640,easing:'cubic-bezier(.5,0,.2,1)',fill:'both'};
      const controls = new AbortController();
      const finish = () => {
        controls.abort();
        overlay.remove();
        document.body.classList.remove('returning');
        cancelReturn = null;
      };
      const interrupt = () => { finish(); focusStart(); };
      cancelReturn = finish;
      for (const type of ['wheel','touchstart','keydown','pointerdown']) {
        window.addEventListener(type,interrupt,{once:true,passive:true,signal:controls.signal});
      }
      reduce.addEventListener('change',interrupt,{signal:controls.signal});
      document.body.classList.add('returning');
      overlay.animate([{opacity:0},{opacity:1}],{duration:240,fill:'backwards'});
      square.animate([{transform:'scale(.05)',opacity:0},{transform:'scale(1)',opacity:1}],motion);
      const travel = logo.animate([
        {transform:'translate('+x+'px,'+y+'px) scale('+origin.width/side+')',filter:'brightness(.15)'},
        {transform:'none',filter:'none'}
      ],motion);
      travel.onfinish = () => {
        if (controls.signal.aborted) return;
        focusStart();
        const fade = overlay.animate([{opacity:1},{opacity:0}],{delay:580,duration:480,easing:'ease-in-out',fill:'forwards'});
        fade.onfinish = finish;
      };
    }
    next.addEventListener('click',()=>jump(introStops.find(x=>x>progress+.025) ?? 1),{signal});
    skip.addEventListener('click',()=>jump(1,true),{signal});
    brand.addEventListener('click',event=>{
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      if (panels[active]?.id==='connect') return returnHome();
      jump(0, false);
    },{signal});
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(scene);
    observer.observe(card);
    reduce.addEventListener('change',measure,{signal});
    window.addEventListener('scroll',schedule,{passive:true,signal});
    window.addEventListener('resize',measure,{signal});
    measure();
    dispose = () => {
      cancelReturn?.();
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.body.classList.remove('petalo-docked','petalo-reading','thinking','intro-ending');
      return active;
    };
  }
  return {html,mount,restore:id=>restorePanel?.(id)};
})();
