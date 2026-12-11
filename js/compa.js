/* La Brasa de compañía: vive encima de las tarjetas, en todas las pestañas.

   Anclaje: va dentro de la página (posición absoluta en coordenadas del documento), así que al hacer scroll
   se mueve con el propio scroll del sistema, clavada a su tarjeta, sin tirones. Solo se recoloca si su tarjeta
   se mueve por su cuenta (animaciones, desplegables) o cuando decide cambiar de sitio, y eso solo cuando
   el scroll va despacio: con scroll rápido se queda agarrada.

   Físicas: muelles amortiguados para aplastarse, estirarse e inclinarse; saltos balísticos con gravedad
   (la duración sale de la altura); al hacer scroll el cuerpo tiene inercia y rebota, con los pies quietos.

   Movimiento: si su tarjeta se va, baja o sube trepando por el lateral hasta la de al lado, o salta a otra.
   Si una tarjeta ocupa toda la pantalla, se agarra a su lateral y va escalando según bajas.
   Quieta: pasea, se asoma al borde, mira, bota, baila, bosteza. Cuánto y cómo depende de su energía,
   que sale de lo que has dormido o, sin datos de Salud, de las horas que llevas despierto por tu turno. */
var COMPA = (function () {
  var SEL = [".hero", ".aviso", ".consejo", ".card", ".lista", "details.aj", ".meal"];
  var SELV = SEL.map(function (s) { return "#view " + s; }).join(", "), SELP = SEL.join(", ");
  var T = 62, PIE = 15.5;
  var capa, el, pop, fig, rm = false, vivo = false, raf = 0, prox = 0, sondeo = 0;
  var an = { cara: "atenta", pal: "", vel: 1, en: 0.6 }, cara = null, pal = null, tmp = null, tmpHasta = 0;
  var st = { modo: "oculta", perch: null, fx: 0.8, lado: 1, off: 0, x: -400, y: -400, rot: 0, segs: [], seg: null, t0: 0, dest: null, alFinal: null };
  var sq = { x: 0, v: 0, o: 0 }, inc = { x: 0, v: 0, o: 0 }, alto = { x: 0, v: 0, o: 0 };
  var scr = { y: 0, v: 0, mov: -1e9 }, ojo = { x: 0, y: 0, px: null, py: null }, tPrev = 0;

  function now() { return performance.now(); }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function eio(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  function grav() { return 0.0042 * an.vel * an.vel; }

  /* ---------- Geometría ---------- */
  function dr(e) { var r = e.getBoundingClientRect(); return { l: r.left + scrollX, r: r.right + scrollX, t: r.top + scrollY, b: r.bottom + scrollY, w: r.width, vt: r.top, vb: r.bottom }; }
  function banda() {
    var tabs = document.querySelector(".tabs"), br = document.getElementById("barra");
    return { arr: br && br.classList.contains("on") ? br.getBoundingClientRect().bottom : 12, aba: tabs ? tabs.getBoundingClientRect().top - 10 : innerHeight - 90 };
  }
  function enBanda(vt, b) { return vt > b.arr + 40 && vt < b.aba - 24; }
  function anidada(e) { return e.parentElement && e.parentElement.closest(SELP); }
  function todas() { return Array.prototype.filter.call(document.querySelectorAll(SELV), function (e) { return !anidada(e) && e.getBoundingClientRect().width > 120; }); }
  function candidatos(b) { return todas().map(function (e) { return { e: e, d: dr(e) }; }).filter(function (o) { return enBanda(o.d.vt, b); }); }
  function contenedor(b) { var k = null; todas().forEach(function (e) { var r = e.getBoundingClientRect(); if (!k && r.top < b.arr + 60 && r.bottom > b.aba - 40) k = e; }); return k; }
  function margen(d) { return Math.min(26, d.w * 0.1); }
  /* Punto (centro del dibujo) para estar de pie sobre el borde de arriba, a la altura fx (0-1; fuera de eso, hasta las esquinas) */
  function arriba(e, fx) { var d = dr(e), m = margen(d); return { x: d.l + m + (d.w - 2 * m) * fx, y: d.t - PIE + 1.5 }; }
  function fxDeX(e, x) { var d = dr(e), m = margen(d); return (x - d.l - m) / (d.w - 2 * m); }
  function fxEsquina(e, lado) { var d = dr(e), m = margen(d); return lado > 0 ? (d.w - m) / (d.w - 2 * m) : -m / (d.w - 2 * m); }
  function esqX(e, lado) { var d = dr(e); return lado > 0 ? d.r : d.l; }
  /* Agarrada al lateral: el cuerpo pisa el borde (los márgenes de la pantalla no dan para ir por fuera) */
  function ladoX(e, lado) { return esqX(e, lado) - lado * 2; }

  /* ---------- Pintar ---------- */
  function mirar(x, y) { ojo.x = x; ojo.y = y; }
  function pinta() {
    el.style.transform = "translate3d(" + (st.x - T / 2).toFixed(2) + "px," + (st.y - T / 2).toFixed(2) + "px,0) rotate(" + st.rot.toFixed(2) + "deg)";
    var s = cl(sq.x, -0.35, 0.4);
    fig.style.transform = "translateY(" + alto.x.toFixed(2) + "px) rotate(" + inc.x.toFixed(2) + "deg) scale(" + (1 + s * 0.8).toFixed(3) + "," + (1 - s).toFixed(3) + ")";
    if (ojo.x !== ojo.px || ojo.y !== ojo.py) { ojo.px = ojo.x; ojo.py = ojo.y; el.style.setProperty("--mx", ojo.x * 2.4 + "px"); el.style.setProperty("--my", ojo.y * 2.4 + "px"); }
  }
  function ponerCara() {
    var c = tmp && now() < tmpHasta ? tmp : an.cara;
    if (c !== cara || an.pal !== pal) { cara = c; pal = an.pal; fig.innerHTML = BRASA.svg(c, pal); }
  }
  function caraUnRato(c, ms) { tmp = c; tmpHasta = now() + ms; ponerCara(); setTimeout(ponerCara, ms + 30); }

  /* ---------- Muelles ---------- */
  function muelle(m, w, z, dt) { var a = -w * w * (m.x - m.o) - 2 * z * w * m.v; m.v += a * dt; m.x += m.v * dt; }
  function quietos() { return [sq, inc, alto].every(function (m) { return Math.abs(m.x - m.o) < 0.003 && Math.abs(m.v) < 0.0003; }); }

  /* ---------- Movimientos (segmentos que se encadenan) ---------- */
  function mover(segs, dest, alFinal) { st.segs = segs; st.seg = null; st.dest = dest || null; st.alFinal = alFinal || null; st.modo = "mueve"; despierta(); }
  function parar() { st.segs = []; st.seg = null; st.dest = null; st.alFinal = null; sq.o = 0; inc.o = 0; alto.o = 0; }
  function correSegs(t, dt) {
    if (st.dest && !st.dest.isConnected) { parar(); st.modo = "sentada"; st.perch = null; return; }
    if (!st.seg) {
      st.seg = st.segs.shift();
      if (!st.seg) { var f = st.alFinal; st.alFinal = null; st.dest = null; if (st.modo === "mueve") st.modo = "sentada"; if (f) f(); return; }
      st.t0 = t; if (st.seg.ini) st.seg.ini();
    }
    var s = st.seg, u = rm || !(s.dur > 0) ? 1 : cl((t - st.t0) / s.dur, 0, 1);
    s.paso(u, dt);
    if (u >= 1) { if (s.fin) s.fin(); st.seg = null; }
  }
  function quieto(ms, alIni) { return { dur: ms, ini: alIni, paso: function () {} }; }
  function caminar(e, fxB, rapido) {
    var fxA, dir;
    return {
      ini: function () {
        fxA = fxDeX(e, st.x); var d = dr(e);
        this.dur = Math.max(140, Math.abs(fxB - fxA) * (d.w - 2 * margen(d)) / ((rapido ? 0.2 : 0.085) * an.vel));
        dir = fxB > fxA ? 1 : -1; mirar(dir * 3, 0); inc.o = dir * (rapido ? 9 : 6);
      },
      paso: function (u) {
        var fx = lerp(fxA, fxB, eio(u)), p = arriba(e, fx), n = Math.max(1, Math.round(this.dur / 170));
        st.x = p.x; st.y = p.y; st.rot = 0; st.fx = fx;
        alto.x = -Math.abs(Math.sin(u * Math.PI * n)) * 3.2; alto.v = 0;
      },
      fin: function () { inc.o = 0; alto.o = 0; mirar(0, 0); }
    };
  }
  function agacharse(ms) { return { dur: ms, ini: function () { sq.o = 0.2; }, paso: function () {}, fin: function () { sq.o = 0; sq.v -= 0.006; } }; }
  /* Salto balístico: aceleración constante, el punto más alto unos píxeles por encima del más alto de los dos extremos.
     destFn da el destino en vivo (si la tarjeta se mueve mientras vuela, la sigue) */
  function vuelo(destFn, rotDest, alAterrizar) {
    var P0, H;
    return {
      ini: function () {
        var vy0 = st.y - scrollY; if (vy0 < -T) st.y = scrollY - T; if (vy0 > innerHeight + T) st.y = scrollY + innerHeight + T;
        P0 = { x: st.x, y: st.y, r: st.rot }; var p1 = destFn(), D = p1.y - P0.y;
        var h = (40 + Math.min(60, Math.abs(p1.x - P0.x) * 0.15)) * an.vel, A = P0.y - Math.min(P0.y, p1.y) + h, B = 8 * D + 16 * A;
        H = (B + Math.sqrt(Math.max(0, B * B - 64 * D * D))) / 32;
        this.dur = Math.sqrt(8 * H / grav());
        if (H > 120 && an.cara !== "dormida" && an.cara !== "cansada") caraUnRato("sorpresa", this.dur * 0.6);
      },
      paso: function (u) {
        var p1 = destFn(), D = p1.y - P0.y;
        st.x = lerp(P0.x, p1.x, u); st.y = P0.y + D * u - 4 * H * u + 4 * H * u * u; st.rot = lerp(P0.r, rotDest, eio(u));
        var vy = (D - 4 * H + 8 * H * u) / this.dur, vx = (p1.x - P0.x) / this.dur;
        sq.o = -cl(Math.sqrt(vx * vx + vy * vy) * 0.12, 0, 0.22); inc.o = cl(vx * 30, -22, 22);
        mirar(cl(vx * 8, -3, 3), cl(vy * 4, -3, 3)); this.vy = vy;
      },
      fin: function () {
        sq.o = 0; inc.o = 0; mirar(0, 0);
        sq.v += Math.min(0.008, 0.002 + Math.max(0, this.vy) * 0.005);
        if (alAterrizar) alAterrizar();
      }
    };
  }
  function salto(destFn, rotDest, alAterrizar) { return [agacharse(130 / Math.sqrt(an.vel)), vuelo(destFn, rotDest, alAterrizar)]; }
  /* Doblar una esquina: de estar de pie arriba a agarrada al lateral, o al revés */
  function esquina(de, a, rotA, rotB) {
    var A, B;
    return {
      dur: 300 / an.vel,
      ini: function () { A = de(); B = a(); },
      paso: function (u) {
        var s = eio(u), b = a(); B = b;
        st.x = lerp(A.x, B.x, s) + ((rotA || rotB) > 0 ? 1 : -1) * Math.sin(s * Math.PI) * 5;   /* se abre hacia fuera al doblar */
        st.y = lerp(A.y, B.y, s) - Math.sin(s * Math.PI) * 4;
        st.rot = lerp(rotA, rotB, s);
      }
    };
  }
  /* Trepar por el lateral, a tirones de manos (el avance va a pulsos) */
  function trepa(xFn, y0Fn, y1Fn, lado) {
    var y0, y1, n;
    return {
      ini: function () { y0 = y0Fn(); y1 = y1Fn(); var dist = Math.abs(y1 - y0); n = Math.max(2, Math.round(dist / 26)); this.dur = 160 + dist / (0.28 * an.vel); mirar(lado * (y1 > y0 ? 3 : -3), 0); },
      paso: function (u) {
        y1 = y1Fn(); var p = u - Math.sin(2 * Math.PI * n * u) / (2 * Math.PI * n);
        st.x = xFn(u); st.y = lerp(y0, y1, p); st.rot = lado * 90;
        sq.o = -0.07 * Math.sin(2 * Math.PI * n * u); alto.o = -1.5 * Math.abs(Math.sin(Math.PI * n * u));
      },
      fin: function () { sq.o = 0; alto.o = 0; mirar(0, 0); }
    };
  }

  /* ---------- Ir a otro sitio ---------- */
  function ladoPreferido(e) { var d = dr(e); return st.x > d.l + d.w / 2 ? 1 : -1; }
  function aterriza(dest, fx) { return function () { st.perch = dest; st.fx = fx; st.modo = "sentada"; }; }
  function irA(dest, fx, extra) {
    var lado = st.perch && st.perch.isConnected ? ladoPreferido(st.perch) : 1;
    var fin = function () { aterriza(dest, fx)(); if (extra) extra(); };
    if (puedeTrepar(dest, lado)) return mover(caminoTrepando(dest, fx, lado), dest, fin);
    mover(salto(function () { return arriba(dest, fx); }, 0), dest, fin);
  }
  function puedeTrepar(dest, lado) {
    if (rm || !st.perch || !st.perch.isConnected || st.perch === dest || Math.random() > 0.72) return false;
    if (st.modo !== "sentada" && st.modo !== "colgada") return false;
    var a = dr(st.perch), b = dr(dest);
    return Math.abs(esqX(st.perch, lado) - esqX(dest, lado)) < 40 && Math.abs(b.t - a.t) < innerHeight * 0.85;
  }
  function caminoTrepando(dest, fx, lado) {
    var e = st.perch, segs = [], baja = dr(dest).t > dr(e).t, ySide;
    if (st.modo === "sentada") {
      segs.push(caminar(e, fxEsquina(e, lado), true));
      if (baja) {
        segs.push(esquina(function () { return arriba(e, fxEsquina(e, lado)); }, function () { return { x: ladoX(e, lado), y: dr(e).t + 8 }; }, 0, lado * 90));
        ySide = function () { return dr(e).t + 8; };
      } else {
        segs.push(esquina(function () { return arriba(e, fxEsquina(e, lado)); }, function () { return { x: ladoX(dest, lado), y: dr(e).t - PIE - 8 }; }, 0, lado * 90));
        ySide = function () { return dr(e).t - PIE - 8; };
      }
    } else { var y = st.y; ySide = function () { return y; }; }
    var x0 = st.modo === "sentada" ? null : st.x;
    segs.push(trepa(function (u) { return lerp(x0 != null ? x0 : ladoX(e, lado), ladoX(dest, lado), u); }, ySide, function () { return dr(dest).t + 8; }, lado));
    segs.push(esquina(function () { return { x: ladoX(dest, lado), y: dr(dest).t + 8 }; }, function () { return arriba(dest, fxEsquina(dest, lado)); }, lado * 90, 0));
    segs.push(caminar(dest, fx));
    return segs;
  }
  /* Agarrarse al lateral de una tarjeta que ocupa toda la pantalla, a media altura de lo que se ve */
  function colgarse(k) {
    var b = banda(), d = dr(k), lado = st.perch === k ? st.lado || ladoPreferido(k) : (st.x > innerWidth / 2 ? 1 : -1);
    var yObj = function () { var dd = dr(k); return cl(scrollY + (b.arr + b.aba) / 2, dd.t + 30, dd.b - 30); };
    var fin = function () { st.perch = k; st.lado = lado; st.off = st.y - dr(k).t; st.modo = "colgada"; };
    if (st.perch === k && st.perch.isConnected && st.modo === "colgada") {
      var y0 = st.y; return mover([trepa(function () { return ladoX(k, lado); }, function () { return y0; }, yObj, lado)], k, fin);
    }
    if (st.perch === k && st.modo === "sentada" && Math.abs(yObj() - d.t) < innerHeight * 1.3 && !rm) {
      return mover([caminar(k, fxEsquina(k, lado), true),
        esquina(function () { return arriba(k, fxEsquina(k, lado)); }, function () { return { x: ladoX(k, lado), y: dr(k).t + 8 }; }, 0, lado * 90),
        trepa(function () { return ladoX(k, lado); }, function () { return dr(k).t + 8; }, yObj, lado)], k, fin);
    }
    mover(salto(function () { return { x: ladoX(k, lado), y: yObj() }; }, lado * 90), k, fin);
  }

  /* ¿Hace falta cambiar de sitio? Solo con el scroll despacio: con scroll rápido se queda agarrada */
  function decidir(t) {
    if (Math.abs(scr.v) > 0.3 || t - scr.mov < 90) return;
    var b = banda();
    if (st.modo === "sentada" && st.perch && st.perch.isConnected && enBanda(st.perch.getBoundingClientRect().top, b)) return;
    if (st.modo === "colgada" && st.perch && st.perch.isConnected) {
      var vy = st.y - scrollY, c0 = candidatos(b);
      if (vy > b.arr + 50 && vy < b.aba - 50 && !c0.some(function (o) { return o.d.vt > b.arr + 80 && o.d.vt < b.aba - 80; })) return;
    }
    var c = candidatos(b);
    if (c.length) {
      var ref = cl(st.y - scrollY, b.arr + 60, b.aba - 60);
      c.forEach(function (o) { o.p = Math.abs(o.d.vt - ref) + Math.random() * 40; });
      c.sort(function (a, z) { return a.p - z.p; });
      var dest = c[0].e, fx = 0.62 + Math.random() * 0.3;
      if (st.modo === "oculta") return aparecer(dest, fx);
      return irA(dest, fx);
    }
    var k = contenedor(b);
    if (k) { if (st.modo === "oculta") { st.x = ladoX(k, 1); st.y = scrollY + (b.arr + b.aba) / 2; capa.classList.remove("fuera"); } return colgarse(k); }
  }
  function aparecer(dest, fx) {
    st.perch = dest; st.fx = fx; st.modo = "sentada"; var p = arriba(dest, fx); st.x = p.x; st.y = p.y; st.rot = 0;
    capa.classList.remove("fuera"); pinta();
    if (!rm) pop.animate([{ opacity: 0, transform: "translateY(16px) scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 520, easing: "cubic-bezier(.3,1.5,.5,1)" });
  }

  /* ---------- El bucle ---------- */
  function oculta() { return !!document.getElementById("intro") || document.body.classList.contains("con-hoja"); }
  function paso(t) {
    raf = 0; if (!vivo) return;
    if (oculta() || document.hidden) { capa.classList.add("fuera"); clearTimeout(sondeo); sondeo = setTimeout(despierta, 400); tPrev = 0; return; }
    if (st.modo !== "oculta") capa.classList.remove("fuera");
    var dt = tPrev ? cl(t - tPrev, 1, 40) : 16; tPrev = t;
    var dy = scrollY - scr.y; scr.y = scrollY;
    scr.v += (dy / dt - scr.v) * 0.3; if (dy !== 0) scr.mov = t;

    if (st.modo === "mueve") correSegs(t, dt);
    else {
      if (st.modo === "sentada" && st.perch && st.perch.isConnected) {
        var p = arriba(st.perch, st.fx);
        if (Math.abs(p.x - st.x) > 0.3 || Math.abs(p.y - st.y) > 0.3) { st.x = p.x; st.y = p.y; }
        st.rot = 0;
        /* Inercia: al empezar a bajar, el borde la empuja hacia arriba y se aplasta; al subir, se estira. Los pies no se mueven */
        sq.o = cl(scr.v * 0.07, -0.16, 0.16); mirar(0, cl(scr.v * 2, -3, 3));
      } else if (st.modo === "colgada" && st.perch && st.perch.isConnected) {
        var d = dr(st.perch); st.x = ladoX(st.perch, st.lado); st.y = d.t + st.off; st.rot = st.lado * 90;
        inc.o = cl(-scr.v * 6, -14, 14) * st.lado;
      }
      decidir(t);
    }
    muelle(sq, 0.024, 0.2, dt); muelle(inc, 0.016, 0.3, dt); muelle(alto, 0.03, 0.5, dt);
    ponerCara(); pinta();
    if (st.modo === "mueve" || t - scr.mov < 700 || !quietos() || st.modo === "oculta" && t - scr.mov < 3000) raf = requestAnimationFrame(paso);
    else tPrev = 0;
  }
  function despierta() { if (!raf && vivo) raf = requestAnimationFrame(paso); }

  /* ---------- Vida cuando nadie la mira ---------- */
  function sentadaLibre() { return vivo && !rm && !document.hidden && !oculta() && st.modo === "sentada" && st.perch && st.perch.isConnected && now() - scr.mov > 1500; }
  function bote(h) {
    var g = grav();
    return { dur: Math.sqrt(8 * h / g), paso: function (u) { alto.x = -4 * h * u * (1 - u); alto.v = 0; alto.o = 0; sq.o = -0.12 * Math.sin(Math.PI * u); },
      fin: function () { alto.x = 0; sq.o = 0; sq.v += 0.005; } };
  }
  function pasear(max) {
    var a = cl(st.fx + (Math.random() < 0.5 ? -1 : 1) * (0.12 + Math.random() * max), 0.05, 0.95);
    mover([caminar(st.perch, a)], st.perch);
  }
  function mirarAlrededor() {
    var l = Math.random() < 0.5 ? -1 : 1; mirar(l * 3, 0); despierta();
    setTimeout(function () { mirar(-l * 3, 1); despierta(); }, 800);
    setTimeout(function () { mirar(0, 0); despierta(); }, 1700);
  }
  function asomarse() {
    var l = st.fx > 0.5 ? 1 : -1, vuelta = st.fx;
    mover([caminar(st.perch, l > 0 ? 0.99 : 0.01),
      { dur: 1300, ini: function () { inc.o = l * 20; mirar(l * 3, 3); }, paso: function () {}, fin: function () { inc.o = 0; mirar(0, 0); } },
      caminar(st.perch, cl(vuelta, 0.1, 0.9))], st.perch);
  }
  function baile() {
    mover([{ dur: 1300, paso: function (u) { inc.x = 14 * Math.sin(4 * Math.PI * u); inc.v = 0; inc.o = 0; alto.x = -3.5 * Math.abs(Math.sin(4 * Math.PI * u)); alto.v = 0; } }, bote(18)], st.perch);
    caraUnRato("feliz", 1800);
  }
  function estirarse(dormir) {
    mover([{ dur: 1500, ini: function () { if (dormir) caraUnRato("dormida", 2600); }, paso: function (u) { sq.o = u < 0.55 ? -0.2 : 0.06; inc.o = u < 0.55 ? 0 : 4 * Math.sin(u * 12); }, fin: function () { sq.o = 0; inc.o = 0; } }], st.perch);
  }
  function otraTarjeta() {
    var b = banda(), c = candidatos(b).filter(function (o) { return o.e !== st.perch; });
    if (!c.length) return pasear(0.3);
    var o = c[Math.floor(Math.random() * c.length)]; irA(o.e, 0.15 + Math.random() * 0.75);
  }
  function capricho() {
    clearTimeout(prox); prox = setTimeout(capricho, (2600 + Math.random() * 4800) / an.vel);
    if (!sentadaLibre()) return;
    var r = Math.random(), c = an.cara;
    if (c === "dormida" || c === "cansada") { if (r < 0.4) estirarse(true); else if (r < 0.7) pasear(0.12); else mirarAlrededor(); return; }
    if (r < 0.28) pasear(0.4);
    else if (r < 0.42) mirarAlrededor();
    else if (r < 0.56) mover(an.en > 0.7 ? [agacharse(110), bote(16), agacharse(90), bote(26)] : [agacharse(120), bote(14)], st.perch);
    else if (r < 0.66) asomarse();
    else if (r < 0.76 && (c === "feliz" || c === "chispa")) baile();
    else if (r < 0.88) otraTarjeta();
    else estirarse(false);
  }

  /* ---------- API ---------- */
  function medir() {
    var a = document.getElementById("app"); if (!a || !capa) return;
    capa.style.height = Math.max(innerHeight, Math.round(a.getBoundingClientRect().bottom + scrollY)) + "px";
  }
  function refrescar() {
    if (!el) return;
    medir();
    try { var c = BRASA.leer(), r = c.cd ? BRASA.evaluar(c) : []; an = BRASA.animo(c, r); } catch (e) { an = { cara: "atenta", pal: "", vel: 1, en: 0.6 }; }
    el.style.setProperty("--resp", (3.6 / an.vel).toFixed(2) + "s");
    ponerCara();
    /* Al marcar una comida se va a esa tarjeta, contenta, y suelta chispas al llegar */
    var rec = document.querySelector("#view .recien");
    if (rec && st.modo !== "oculta" && !rm) {
      var m = rec.closest(SELP) || rec; caraUnRato("feliz", 2600);
      if (enBanda(m.getBoundingClientRect().top, banda()) && st.modo !== "mueve") {
        irA(m, 0.84, function () { if (typeof FX !== "undefined") FX.chispas(st.x - scrollX, st.y - scrollY - 6, 12, 60); });
      }
    }
    despierta();
  }
  function iniciar() {
    if (el) return;
    rm = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    capa = document.createElement("div"); capa.id = "compa-capa"; capa.className = "fuera";
    el = document.createElement("button"); el.id = "compa"; el.type = "button"; el.setAttribute("data-a", "brasa"); el.setAttribute("aria-label", "Hablar con la Brasa");
    pop = document.createElement("span"); pop.className = "c-pop";
    fig = document.createElement("span"); fig.className = "c-fig";
    pop.appendChild(fig); el.appendChild(pop); capa.appendChild(el); document.body.appendChild(capa);
    document.body.classList.add("con-compa");
    vivo = true; scr.y = scrollY;
    addEventListener("scroll", despierta, { passive: true });
    addEventListener("resize", function () { medir(); despierta(); });
    document.addEventListener("visibilitychange", despierta);
    if (window.ResizeObserver) new ResizeObserver(function () { medir(); despierta(); }).observe(document.getElementById("app"));
    el.addEventListener("pointerdown", function () { if (rm) return; caraUnRato("sorpresa", 700); sq.v += 0.008; despierta(); });
    refrescar();
    prox = setTimeout(capricho, 3500);
  }
  /* Para la intro: dónde se va a sentar, en qué punto de la pantalla está ese sitio y «ya ha llegado» */
  function reservar() {
    iniciar();
    var b = banda(), c = candidatos(b);
    if (!c.length) return null;
    var pref = c.filter(function (o) { return o.e.classList.contains("brasa-c"); })[0] || c.filter(function (o) { return o.d.vt < innerHeight * 0.6; })[0] || c[0];
    return { e: pref.e, fx: 0.84 };
  }
  function punto(res) { var p = arriba(res.e, res.fx); return { x: p.x - scrollX, y: p.y - scrollY, t: T }; }
  function llegar(res) {
    if (!res || !res.e.isConnected) { st.modo = "oculta"; despierta(); return; }
    st.perch = res.e; st.fx = res.fx; st.modo = "sentada"; var p = arriba(res.e, res.fx); st.x = p.x; st.y = p.y; st.rot = 0;
    sq.x = 0.22; sq.v = 0; scr.y = scrollY; capa.classList.remove("fuera"); ponerCara(); pinta(); despierta();
  }

  return { iniciar: iniciar, refrescar: refrescar, reservar: reservar, punto: punto, llegar: llegar, animo: function () { return an; }, _st: function () { return st; }, _ir: function (e, fx) { irA(e, fx); } };
})();
