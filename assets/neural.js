/* v7 · Transição "ligações neurais" em parallax.
   Uma rede de neurônios em 3 camadas de profundidade acompanha a câmera do deck:
   - #neural-fundo (atrás dos slides): sempre visível, respira devagar;
   - #neural-voo (por cima, em "screen"): aparece só durante o voo entre slides;
   - a cada troca de slide, impulsos de luz percorrem as conexões.
   Não roda em ?static nem na impressão. */
(function(){
  if (document.documentElement.classList.contains('estatico')) return;
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cria(id, z){ var c = document.createElement('canvas'); c.id = id; c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:' + z; document.body.appendChild(c); return c; }
  var cF = cria('neural-fundo', 0), cV = cria('neural-voo', 3); cV.style.mixBlendMode = 'screen'; cV.style.opacity = 0;
  var gF = cF.getContext('2d'), gV = cV.getContext('2d'), W = 0, H = 0, DPR = Math.min(2, devicePixelRatio || 1);
  function tam(){ W = innerWidth; H = innerHeight; [cF, cV].forEach(function(c){ c.width = W * DPR; c.height = H * DPR; }); gF.setTransform(DPR,0,0,DPR,0,0); gV.setTransform(DPR,0,0,DPR,0,0); }
  addEventListener('resize', tam); tam();

  // rede: cada camada é um "ladrilho" de TxT que se repete; profundidade define tamanho, brilho e parallax
  var T = 1400, CAM = [ {p:.18, n:70, r:1.1, a:.35, lig:190}, {p:.42, n:60, r:1.7, a:.55, lig:230}, {p:.85, n:36, r:2.6, a:.8, lig:290} ];
  var seed = 7; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  CAM.forEach(function(L){
    L.nos = []; for (var i = 0; i < L.n; i++) L.nos.push({x: rnd()*T, y: rnd()*T, f: rnd()*6.28, v: (.2 + rnd()*.5)});
    L.ar = []; // ligações entre vizinhos próximos (considerando a repetição do ladrilho)
    for (var a = 0; a < L.n; a++) for (var b = a + 1; b < L.n; b++){
      var dx = L.nos[b].x - L.nos[a].x, dy = L.nos[b].y - L.nos[a].y;
      dx -= Math.round(dx / T) * T; dy -= Math.round(dy / T) * T;
      var d = Math.hypot(dx, dy); if (d < L.lig) L.ar.push({a:a, b:b, dx:dx, dy:dy, d:d});
    }
    L.viz = L.nos.map(function(){ return []; }); L.ar.forEach(function(e, k){ L.viz[e.a].push(k); L.viz[e.b].push(k); });
  });

  // câmera: segue a estação ativa com o mesmo tipo de curva do deck
  var cam = {x:0, y:0}, de = {x:0, y:0}, para = {x:0, y:0}, t0 = 0, dur = 1, voando = false;
  function ease(t){ return t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; }
  function alvo(st){ return {x: parseFloat(st.dataset.x) || 0, y: parseFloat(st.dataset.y) || 0}; }
  var pulsos = [];
  function disparar(qtd, forca){
    CAM.forEach(function(L, li){ if (li === 0) return;
      for (var i = 0; i < qtd * (li === 2 ? 1 : 2); i++){
        var k = Math.floor(rnd() * L.ar.length), e = L.ar[k]; if (!e) continue;
        pulsos.push({li: li, e: k, ida: rnd() < .5, t: -rnd() * .35, vel: 1.4 + rnd() * 1.4, saltos: 2 + Math.floor(rnd() * 3), forca: forca});
      }
    });
  }
  var obs = new MutationObserver(function(ms){
    ms.forEach(function(m){ var st = m.target; if (st.classList && st.classList.contains('on') && m.oldValue && m.oldValue.indexOf(' on') < 0 && !/\bon\b/.test(m.oldValue)){
      var p = alvo(st); de = {x: cam.x, y: cam.y}; para = p;
      var dist = Math.hypot(p.x - de.x, p.y - de.y);
      dur = 1200 + Math.min(1500, Math.max(0, Math.log(Math.max(1, dist / 1920 * .9))) * 560); t0 = performance.now(); voando = true;
      disparar(14 + Math.min(30, dist / 400), 1);
    } });
  });
  document.querySelectorAll('.st').forEach(function(st){ obs.observe(st, {attributes:true, attributeFilter:['class'], attributeOldValue:true}); });
  var ini = document.querySelector('.st.on'); if (ini){ var p0 = alvo(ini); cam = {x:p0.x, y:p0.y}; para = p0; }

  var ultimoIdle = 0;
  function quadro(agora){
    var vel = 0;
    if (voando){ var t = Math.min(1, (agora - t0) / dur), e = ease(t);
      var nx = de.x + (para.x - de.x) * e, ny = de.y + (para.y - de.y) * e; vel = Math.hypot(nx - cam.x, ny - cam.y); cam.x = nx; cam.y = ny;
      cV.style.opacity = Math.sin(Math.PI * t) * .85; if (t >= 1){ voando = false; cV.style.opacity = 0; } }
    if (!voando && agora - ultimoIdle > 2600 && !reduz){ ultimoIdle = agora; disparar(2, .55); }
    desenha(gF, agora, .55, false); if (voando) desenha(gV, agora, 1, true);
    requestAnimationFrame(quadro);
  }
  function desenha(g, agora, intens, brilho){
    g.clearRect(0, 0, W, H); var s = W / 1920, tm = agora / 1000;
    CAM.forEach(function(L, li){
      var ox = (-(cam.x * L.p * .55) % T + T) % T, oy = (-(cam.y * L.p * .55) % T + T) % T, k = s * (.7 + L.p * .5);
      var reps = []; for (var rx = -1; rx <= Math.ceil(W / (T * k)); rx++) for (var ry = -1; ry <= Math.ceil(H / (T * k)); ry++) reps.push([rx, ry]);
      g.lineWidth = (brilho ? 1.4 : .9) * (.6 + L.p); g.strokeStyle = 'rgba(122,162,255,' + (L.a * .32 * intens) + ')';
      g.beginPath();
      reps.forEach(function(r){ var bx = (r[0] * T + ox) * k, by = (r[1] * T + oy) * k;
        L.ar.forEach(function(e){ var n = L.nos[e.a], dxo = Math.sin(tm * n.v + n.f) * 6, dyo = Math.cos(tm * n.v * .8 + n.f) * 6;
          var x1 = bx + (n.x + dxo) * k, y1 = by + (n.y + dyo) * k; g.moveTo(x1, y1); g.lineTo(x1 + e.dx * k, y1 + e.dy * k); }); });
      g.stroke();
      g.fillStyle = 'rgba(190,214,255,' + (L.a * .8 * intens) + ')';
      reps.forEach(function(r){ var bx = (r[0] * T + ox) * k, by = (r[1] * T + oy) * k;
        L.nos.forEach(function(n){ var x = bx + (n.x + Math.sin(tm * n.v + n.f) * 6) * k, y = by + (n.y + Math.cos(tm * n.v * .8 + n.f) * 6) * k;
          if (x < -20 || y < -20 || x > W + 20 || y > H + 20) return; var rr = L.r * (.8 + .3 * Math.sin(tm * 1.7 + n.f)) * (brilho ? 1.4 : 1);
          g.beginPath(); g.arc(x, y, rr, 0, 6.29); g.fill(); }); });
      // impulsos: um ponto de luz correndo pela ligação, com rastro
      pulsos.forEach(function(P){ if (P.li !== li || P.t < 0 || P.t > 1) return; var e = L.ar[P.e]; if (!e) return;
        var n = L.nos[e.a], u = P.ida ? P.t : 1 - P.t;
        reps.forEach(function(r){ var bx = (r[0] * T + ox) * k, by = (r[1] * T + oy) * k, x1 = bx + n.x * k, y1 = by + n.y * k;
          var x = x1 + e.dx * k * u, y = y1 + e.dy * k * u; if (x < -40 || y < -40 || x > W + 40 || y > H + 40) return;
          var grd = g.createRadialGradient(x, y, 0, x, y, 14 * k * (1 + L.p));
          grd.addColorStop(0, 'rgba(230,240,255,' + (.95 * P.forca * intens) + ')'); grd.addColorStop(1, 'rgba(122,162,255,0)');
          g.fillStyle = grd; g.beginPath(); g.arc(x, y, 14 * k * (1 + L.p), 0, 6.29); g.fill();
          g.strokeStyle = 'rgba(160,200,255,' + (.6 * P.forca * intens) + ')'; g.lineWidth = 1.6 * (.6 + L.p);
          var u0 = Math.max(0, Math.min(1, P.ida ? P.t - .25 : 1 - P.t + .25));
          g.beginPath(); g.moveTo(x1 + e.dx * k * u0, y1 + e.dy * k * u0); g.lineTo(x, y); g.stroke(); }); });
    });
    if (g === gF){ // avança os impulsos uma vez por quadro (no desenho do fundo)
      var dt = 1 / 60; pulsos.forEach(function(P){ P.t += dt * P.vel;
        if (P.t > 1 && P.saltos > 0){ var L = CAM[P.li], e = L.ar[P.e], no = P.ida ? e.b : e.a, op = L.viz[no].filter(function(k){ return k !== P.e; });
          if (op.length){ var kk = op[Math.floor(rnd() * op.length)], e2 = L.ar[kk]; P.e = kk; P.ida = e2.a === no; P.t = 0; P.saltos--; } } });
      pulsos = pulsos.filter(function(P){ return P.t <= 1; }); }
  }
  requestAnimationFrame(quadro);
})();
