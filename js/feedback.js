/* Sofrito · sonidos (sintetizados, sin archivos), vibración y confeti */

var FX = (function () {
  /* Sonidos de bencho.dev/sounds: las siete voces que elegiste para la primera Sofrito (cog, snub, trail, expand, hail, boot, crest).
     Pasan por un compresor para que se oigan bien en el altavoz del móvil sin saturar.
     En iPhone la sesión es «ambient»: con el interruptor en silencio no suena (pero vibra) y no corta tu música */
  var ctx = null, out = null, VOL = 2.4;
  function audio() {
    if (!S.cfg.sonido) return null;
    try {
      if (navigator.audioSession && navigator.audioSession.type !== "ambient") { try { navigator.audioSession.type = "ambient"; } catch (e) {} }
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        var comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.002; comp.release.value = 0.12;
        out = ctx.createGain(); out.gain.value = 0.9; out.connect(comp); comp.connect(ctx.destination);
      }
      /* Tras volver de segundo plano iOS lo deja «interrupted», no «suspended»: se reanuda en cualquier estado que no sea running */
      if (ctx.state !== "running") ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  var V = {
    cog: [{ hz: 408, ms: 24, gain: .061, wave: "sine", cut: 1100, atk: 10 }],
    snub: [{ hz: 344, to: 197, ms: 23, gain: .049, wave: "triangle", cut: 1100, atk: 7 }],
    trail: [{ hz: 262, ms: 360, gain: .036, wave: "triangle", cut: 1700, atk: 17 }],
    expand: [{ hz: 196, to: 174, ms: 360, gain: .042, wave: "sine", cut: 880, atk: 36 }, { hz: 294, to: 262, ms: 300, gain: .014, wave: "sine", cut: 1100, atk: 48, at: 24 }],
    hail: [{ hz: 392, ms: 360, gain: .051, wave: "sine", cut: 560, atk: 90 }],
    boot: [{ hz: 291, ms: 360, gain: .043, wave: "sine", cut: 560, atk: 90 }],
    crest: [{ hz: 344, ms: 147, gain: .042, wave: "square", cut: 2400, atk: 55 }]
  };
  var sono = 0;
  function voz(parts, k, delay) {
    var c = audio(); if (!c) return;
    sono = performance.now();
    var t0 = c.currentTime + (delay || 0) / 1000, r = k || 1;
    parts.forEach(function (p) {
      var t = t0 + (p.at || 0) / 1000, o = t + p.ms / 1000;
      var s = c.createOscillator(); s.type = p.wave || "sine";
      s.frequency.setValueAtTime(p.hz * r, t);
      if (p.to) s.frequency.exponentialRampToValueAtTime(p.to * r, o);
      var g = c.createGain(), l = Math.min((p.atk || 5) / 1000, p.ms / 1000 * .6);
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime((p.gain || .05) * VOL, t + l);
      g.gain.exponentialRampToValueAtTime(.0001, o);
      var u = s;
      if (p.cut) { var fl = c.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = p.cut; s.connect(fl); u = fl; }
      u.connect(g); g.connect(out); s.start(t); s.stop(o + .03);
    });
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

  /* Además de los de Sofrito, los estilos de UI SFX (uisfx.com, sonidos CC0): se sintetizan en el móvil, sin descargar nada.
     Cada sonido de la app tiene su equivalente semántico en la librería */
  var ui = null;
  var CUE = { tap: "select", toque: "press", check: "check", uncheck: "uncheck", abrir: "open", cerrar: "close", tab: "select", cambio: "success", logro: "complete", arranque: "start" };
  function paquete() { var p = S.cfg.paquete || "sofrito"; return p !== "sofrito" && window.UISFX && UISFX.packNames.indexOf(p) >= 0 ? p : null; }
  function libreria(n) {
    var p = paquete(); if (!p || !CUE[n]) return false;
    var c = audio(); if (!c) return true;
    if (!ui) ui = UISFX.createUISFX({ pack: p, context: c, volume: 0.9 });
    if (ui.getPack() !== p) ui.setPack(p);
    ui.unlock(); sono = performance.now();
    ui.play(CUE[n], { retrigger: "overlap" });
    return true;
  }
  var sonidos = {
    tap: function () { voz(V.cog, 1.1); vibra(6); },
    toque: function () { voz(V.cog, 1); },
    check: function () { voz(V.cog, 1.25); voz(V.crest, 1.25, 60); vibra(12); },
    uncheck: function () { voz(V.snub); vibra(8); },
    abrir: function () { voz(V.expand); vibra(5); },
    cerrar: function () { voz(V.snub, .9); },
    tab: function (i) { voz(V.cog, .84 + Math.max(0, i || 0) * .1); vibra(4); },
    cambio: function () { voz(V.trail); vibra(10); },
    logro: function () { voz(V.crest, 1); voz(V.crest, 1.25, 90); voz(V.crest, 1.5, 180); voz(V.hail, 1, 260); vibra([18, 50, 18, 50, 40]); },
    /* Arranque: subida grave y tres «hail» que suben (iOS necesita un primer toque para dejar sonar) */
    arranque: function () {
      voz([{ hz: 98, to: 131, ms: 1250, gain: .05, wave: "sine", cut: 520, atk: 500 }, { hz: 147, to: 196, ms: 1100, gain: .022, wave: "sine", cut: 700, atk: 480, at: 60 }]);
      voz(V.boot, 1, 120); voz(V.hail, 1, 420); voz(V.hail, 1.26, 720); voz(V.hail, 1.5, 1020); voz(V.trail, 1.5, 1280);
    }
  };
  var VIB = { tap: 6, check: 12, uncheck: 8, abrir: 5, tab: 4, cambio: 10, logro: [18, 50, 18, 50, 40] };
  /* El toque genérico solo suena si la acción no ha puesto ya su propio sonido en ese mismo instante */
  function toque() {
    var t = performance.now();
    setTimeout(function () { if (sono < t && !libreria("toque")) sonidos.toque(); }, 0);
  }

  /* Chispas que saltan desde un punto (al marcar, al completar) */
  function chispas(x, y, n, alcance) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cols = ["#FF4A1C", "#FFB21E", "#FF7657", "#E8361F", "#7444B8", "#2FA35B"];
    for (var i = 0; i < n; i++) {
      var p = document.createElement("i"), a = Math.random() * Math.PI * 2, d = alcance * (.45 + Math.random() * .75);
      var dx = Math.cos(a) * d, dy = Math.sin(a) * d - alcance * .25, w = 5 + Math.random() * 5;
      p.className = "chispa";
      p.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + (w * (.5 + Math.random() * .8)) + "px;background:" + cols[i % cols.length];
      document.body.appendChild(p);
      var an = p.animate([
        { transform: "translate(-50%,-50%) rotate(0deg) scale(1)", opacity: 1 },
        { transform: "translate(" + dx + "px," + dy + "px) rotate(" + (Math.random() * 540 - 270) + "deg) scale(.5)", opacity: 0 }
      ], { duration: 620 + Math.random() * 420, easing: "cubic-bezier(.16,1,.3,1)" });
      an.onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }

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

  return { s: function (n, x) {
    if (!sonidos[n]) return;
    if (libreria(n)) { if (VIB[n]) vibra(VIB[n]); return; }
    sonidos[n](x);
  }, toque: toque, chispas: chispas, confeti: confeti, vibra: vibra, hapticos: hapticos, ios: IOS, audio: audio };
})();
