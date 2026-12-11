/* La Brasa de compañía: vive encima de las tarjetas, en todas las pestañas.
   Se sienta en el borde de una tarjeta visible y se mueve con ella al hacer scroll.
   Cuando su tarjeta se va de la pantalla, baja trepando por el lateral o salta a otra.
   Quieta, pasea, mira a los lados y da algún bote. Tocarla abre el chat. */
var COMPA = (function () {
  var SEL = ".hero, .aviso, .consejo, .card, .lista, details.aj, .meal";
  var TAM = 62;               /* lado del dibujo; el cuerpo mide la mitad */
  var el, fig, cara = "", noche = null, rm = false;
  var S0 = {
    modo: "oculta",           /* oculta | sentada | anda | salta | trepa | colgada */
    perch: null, fx: .78,     /* tarjeta y posición a lo largo de su borde (0-1) */
    x: -99, y: -99, rot: 0, dir: -1,
    t0: 0, dur: 0, de: null, a: null, fxA: 0, ruta: null,
    sq: 0, vs: 0, ultY: 0, ultT: 0, quietaDesde: 0, prox: 0
  };
  var st = S0, raf = 0, vivo = false;

  function ahoraMs() { return performance.now(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  /* La franja donde puede estar: bajo el borde de arriba y encima de las pestañas */
  function banda() {
    var tabs = document.querySelector(".tabs"), abajo = tabs ? tabs.getBoundingClientRect().top - 10 : innerHeight - 90;
    var br = document.getElementById("barra"), arriba = br && br.classList.contains("on") ? br.getBoundingClientRect().bottom : 12;
    return { arr: arriba, aba: abajo };
  }
  function visible(r, b) { return r.top > b.arr + 34 && r.top < b.aba - 24 && r.width > 120; }

  function candidatos() {
    var b = banda(), out = [];
    document.querySelectorAll("#view " + SEL.split(", ").join(", #view ")).forEach(function (e) {
      if (e.parentElement && e.parentElement.closest(SEL)) return;    /* nada de tarjetas dentro de tarjetas */
      var r = e.getBoundingClientRect();
      if (visible(r, b)) out.push({ e: e, r: r });
    });
    return out;
  }

  /* Punto donde se apoya: el centro del cuerpo, justo encima del borde de la tarjeta */
  function puntoEn(e, fx) {
    var r = e.getBoundingClientRect(), m = Math.min(28, r.width * .12);
    return { x: r.left + m + (r.width - 2 * m) * fx, y: r.top - TAM * .22, r: r };
  }

  function colocar(x, y, rot, sx, sy) {
    st.x = x; st.y = y;
    el.style.transform = "translate3d(" + (x - TAM / 2).toFixed(1) + "px," + (y - TAM / 2).toFixed(1) + "px,0) rotate(" + (rot || 0).toFixed(1) + "deg)";
    fig.style.transform = "scale(" + (sx || 1).toFixed(3) + "," + (sy || 1).toFixed(3) + ")";
  }

  function mirar(dx, dy) { el.style.setProperty("--mx", dx * 2.4 + "px"); el.style.setProperty("--my", (dy || 0) * 2.4 + "px"); }

  /* ---------- Decidir a dónde va ---------- */
  function elegir(desdeY) {
    var c = candidatos(); if (!c.length) return null;
    var b = banda(), centro = (b.arr + b.aba) * .42;
    c.forEach(function (o) { o.d = Math.abs(o.r.top - (desdeY == null ? centro : desdeY)) + Math.random() * 60 - (o.e.classList.contains("brasa-c") ? 220 : 0); });
    c.sort(function (a, z) { return a.d - z.d; });
    return c[0];
  }

  function irA(dest, fx) {
    var de = { x: st.x, y: st.y }, pr = st.perch;
    st.perch = dest.e; st.fxA = fx;
    var a = puntoEn(dest.e, fx), dy = a.y - de.y, dx = a.x - de.x;
    st.dir = dx > 0 ? 1 : -1;
    /* Si la nueva está justo encima o debajo de la suya, trepa por el lateral; si no, salta */
    var vecina = pr && pr.isConnected && Math.abs(dy) < innerHeight * .55 && Math.abs(dy) > 30 && Math.random() < .75;
    if (vecina && !rm) {
      var rp = pr.getBoundingClientRect(), lado = (de.x > rp.left + rp.width / 2) ? 1 : -1;
      st.modo = "trepa"; st.lado = lado; st.de = de; st.t0 = ahoraMs();
      st.dur = 260 + Math.abs(dy) * 1.6; st.ruta = { pr: pr };
    } else {
      st.modo = "salta"; st.de = de; st.t0 = ahoraMs();
      st.dur = rm ? 1 : clamp(420 + Math.hypot(dx, dy) * .5, 450, 820);
    }
    despierta();
  }

  /* ---------- El bucle ---------- */
  function paso() {
    raf = 0;
    if (!vivo) return;
    var t = ahoraMs(), b = banda();
    var oculta = document.getElementById("intro") || document.body.classList.contains("con-hoja");
    el.classList.toggle("fuera", !!oculta);
    if (oculta) { setTimeout(despierta, 400); return; }

    /* Velocidad del scroll para aplastarla un poco al frenar */
    var vy = (scrollY - st.ultY) / Math.max(1, t - st.ultT);
    st.ultY = scrollY; st.ultT = t;
    st.vs += (clamp(vy, -3, 3) - st.vs) * .25;
    if (Math.abs(vy) > .02) st.quietaDesde = t;

    var seguir = true;
    if (st.modo === "salta") seguir = pasoSalto(t);
    else if (st.modo === "trepa") seguir = pasoTrepa(t, b);
    else seguir = pasoQuieta(t, b);

    if (seguir || t - st.quietaDesde < 900) raf = requestAnimationFrame(paso);
    else { clearTimeout(st.prox); st.prox = setTimeout(capricho, 2500 + Math.random() * 5000); }
  }

  function pasoQuieta(t, b) {
    var p = st.perch;
    if (!p || !p.isConnected) { var n = elegir(st.y); if (n) { if (st.modo === "oculta") aparecer(n); else irA(n, .55 + Math.random() * .35); } else colgarse(b); return true; }
    var r = p.getBoundingClientRect();
    if (!visible(r, b)) {
      /* Su tarjeta se va: si la tarjeta ocupa toda la pantalla, se agarra a su lateral; si no, cambia */
      var n2 = elegir(r.top < b.arr ? b.arr + 80 : b.aba - 80);
      if (n2 && n2.e !== p) { irA(n2, st.fx); return true; }
      return colgarse(b, p);
    }
    if (st.modo === "colgada") { st.modo = "sentada"; }
    if (st.modo === "anda") {
      var u = clamp((t - st.t0) / st.dur, 0, 1), e = ease(u);
      st.fx = st.de.fx + (st.fxA - st.de.fx) * e;
      var q = puntoEn(p, st.fx), bote = Math.abs(Math.sin(u * Math.PI * Math.max(2, Math.round(st.dur / 170)))) * 4;
      colocar(q.x, q.y - bote, Math.sin(u * Math.PI * 6) * 6, 1, 1);
      if (u >= 1) { st.modo = "sentada"; mirar(0, 0); }
      return true;
    }
    var q2 = puntoEn(p, st.fx), sq = clamp(st.vs * .08, -.12, .12);
    colocar(q2.x, q2.y, 0, 1 + Math.abs(sq), 1 - Math.abs(sq));
    return Math.abs(st.vs) > .01;
  }

  /* Ninguna tarjeta con el borde a la vista: trepa por el lateral de la que ocupa la pantalla */
  function colgarse(b, p) {
    var cont = p && p.isConnected ? p : null;
    if (!cont) document.querySelectorAll("#view " + SEL.split(", ").join(", #view ")).forEach(function (e) {
      var r = e.getBoundingClientRect(); if (!cont && r.top < b.aba && r.bottom > b.arr + 60) cont = e;
    });
    if (!cont) { el.classList.add("fuera"); return false; }
    var r = cont.getBoundingClientRect(), y = clamp(b.arr + (b.aba - b.arr) * .55, r.top + 20, r.bottom - 20);
    if (r.bottom < b.arr + 40 || r.top > b.aba) { el.classList.add("fuera"); st.perch = null; return false; }
    el.classList.remove("fuera");
    st.modo = "colgada"; st.perch = cont;
    colocar(r.right + 3, y, 90, 1, 1);
    mirar(0, 2);
    return Math.abs(st.vs) > .01;
  }

  function pasoSalto(t) {
    if (!st.perch || !st.perch.isConnected) { st.modo = "sentada"; st.perch = null; return true; }
    var u = clamp((t - st.t0) / st.dur, 0, 1), a = puntoEn(st.perch, st.fxA);
    var e = u < .12 ? 0 : (u - .12) / .88, h = Math.max(60, Math.abs(a.y - st.de.y) * .35 + 50);
    var x = st.de.x + (a.x - st.de.x) * e, y = st.de.y + (a.y - st.de.y) * e - Math.sin(e * Math.PI) * h;
    var sx = 1, sy = 1;
    if (u < .12) { sy = 1 - u / .12 * .28; sx = 1 + u / .12 * .2; }            /* se agacha */
    else if (e < .3) { sy = 1.14; sx = .9; }                                     /* sale estirada */
    colocar(x, y, (a.x - st.de.x) * .04 * Math.sin(e * Math.PI), sx, sy);
    mirar(st.dir * 2, e < .5 ? -1 : 2);
    if (u >= 1) { st.fx = st.fxA; st.modo = "sentada"; aterriza(); }
    return true;
  }

  function pasoTrepa(t, b) {
    if (!st.perch || !st.perch.isConnected) { st.modo = "sentada"; st.perch = null; return true; }
    var pr = st.ruta.pr;
    if (!pr.isConnected) { st.modo = "salta"; st.t0 = t; st.dur = 500; return true; }
    var a = puntoEn(st.perch, st.fxA), u = clamp((t - st.t0) / st.dur, 0, 1);
    var rp = pr.getBoundingClientRect(), rn = a.r, lado = st.lado;
    var borde = lado > 0 ? Math.max(rp.right, rn.right) + 3 : Math.min(rp.left, rn.left) - 3;
    var x, y, rot = 0, f1 = .18, f2 = .82;
    if (u < f1) {            /* va hasta la esquina */
      var k = ease(u / f1); x = st.de.x + (borde - st.de.x) * k; y = st.de.y + TAM * .3 * k; rot = lado * 90 * k;
    } else if (u < f2) {     /* baja o sube por el lateral, a pasitos */
      var k2 = (u - f1) / (f2 - f1), ya = st.de.y + TAM * .3, yb = a.y + TAM * .3;
      x = borde + Math.sin(k2 * Math.PI * 8) * 1.5; y = ya + (yb - ya) * ease(k2); rot = lado * 90;
    } else {                 /* se sube a la nueva */
      var k3 = ease((u - f2) / (1 - f2)); x = borde + (a.x - borde) * k3; y = a.y - Math.sin(k3 * Math.PI) * 14; rot = lado * 90 * (1 - k3);
    }
    st.dir = u < f2 ? lado : (a.x > borde ? 1 : -1);
    colocar(x, y, rot, 1, 1);
    mirar(0, a.y > st.de.y ? 2 : -2);
    if (u >= 1) { st.fx = st.fxA; st.modo = "sentada"; aterriza(); }
    return true;
  }

  function aterriza() {
    mirar(0, 0);
    if (rm) return;
    fig.animate([{ transform: fig.style.transform.replace(/scale\([^)]*\)/, "scale(" + (-st.dir * 1.18) + ",.8)") }, { transform: fig.style.transform }], { duration: 260, easing: "cubic-bezier(.3,1.6,.5,1)" });
  }

  function aparecer(n) {
    st.perch = n.e; st.fx = .7 + Math.random() * .2; st.modo = "sentada";
    var q = puntoEn(n.e, st.fx); colocar(q.x, q.y, 0, 1, 1);
    el.classList.remove("fuera");
    if (!rm) el.animate([{ opacity: 0, translate: "0 18px", scale: ".4" }, { opacity: 1, translate: "0 0", scale: "1" }], { duration: 520, easing: "cubic-bezier(.3,1.5,.5,1)" });
  }

  /* ---------- Vida cuando nadie la mira ---------- */
  function capricho() {
    if (!vivo || rm || st.modo !== "sentada" || !st.perch || document.hidden) { st.prox = setTimeout(capricho, 4000); return; }
    var r = Math.random();
    if (r < .42) {                          /* pasea por el borde */
      var a = clamp(st.fx + (Math.random() < .5 ? -1 : 1) * (.18 + Math.random() * .35), .05, .95);
      st.dir = a > st.fx ? 1 : -1; mirar(st.dir * 2.5, 0);
      st.modo = "anda"; st.de = { fx: st.fx }; st.fxA = a; st.t0 = ahoraMs();
      st.dur = Math.abs(a - st.fx) * st.perch.getBoundingClientRect().width * 9 + 300;
      despierta();
    } else if (r < .62) {                   /* mira a un lado y a otro */
      var lado = Math.random() < .5 ? -1 : 1; mirar(lado * 3, 0);
      setTimeout(function () { mirar(-lado * 3, 1); }, 900);
      setTimeout(function () { mirar(0, 0); }, 1800);
    } else if (r < .78) {                   /* un bote */
      fig.animate([{ transform: fig.style.transform }, { transform: fig.style.transform + " translateY(-14px) scaleY(1.08)", offset: .4 }, { transform: fig.style.transform + " scaleY(.86)", offset: .75 }, { transform: fig.style.transform }], { duration: 620, easing: "ease-out" });
    } else if (r < .9) {                    /* cambia de tarjeta porque sí */
      var n = elegir(st.y + (Math.random() < .5 ? -1 : 1) * 160); if (n && n.e !== st.perch) irA(n, .2 + Math.random() * .7);
    }
    st.prox = setTimeout(capricho, 3500 + Math.random() * 5500);
  }

  function despierta() { if (!raf && vivo) raf = requestAnimationFrame(paso); }

  /* ---------- Cara y arranque ---------- */
  function refrescar() {
    if (!el) return;
    var c, r, top, nc;
    try { c = BRASA.leer(); r = c.cd ? BRASA.evaluar(c) : []; top = r[0] || { cara: "atenta" }; nc = top.cara === "dormida" || BRASA.noche(c); }
    catch (e) { top = { cara: "atenta" }; nc = false; }
    if (top.cara !== cara || nc !== noche) {
      cara = top.cara; noche = nc;
      fig.innerHTML = BRASA.svg(cara, noche);
    }
    el.setAttribute("aria-label", "Hablar con la Brasa" + (r && r.length ? " · " + r.length + (r.length === 1 ? " cosa" : " cosas") : ""));
    /* Tras cambiar de pestaña su tarjeta ya no existe: que busque otra */
    despierta();
  }

  function iniciar() {
    if (el) return;
    rm = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    el = document.createElement("button");
    el.id = "compa"; el.className = "fuera"; el.type = "button";
    el.setAttribute("data-a", "brasa");
    fig = document.createElement("span"); fig.className = "c-fig";
    el.appendChild(fig); document.body.appendChild(el);
    document.body.classList.add("con-compa");
    vivo = true; st.ultY = scrollY; st.ultT = ahoraMs();
    addEventListener("scroll", despierta, { passive: true });
    addEventListener("resize", despierta);
    document.addEventListener("visibilitychange", despierta);
    el.addEventListener("pointerdown", function () { if (!rm) fig.animate([{ transform: fig.style.transform }, { transform: fig.style.transform + " scale(1.15,.85)" }, { transform: fig.style.transform }], { duration: 240 }); });
    refrescar();
    st.prox = setTimeout(capricho, 4000);
  }

  return { iniciar: iniciar, refrescar: refrescar, _st: function () { return st; } };
})();
