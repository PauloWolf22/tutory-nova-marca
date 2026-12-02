/* v8 · Assinatura: o cérebro da logo em nuvem de pontos 3D, interativo.
   Estágios (em loop): 01 esfera → 02 órbita → 03 cérebro → 04 logo oficial.
   O mouse gira o objeto em 3D. Só anima com a estação ativa; no ?static fica a logo parada. */
(function(){
  var st = document.getElementById('assinatura'); if (!st) return;
  if (document.documentElement.classList.contains('estatico')) return;
  var pg = st.querySelector('.pg'), logoImg = st.querySelector('.assi-logo');
  var cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.className = 'cerebro3d';
  cv.style.cssText = 'position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:1;pointer-events:none';
  pg.insertBefore(cv, pg.firstChild);
  var g = cv.getContext('2d');
  var CX = 960, CY = 370;                 // centro do objeto
  var LOGO_H = 140;                      // altura da logo oficial no fim
  var etapas = st.querySelector('.etapas');

  var img = new Image(); img.src = 'assets/06_BRANCO_03.png';
  img.onload = function(){
    // 1) amostra o símbolo (x 0..396 da logo) e calcula o "volume" pela distância até a borda
    var W0 = 396, H0 = img.height, passo = 5;
    var oc = document.createElement('canvas'); oc.width = W0; oc.height = H0; var og = oc.getContext('2d'); og.drawImage(img, 0, 0);
    var dados = og.getImageData(0, 0, W0, H0).data;
    var gw = Math.ceil(W0 / passo), gh = Math.ceil(H0 / passo), dentro = new Uint8Array(gw * gh);
    for (var y = 0; y < gh; y++) for (var x = 0; x < gw; x++){ var i = ((y * passo) * W0 + x * passo) * 4 + 3; dentro[y * gw + x] = dados[i] > 110 ? 1 : 0; }
    var dist = new Float32Array(gw * gh); // distância (em células) até o fora, por varredura simples
    for (var k = 0; k < gw * gh; k++) dist[k] = dentro[k] ? 1e9 : 0;
    for (var it = 0; it < 2; it++){
      for (y = 0; y < gh; y++) for (x = 0; x < gw; x++){ k = y * gw + x; if (!dentro[k]) continue; var m = dist[k];
        if (x > 0) m = Math.min(m, dist[k-1] + 1); if (y > 0) m = Math.min(m, dist[k-gw] + 1); if (x > 0 && y > 0) m = Math.min(m, dist[k-gw-1] + 1.41); if (x < gw-1 && y > 0) m = Math.min(m, dist[k-gw+1] + 1.41); dist[k] = m; }
      for (y = gh-1; y >= 0; y--) for (x = gw-1; x >= 0; x--){ k = y * gw + x; if (!dentro[k]) continue; m = dist[k];
        if (x < gw-1) m = Math.min(m, dist[k+1] + 1); if (y < gh-1) m = Math.min(m, dist[k+gw] + 1); if (x < gw-1 && y < gh-1) m = Math.min(m, dist[k+gw+1] + 1.41); if (x > 0 && y < gh-1) m = Math.min(m, dist[k+gw-1] + 1.41); dist[k] = m; }
    }
    var maxd = 1; for (k = 0; k < gw * gh; k++) if (dentro[k] && dist[k] > maxd) maxd = dist[k];
    var B = [];   // pontos do cérebro (coordenadas da logo, em px da imagem) + profundidade
    for (y = 0; y < gh; y++) for (x = 0; x < gw; x++){ k = y * gw + x; if (!dentro[k]) continue;
      var fz = Math.sqrt(dist[k] / maxd);
      B.push({x: x * passo, y: y * passo, z: fz}); B.push({x: x * passo, y: y * passo, z: -fz});
    }
    montar(B, W0, H0);
  };

  var P = [], N = 0, t0 = 0, rodando = false, yaw = 0, pitch = 0, alvoYaw = 0, alvoPitch = 0, giro = 0;
  function rnd(s){ var x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); }
  function montar(B, W0, H0){
    N = B.length;
    var escB = 520 / H0, prof = 64;                         // cérebro grande no estágio 3
    var escL = LOGO_H / img.height, larguraLogo = img.width * escL, esqLogo = CX - larguraLogo / 2, topoLogo = CY - LOGO_H / 2;
    for (var i = 0; i < N; i++){
      var b = B[i], u = (i + .5) / N, phi = Math.acos(1 - 2 * u), th = Math.PI * (1 + Math.sqrt(5)) * i;
      P.push({
        s: [Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)],          // esfera unitária
        o: (function(){ var a = rnd(i + 3) * 6.283, r = .25 + Math.pow(rnd(i + 7), .7) * .95; return [Math.cos(a) * r, (rnd(i + 11) - .5) * .06, Math.sin(a) * r]; })(), // órbita
        b: [(b.x - W0 / 2) * escB, (b.y - H0 / 2) * escB, b.z * prof],                            // cérebro 3D
        l: [esqLogo + b.x * escL - CX, topoLogo + b.y * escL - CY, 0],                             // posição final na logo oficial
        d: rnd(i + 19) * .35,                                                                       // atraso individual (morfose orgânica)
        k: rnd(i + 23)
      });
    }
    pg.addEventListener('pointermove', function(e){ var r = pg.getBoundingClientRect(); var mx = (e.clientX - r.left) / r.width - .5, my = (e.clientY - r.top) / r.height - .5;
      alvoYaw = mx * 1.6; alvoPitch = -my * 1.0; });
    pg.addEventListener('pointerleave', function(){ alvoYaw = 0; alvoPitch = 0; });
    var obs = new MutationObserver(function(){ var on = st.classList.contains('on'); if (on && !rodando){ rodando = true; t0 = performance.now(); requestAnimationFrame(quadro); } if (!on) rodando = false; });
    obs.observe(st, {attributes: true, attributeFilter: ['class']});
    if (st.classList.contains('on')){ rodando = true; t0 = performance.now(); requestAnimationFrame(quadro); }
  }

  var CICLO = 17, DESLOC = parseFloat((location.search.match(/c3dt=([\d.]+)/) || [])[1]) || 0; // ?c3dt=9 só para conferir um estágio
  function ease(x){ x = Math.max(0, Math.min(1, x)); return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3)/2; }
  function mix(a, b, f){ return [a[0] + (b[0]-a[0]) * f, a[1] + (b[1]-a[1]) * f, a[2] + (b[2]-a[2]) * f]; }
  function quadro(agora){
    if (!rodando) return;
    var t = ((agora - t0) / 1000 + DESLOC) % CICLO;
    // pesos de cada estágio (com sobreposição suave)
    var e2 = t < 3 ? 0 : t < 5.5 ? (t - 3) / 2.5 : 1,          // esfera → órbita
        e3 = t < 6.2 ? 0 : t < 9 ? (t - 6.2) / 2.8 : 1,          // órbita → cérebro
        e4 = t < 11.5 ? 0 : t < 13.5 ? (t - 11.5) / 2 : 1,       // cérebro → logo
        sai = t < 16.2 ? 0 : (t - 16.2) / .8;                    // volta à esfera no fim do ciclo
    var estagio = e4 > .5 ? 3 : e3 > .5 ? 2 : e2 > .5 ? 1 : 0;
    if (etapas) [].forEach.call(etapas.children, function(el, i){ el.classList.toggle('on', i === estagio); });
    // rotação automática que desacelera no estágio da logo + mouse
    giro += (1 - ease(e4)) * .006;
    yaw += (alvoYaw - yaw) * .06; pitch += (alvoPitch - pitch) * .06;
    var ry = giro + yaw * (1 - .55 * ease(e4)), rx = .32 * (1 - ease(e4)) + pitch * (1 - .55 * ease(e4));
    var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    g.clearRect(0, 0, 1920, 1080);
    var tt = agora / 1000, R = 215, foco = 1100;
    var logoAlfa = ease((t - 12.6) / 1.4) * (1 - ease(sai * 1.2));
    for (var i = 0; i < N; i++){
      var p = P[i], d = p.d;
      // esfera viva (deformada por ondas), como a referência
      var s = p.s, ond = 1 + .16 * Math.sin(3 * s[0] + tt * 1.3) * Math.cos(2.6 * s[1] - tt) + .08 * Math.sin(5 * s[2] + tt * 1.7);
      var A = [s[0] * R * ond, s[1] * R * ond, s[2] * R * ond];
      var O = [p.o[0] * 400, p.o[1] * 400 + Math.sin(tt + p.k * 6) * 4, p.o[2] * 400];
      var f2 = ease((e2 - d * .6) / (1 - d * .6)), f3 = ease((e3 - d * .6) / (1 - d * .6)), f4 = ease((e4 - d * .4) / (1 - d * .4));
      var pos = mix(mix(mix(A, O, f2), p.b, f3), p.l, f4);
      if (sai > 0) pos = mix(pos, A, ease(sai - d * .3));
      // rotação 3D (a logo final fica quase de frente)
      var x = pos[0] * cy + pos[2] * sy, z = -pos[0] * sy + pos[2] * cy, y = pos[1] * cx - z * sx; z = pos[1] * sx + z * cx;
      var esc = foco / (foco + z), px = CX + x * esc, py = CY + y * esc;
      var luz = Math.max(0, Math.min(1, .55 - z / 700));
      var a = (.35 + .6 * luz) * (1 - logoAlfa * .92);
      if (a < .02) continue;
      // cor: azul Tutory → caneta clara → gelo, com um toque violeta nas bordas
      var r = 60 + 140 * luz + 40 * p.k * (1 - f3), gg = 110 + 110 * luz, bb = 255;
      g.fillStyle = 'rgba(' + (r|0) + ',' + (gg|0) + ',' + bb + ',' + a.toFixed(3) + ')';
      var tam = (1.1 + 1.7 * luz) * esc; g.fillRect(px - tam / 2, py - tam / 2, tam, tam);
    }
    if (logoAlfa > 0){ var lw = img.width * LOGO_H / img.height; g.globalAlpha = logoAlfa; g.drawImage(img, CX - lw / 2, CY - LOGO_H / 2, lw, LOGO_H); g.globalAlpha = 1; }
    requestAnimationFrame(quadro);
  }
  st.classList.add('c3d');
})();
