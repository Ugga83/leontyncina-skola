/* Ayřin svět: bouda, cesta, tlapky, poklady, herna a adventní kalendář na jedné obrazovce, aby byl úvod jednoduchý. */
(function(){
'use strict';
const A = window.App, $ = s => document.querySelector(s);
const panel = $('#hub .rewpanel'); if (!panel) return;
const SAY = 'Vítej v mém světě! Haf!';
document.getElementById('end').insertAdjacentHTML('beforebegin', `
<section id="world" class="screen scroll">
  <div class="top"><button class="round-btn" data-back aria-label="Zpět">⬅️</button><h1 class="subh">Ayřin svět</h1></div>
  <div class="hero"><div class="owl"></div><div class="bubble">Kam půjdeme?</div></div>
</section>`);
$('#world').appendChild(panel);
$('#hub .hubtiles').insertAdjacentHTML('afterend',
  '<button class="advcard worldcard" id="worldCard">🏡 <b>Ayřin svět</b><span id="worldTxt"></span></button>');
const render = () => { $('#worldTxt').textContent = 'bouda, cesta, hry · ⭐ ' + A.store.get('wallet', 0); };
$('#worldCard').addEventListener('click', ()=>{ A.sfx.tap(); A.go('world'); if (A.rewards) A.rewards.renderHub(); A.speak(SAY); });
A.onLeave(id=>{ if (id === 'hub') setTimeout(render, 0); });
A.phraseSources.push(()=>[SAY]);
render();
})();
