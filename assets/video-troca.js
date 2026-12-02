/* v8 · Página de vídeo (13 · Vídeo): o vídeo do Thiago em destaque, as miniaturas trocam o vídeo principal
   e a ficha ao lado; botões de pausar, som e tela cheia. Todos os cliques param aqui (não avançam o deck). */
(function(){
  var pg = document.querySelector('.vt'); if (!pg) return;
  var v = document.getElementById('vt-player'), barra = pg.querySelector('.vt-barra i');
  var bPlay = pg.querySelector('[data-acao="play"]'), bSom = pg.querySelector('[data-acao="som"]'), bTela = pg.querySelector('[data-acao="tela"]');
  function para(e){ e.stopPropagation(); }
  ['click','pointerdown','mousedown','wheel'].forEach(function(t){ pg.querySelector('.vt-tela').addEventListener(t, para); pg.querySelector('.vt-lista').addEventListener(t, para); });
  function rotulos(){ bPlay.textContent = v.paused ? '▶ Tocar' : '❚❚ Pausar'; bSom.textContent = v.muted ? '♪ Ligar som' : '♪ Som ligado'; }
  function tocar(){ var p = v.play(); if (p && p.catch) p.catch(function(){}); }
  bPlay.addEventListener('click', function(){ if (!v.getAttribute('src')) v.src = v.dataset.src; v.paused ? tocar() : v.pause(); rotulos(); });
  bSom.addEventListener('click', function(){ v.muted = !v.muted; if (!v.muted) v.volume = 1; if (v.paused) tocar(); rotulos(); });
  bTela.addEventListener('click', function(){ var alvo = v; (alvo.requestFullscreen || alvo.webkitRequestFullscreen || function(){}).call(alvo); });
  v.addEventListener('click', function(){ v.paused ? tocar() : v.pause(); rotulos(); });
  v.addEventListener('play', rotulos); v.addEventListener('pause', rotulos); v.addEventListener('volumechange', rotulos);
  v.addEventListener('timeupdate', function(){ if (v.duration) barra.style.width = (100 * v.currentTime / v.duration).toFixed(2) + '%'; });
  pg.querySelector('.vt-barra').addEventListener('click', function(e){ var r = this.getBoundingClientRect(); if (v.duration) v.currentTime = v.duration * (e.clientX - r.left) / r.width; });
  [].forEach.call(pg.querySelectorAll('.vt-mini'), function(m){
    m.addEventListener('click', function(){
      var k = m.dataset.k, som = !v.muted;
      [].forEach.call(pg.querySelectorAll('.vt-mini'), function(x){ x.classList.toggle('on', x === m); });
      [].forEach.call(pg.querySelectorAll('.vt-info'), function(x){ x.classList.toggle('on', x.dataset.k === k); });
      v.dataset.src = m.dataset.video; v.poster = m.dataset.poster; v.src = m.dataset.video; v.muted = !som; barra.style.width = 0;
      tocar(); rotulos();
    });
  });
  // ao sair da página, o deck pausa o vídeo; o som volta a começar desligado
  var st = pg.closest('.st');
  new MutationObserver(function(){ if (!st.classList.contains('on')){ v.muted = true; rotulos(); } }).observe(st, {attributes: true, attributeFilter: ['class']});
  rotulos();
})();
