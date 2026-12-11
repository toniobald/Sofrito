/* Sofrito · sonidos (sintetizados, sin archivos), vibración y confeti */

var FX = (function () {
  var ctx = null;
  function audio() {
    if (!S.cfg.sonido) return null;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  /* Una nota corta con envolvente suave */
  function nota(f0, f1, ini, dur, vol, tipo) {
    var a = audio(); if (!a) return;
    var t = a.currentTime + (ini || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = tipo || "sine";
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  /* Vibración.
     Android: navigator.vibrate.
     iPhone: Safari no deja vibrar desde JavaScript (desde iOS 26.5 tampoco con el truco de pulsar un interruptor oculto).
     Lo que sí vibra es un interruptor nativo <input switch> cuando lo activa el dedo de verdad. Así que cada botón lleva
     encima una capa transparente (<label>) unida a un interruptor oculto: el toque real pasa al interruptor y iOS vibra.
     Es lo que hace la librería ios-haptics 3.3. El evento sigue llegando al botón como siempre. */
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var SELECTOR = "[data-a],[data-tab],.btn,.chip[data-a],.check,.opcion,.slot,.item[data-a],.ibtn,.turno-b,.pd button,.stepper button,.toast button";
  function capa(el) {
    if (el.querySelector(":scope > label[data-h]") || el.tagName === "LABEL" || el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA" || el.tagName === "SUMMARY" || el.querySelector("input,select,textarea,label:not([data-h])") || el.querySelector(SELECTOR)) return;
    var l = document.createElement("label"), i = document.createElement("input");
    l.setAttribute("data-h", ""); l.setAttribute("aria-hidden", "true");
    i.type = "checkbox"; i.setAttribute("switch", ""); i.tabIndex = -1;
    i.addEventListener("click", function (e) { e.stopPropagation(); });
    l.appendChild(i);
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.appendChild(l);
  }
  /* Pone la capa a todo lo que se pulsa dentro de root (tras cada render, al abrir una hoja…) */
  function hapticos(root) {
    if (!IOS || !S.cfg.vibra) return;
    (root || document).querySelectorAll(SELECTOR).forEach(capa);
  }
  function vibra(p) {
    if (!S.cfg.vibra) return;
    if (navigator.vibrate) { try { navigator.vibrate(p || 8); } catch (e) {} }
  }

  var sonidos = {
    tap: function () { nota(900, 700, 0, 0.05, 0.035, "triangle"); vibra(6); },
    /* Cada toque: un «tic» corto y suave, como el teclado del iPhone */
    toque: function () { nota(2200, 1500, 0, 0.022, 0.03, "sine"); nota(180, 120, 0, 0.03, 0.04, "sine"); },
    check: function () { nota(660, 990, 0, 0.09, 0.08, "triangle"); nota(1320, null, 0.05, 0.12, 0.03); vibra(12); },
    uncheck: function () { nota(520, 360, 0, 0.08, 0.05, "triangle"); vibra(8); },
    abrir: function () { nota(320, 480, 0, 0.12, 0.03); vibra(5); },
    cerrar: function () { nota(480, 320, 0, 0.1, 0.025); },
    tab: function () { nota(560, 620, 0, 0.05, 0.03, "triangle"); vibra(4); },
    cambio: function () { nota(440, null, 0, 0.07, 0.05, "triangle"); nota(660, null, 0.06, 0.1, 0.05, "triangle"); vibra(10); },
    logro: function () {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { nota(f, null, i * 0.085, 0.32, 0.07, "triangle"); });
      nota(1567.98, null, 0.36, 0.5, 0.025);
      vibra([18, 50, 18, 50, 40]);
    }
  };

  /* Confeti en canvas */
  function confeti() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = document.getElementById("confeti");
    if (!c) { c = document.createElement("canvas"); c.id = "confeti"; document.body.appendChild(c); }
    var dpr = window.devicePixelRatio || 1, W = innerWidth, H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    var g = c.getContext("2d"); g.scale(dpr, dpr);
    var cols = ["#FF4A1C", "#FF9A3C", "#FFB21E", "#E8361F", "#7444B8", "#2FA35B", "#FFFFFF"];
    var ps = [];
    for (var i = 0; i < 140; i++) {
      var izq = i % 2 === 0;
      ps.push({
        x: izq ? -10 : W + 10, y: H * 0.72,
        vx: (izq ? 1 : -1) * (4 + Math.random() * 7), vy: -(9 + Math.random() * 9),
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
        c: cols[i % cols.length], f: Math.random() < .3
      });
    }
    var t0 = performance.now();
    (function paso(t) {
      var dt = Math.min(2, (t - (paso.u || t)) / 16.7); paso.u = t;
      g.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.vy += 0.32 * dt; p.vx *= Math.pow(0.985, dt); p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
        if (p.f) { g.beginPath(); g.arc(0, 0, p.w / 2.4, 0, 6.29); g.fill(); }
        else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)) + 1);
        g.restore();
      });
      if (t - t0 < 2600) requestAnimationFrame(paso); else g.clearRect(0, 0, W, H);
    })(t0);
  }

  return { s: function (n) { if (sonidos[n]) sonidos[n](); }, confeti: confeti, vibra: vibra, hapticos: hapticos, ios: IOS };
})();
