/* v6 · interações da moldura: código do slide (S-xx), botão de avançar, luz no cursor,
   inclinação leve do painel e dock de capítulos. Não mexe no conteúdo dos slides. */
(function(){
  var estatico = document.documentElement.classList.contains('estatico');
  var sts = [].slice.call(document.querySelectorAll('.st'));
  var vis = sts.filter(function(s){ return !s.dataset.pula && s.querySelector('.pg'); });
  function avancar(){ document.dispatchEvent(new KeyboardEvent('keydown', {key:'ArrowRight', bubbles:true})); }

  vis.forEach(function(st, i){
    var pg = st.querySelector('.pg');
    // luz que segue o cursor (primeiro filho: fica atrás do conteúdo)
    var spot = document.createElement('div'); spot.className = 'spot'; pg.insertBefore(spot, pg.firstChild);
    // código do slide na barra superior
    var folio = pg.querySelector('.folio');
    if (folio){
      var img = folio.querySelector('img'), esq = document.createElement('div'); esq.className = 'esq';
      if (img){ folio.insertBefore(esq, img); esq.appendChild(img); } else folio.insertBefore(esq, folio.firstChild);
      var sx = document.createElement('span'); sx.className = 'sx'; sx.innerHTML = '<i></i>S-' + String(i+1).padStart(2,'0'); esq.appendChild(sx);
    }
    // botão de avançar (menos nos vídeos de tela cheia e no último)
    if (!/^(abertura|resumo|assinatura)$/.test(st.id) && i < vis.length - 1){
      var b = document.createElement('div'); b.className = 'prox'; b.textContent = '→'; b.title = 'Avançar';
      b.addEventListener('click', function(ev){ ev.stopPropagation(); avancar(); });
      pg.appendChild(b);
    }
  });

  // dock de capítulos
  var CAP = [['abertura','Abertura'],['pedido','Pedido'],['mural','Diagnóstico'],['conceito','Conceito'],['cor','Sistema'],['m1','Modelos'],
             ['video','Vídeo'],['ideias','Ideias'],['implantar','Implantar'],['resumo','2027']];
  var ordem = sts.map(function(s){ return s.id; });
  var dock = document.createElement('nav'); dock.id = 'dock';
  CAP.forEach(function(c){ if (ordem.indexOf(c[0]) < 0) return; var a = document.createElement('a'); a.href = '#' + c[0]; a.textContent = c[1]; a.dataset.id = c[0];
    a.addEventListener('click', function(ev){ ev.stopPropagation(); }); dock.appendChild(a); });
  document.body.appendChild(dock);
  var lua = document.createElement('div'); lua.id = 'lua'; document.body.insertBefore(lua, document.body.firstChild);
  function marcar(){ var id = location.hash.slice(1), k = ordem.indexOf(id), cap = null;
    CAP.forEach(function(c){ var j = ordem.indexOf(c[0]); if (j >= 0 && j <= k) cap = c[0]; });
    if (id === 'fim' || id === 'assinatura') cap = 'resumo';
    [].forEach.call(dock.children, function(a){ a.classList.toggle('on', a.dataset.id === cap); }); }
  addEventListener('hashchange', marcar); setInterval(marcar, 600); marcar();

  if (estatico) return;
  // luz no cursor + inclinação leve do painel ativo
  var alvo = null, raf = null, mx = .5, my = .5;
  addEventListener("mousemove", function(e){ document.body.classList.toggle("mostra-dock", e.clientY > innerHeight - 110); });
  addEventListener('mousemove', function(e){
    mx = e.clientX / innerWidth; my = e.clientY / innerHeight;
    if (raf) return;
    raf = requestAnimationFrame(function(){ raf = null;
      var st = document.querySelector('.st.on'); if (!st) return; var pg = st.querySelector('.pg'); if (!pg) return;
      if (alvo && alvo !== pg) alvo.style.transform = '';
      alvo = pg;
      var r = pg.getBoundingClientRect(), sp = pg.querySelector('.spot');
      if (sp && r.width){ sp.style.setProperty('--mx', ((mx*innerWidth - r.left)/r.width*100)+'%'); sp.style.setProperty('--my', ((my*innerHeight - r.top)/r.height*100)+'%'); }
      if (document.body.classList.contains('visao')) { pg.style.transform = ''; return; }
      pg.style.transform = 'perspective(2400px) rotateX(' + ((.5-my)*3.2).toFixed(2) + 'deg) rotateY(' + ((mx-.5)*4.4).toFixed(2) + 'deg)';
    });
  });
  addEventListener('mouseleave', function(){ if (alvo) alvo.style.transform = ''; });
})();

/* ver as páginas dos carrosséis em tela cheia: clique abre; ← → passam; Esc ou clique fora fecha */
(function(){
  var ov = document.createElement('div'); ov.id = 'zoomcar';
  ov.innerHTML = '<button class="zc-ant" aria-label="Anterior">‹</button><img alt=""><button class="zc-prox" aria-label="Próxima">›</button><div class="zc-n"></div><div class="zc-x">Esc para fechar</div>';
  document.body.appendChild(ov);
  var im = ov.querySelector('img'), lista = [], k = 0;
  function mostra(){ im.src = lista[k].src; ov.querySelector('.zc-n').textContent = (k+1) + ' / ' + lista.length; }
  function abre(imgs, i){ lista = imgs; k = i; mostra(); ov.classList.add('on'); }
  function fecha(){ ov.classList.remove('on'); }
  document.querySelectorAll('.grade-car').forEach(function(g){
    var imgs = [].slice.call(g.querySelectorAll('img'));
    imgs.forEach(function(el, i){ el.addEventListener('click', function(ev){ ev.stopPropagation(); abre(imgs, i); }); });
  });
  ov.addEventListener('click', function(ev){ ev.stopPropagation(); if (ev.target === ov || ev.target.classList.contains('zc-x')) fecha(); });
  ov.querySelector('.zc-ant').addEventListener('click', function(ev){ ev.stopPropagation(); k = (k - 1 + lista.length) % lista.length; mostra(); });
  ov.querySelector('.zc-prox').addEventListener('click', function(ev){ ev.stopPropagation(); k = (k + 1) % lista.length; mostra(); });
  document.addEventListener('keydown', function(e){
    if (!ov.classList.contains('on')) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (e.key === 'Escape') fecha(); else if (e.key === 'ArrowRight') { k = (k + 1) % lista.length; mostra(); } else if (e.key === 'ArrowLeft') { k = (k - 1 + lista.length) % lista.length; mostra(); }
  }, true);
})();
