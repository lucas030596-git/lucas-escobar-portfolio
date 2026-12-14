'use strict';

window.Bio = (() => {
  const copy = {
  "en": {
    "heading": "BEYOND\nWORK.",
    "bio": "I live in Medellín. I spend my free time reading, learning Portuguese and playing chess. Sometimes a stray idea turns into a prototype with AI.",
    "city": "Medellín, Colombia",
    "reading": "Reading",
    "portuguese": "Learning Portuguese",
    "turn": "Your move.",
    "question": "White to move. Which rook move is checkmate?",
    "seven": "Re7",
    "eight": "Re8",
    "back": "↑ Experience",
    "contact": "Let’s talk ↓",
    "hint": "Try again. The king is still safe behind its pawns.",
    "mate": "Checkmate! The rook covers the back rank. The pawns block every escape.",
    "again": "Play again",
    "play": "Play chess ↓",
    "returnLabel": "↑ About me",
    "describe": "White king g1, black king g8. Black pawns f7, g7, h7. White rook",
    "move": "Move the rook to"
  },
  "es": {
    "heading": "FUERA DEL\nTRABAJO.",
    "bio": "Vivo en Medellín. En mis ratos libres leo, aprendo portugués y juego al ajedrez. A veces, una idea suelta termina en un prototipo con IA.",
    "city": "Medellín, Colombia",
    "reading": "Lectura",
    "portuguese": "Aprendo portugués",
    "turn": "Te toca.",
    "question": "Juegan blancas. ¿Qué jugada de torre da mate?",
    "seven": "Te7",
    "eight": "Te8",
    "back": "↑ Experiencia",
    "contact": "Hablemos ↓",
    "hint": "Prueba otra vez. Los peones todavía protegen al rey.",
    "mate": "¡Mate! La torre domina la última fila y los peones le cierran la salida al rey.",
    "again": "Jugar de nuevo",
    "play": "Jugar ajedrez ↓",
    "returnLabel": "↑ Sobre mí",
    "describe": "Rey blanco en g1, rey negro en g8. Peones negros en f7, g7 y h7. Torre blanca en",
    "move": "Mover la torre a"
  },
  "pt": {
    "heading": "FORA DO\nTRABALHO.",
    "bio": "Moro em Medellín. No tempo livre, leio, estudo português e jogo xadrez. Às vezes, uma ideia solta vira um protótipo com IA.",
    "city": "Medellín, Colômbia",
    "reading": "Leitura",
    "portuguese": "Aprendo português",
    "turn": "Sua vez.",
    "question": "As brancas jogam. Qual lance de torre dá mate?",
    "seven": "Te7",
    "eight": "Te8",
    "back": "↑ Experiência",
    "contact": "Bora falar ↓",
    "hint": "Tente de novo. Os peões ainda protegem o rei.",
    "mate": "Xeque-mate! A torre domina a última fileira e os peões bloqueiam a saída do rei.",
    "again": "Jogar de novo",
    "play": "Jogar xadrez ↓",
    "returnLabel": "↑ Sobre mim",
    "describe": "Rei branco em g1, rei preto em g8. Peões pretos em f7, g7 e h7. Torre branca em",
    "move": "Mover a torre para"
  }
};
  // The same board moves between the desktop mosaic and the mobile scene.
  let rank = 1;
  const status = c => rank === 8 ? c.mate : rank === 7 ? c.hint : c.question;
  function html(lang) {
    const c = copy[lang];
    const axis = text => [...text].map(v=>`<span>${v}</span>`).join('');
    const actions = (previous,label) => `<div class="bio-actions">
      <button data-section="${previous}">${label}</button>
      <button data-section="connect">${c.contact}</button>
    </div>`;
    return `<section id="bio" aria-labelledby="bio-heading">
      <div class="bio-mosaic">
        <div class="bio-intro"><h2 id="bio-heading">${c.heading}</h2><p>${c.bio}</p></div>
        <img class="bio-portrait" src="assets/lucas.webp" alt="Lucas Escobar">
        <div class="bio-city"><img src="assets/bio/medellin.svg" alt=""><span>${c.city}</span></div>
        <div class="bio-reading"><span>${c.reading}</span><img src="assets/bio/reading.svg" alt=""></div>
        <div class="bio-language"><span>${c.portuguese}</span><b lang="pt-BR">Oi!</b></div>
        <button class="bio-play" data-section="chess">${c.play}</button>
        <div class="bio-game" data-rank="${rank}">
          <h2 id="chess-turn">${c.turn}</h2>
          <div class="chess-board" role="group" aria-label="${c.describe} e${rank}.">
            <div class="chess-files" aria-hidden="true">${axis('abcdefgh')}</div>
            <div class="chess-ranks" aria-hidden="true">${axis('87654321')}</div>
            <div class="chess-rook"></div>
            ${[7,8].map(r=>`<button class="chess-square" data-move="${r}" aria-label="${c.move} e${r}" tabindex="-1"></button>`).join('')}
          </div>
          <p role="status" aria-live="polite" aria-atomic="true">${status(c)}</p>
          <div class="chess-options">
            <button data-move="7" aria-label="${c.seven} · ${c.move} e7">${c.seven}</button>
            <button data-move="8" aria-label="${c.eight} · ${c.move} e8">${c.eight}</button>
            <button data-move="1">${c.again}</button>
          </div>
        </div>
      </div>
      ${actions('experience',c.back)}
    </section>
    <section id="chess" aria-labelledby="chess-turn">${actions('bio',c.returnLabel)}</section>`;
  }

  function bind(stage,lang,signal) {
    const c = copy[lang];
    const game = stage.querySelector('.bio-game');
    const board = game.querySelector('.chess-board');
    const message = game.querySelector('[role=status]');
    const squares = board.querySelectorAll('button');
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    function update() {
      game.dataset.rank = rank;
      board.setAttribute('aria-label',c.describe+' e'+rank+'.');
      squares.forEach(square=>square.disabled=rank===8);
      message.textContent = status(c);
    }
    update();
    game.addEventListener('click',event=>{
      const button = event.target.closest('button[data-move]');
      if (!button) return;
      const next = Number(button.dataset.move);
      if (rank===8 && next!==1) return;
      rank = next;
      update();
      if (!reduced.matches) {
        message.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],
          {duration:180,easing:'ease-in-out'});
      }
      if (rank!==7) {
        const action = rank===8 ? 1 : 7;
        game.querySelector('.chess-options [data-move="'+action+'"]').focus({preventScroll:true});
      }
    },{signal});
  }
  return {html,bind};
})();
