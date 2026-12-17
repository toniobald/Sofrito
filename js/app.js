/* Sofrito · interfaz */

var I = {
  semana: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
  compra: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
  cocina: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 10h2M20 10h2M9 6c0-1 1-1.5 1-2.5M13 6c0-1 1-1.5 1-2.5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cambiar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
  gym: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>',
  copo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
  taper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="11" rx="3"/><path d="M2 9h20M8 6h8"/></svg>',
  tanda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 10h2M20 10h2"/></svg>',
  fuera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8M17 3c-2 2-2 6 0 8v10"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  ban: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>',
  reloj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  libro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21h15"/></svg>',
  llama: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.6 3.2-1.4 5-3 6.8C7.4 10.6 6 12.4 6 15a6 6 0 0 0 12 0c0-2.3-1-4.2-2.2-5.6-.2 1.4-.9 2.4-2 2.9.4-3.5-1-7.6-1.8-10.3z"/></svg>',
  foto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  flecha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
};

var TABS = ["hoy", "semana", "compra", "cocina", "ajustes"];
var UI = { tab: "hoy", sem: null, plan: null, abiertas: {}, flash: null, nb: {} };
/* Al abrir desde un aviso: ?tab=compra lleva a esa pestaña */
(function () { var m = /[?&]tab=(hoy|semana|compra|cocina|ajustes)/.exec(location.search); if (m) { UI.tab = m[1]; try { history.replaceState(null, "", location.pathname); } catch (e) {} } })();
var $ = function (s) { return document.querySelector(s); };
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function attrs(o) { var s = ""; for (var k in o) s += " data-" + k + '="' + esc(o[k]) + '"'; return s; }

var COLORES_CAT = { ternera: "#E8361F", cerdo: "#D2457A", pollo: "#FFB21E", pavo: "#D9932A", salmon: "#FF7657", blanco: "#3E8FC2", lata: "#2C7A8C", gambas: "#FF8F3F", huevo: "#E8C23A", legumbre: "#6E9634", tofu: "#9AA07A" };

/* De madrugada (antes de las 6) sigue contando el día anterior SOLO si ayer su última comida era después de medianoche
   (turno de noche, cena a las 03:00). Un lunes de turno de mañana a las 05:50 ya es lunes. */
function ahora() { return new Date(); }
/* Minutos desde las 00:00 del día activo. De madrugada vale 1440+ solo si el día activo es todavía ayer
   (noche, cena después de medianoche); si ya es el día nuevo, vale lo que marca el reloj */
function minActivo() {
  var a = ahora(), d = diaActivo(), m = a.getHours() * 60 + a.getMinutes();
  return d.getDate() !== a.getDate() ? m + 1440 : m;
}
function diaActivo() {
  var d = ahora(), hoy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if (d.getHours() >= 6) return hoy;
  var ay = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1), sem = S && S.semanas[lunesDe(ay)];
  if (!sem) return hoy;
  var dia = sem.dias[idxDia(ay)], h = horario(dia.t);
  return minutos(h.cena) < 360 || dia.t === "n" ? ay : hoy;
}

/* ---------- Render ---------- */
function render(entra) {
  var v = { hoy: vHoy, semana: vSemana, compra: vCompra, cocina: vCocina, ajustes: vAjustes }[UI.tab]();
  var abiertos = [];
  document.querySelectorAll("#view details").forEach(function (d) { abiertos.push(d.open); });
  var view = $("#view");
  view.innerHTML = v;
  if (!entra && abiertos.length) document.querySelectorAll("#view details").forEach(function (d, i) { if (i < abiertos.length) d.open = abiertos[i]; });
  var ti = TABS.indexOf(UI.tab), ta = TABS.indexOf(render.tab);
  view.dataset.dir = render.tab && ti !== ta ? (ti > ta ? "d" : "i") : "";
  if (entra) { view.classList.remove("entra"); void view.offsetWidth; view.classList.add("entra"); clearTimeout(render.t); render.t = setTimeout(function () { view.classList.remove("entra"); }, 900); }
  UI.flash = null;
  FX.hapticos(view); FX.hapticos($(".tabs"));
  if (entra) animarEntrada(view);
  rodarNumeros(view, entra);
  var rec = view.querySelector(".recien .check.on");
  if (rec && rec.closest(".meal")) { var an = view.querySelector(".hero .anillo"); if (an) an.classList.add("pulso"); }
  if (rec) { var rr = rec.getBoundingClientRect(); FX.chispas(rr.left + rr.width / 2, rr.top + rr.height / 2, 16, 80); }
  fondoTurno();
  if (barra) barra.classList.remove("on");
  alScroll();
  if (render.tab !== UI.tab) {
    var tb = $('.tabs [data-tab="' + UI.tab + '"]'), ind = $(".tabs .ind");
    if (render.tab) {
      tb.classList.remove("salta"); void tb.offsetWidth; tb.classList.add("salta");
    }
    render.tab = UI.tab;
  }
  if (UI.recQ && $("#rec-q")) filtrarRecetario();
  var idx = TABS.indexOf(UI.tab), pend = proximaPendiente(ahora());
  moverIndicador(idx);
  document.querySelectorAll(".tabs button").forEach(function (b) {
    b.classList.toggle("on", b.dataset.tab === UI.tab);
    var pt = b.querySelector(".pt");
    if (pt) pt.style.display = (b.dataset.tab === "semana" && pend) ? "block" : "none";
  });  if (window.COMPA) COMPA.refrescar();
}

function cabecera(kicker, titulo, extra) {
  return '<header class="top"><div class="kicker"><span class="logo"></span><b>Lar</b> · ' + kicker + "</div><h1>" + titulo + "</h1>" + (extra || "") + "</header>";
}
function tituloSec(kicker, titulo, der) {
  return '<div class="titulo-sec"><div><div class="kicker">' + kicker + "</div><h2>" + titulo + "</h2></div>" + (der || "") + "</div>";
}

/* ---------- HOY ---------- */
function vHoy() {
  var d = diaActivo(), L = lunesDe(d), i = idxDia(d), sem = S.semanas[L], hoyIso = iso(d);
  var kick = d.getDate() + " " + MESES_L[d.getMonth()];
  var h = "";
  if (!sem) {
    h += cabecera(kick, DIAS[i] + " <em>" + d.getDate() + "</em>");
    h += '<section class="hero"><div class="grande-num" style="font-size:46px;line-height:1">Empezamos.</div><p style="margin:10px 0 16px;opacity:.92">Dime qué turno tienes esta semana. Con eso te preparo el menú, la lista de la compra y lo que toca cocinar.</p>' + botonesTurno("gen", L) + "</section>";
    h += '<p class="nota">Cada ración se calcula para tu objetivo: ' + num(S.cfg.kcal) + " kcal, " + S.cfg.prot + " g de proteína y " + S.cfg.grasa + " g de grasa al día. Puedes cambiarlo cuando quieras en Ajustes.</p>";
    return h;
  }
  var cd = comidasDia(L, i), dia = cd.dia, T = TURNOS[dia.t];
  h += cabecera(kick + " · " + (dia.t === "l" ? "libre" : T.n.toLowerCase()), DIAS[i] + " <em>" + d.getDate() + "</em>",
    '<div class="fila" style="margin-top:14px"><button class="chip ' + (dia.gym ? "verde" : "") + '"' + attrs({ a: "hoja-dia", l: L, i: i }) + ">" + I.gym + (dia.gym ? "Gym " + esc(cd.gymHora) : "Sin gym · 3 comidas") + "</button>" +
    '<span class="chip turno t' + dia.t + '"><span class="dot" style="background:var(--tc)"></span>' + T.n + "</span>" +
    (T.trabajo ? '<span class="chip">' + I.taper + "Táper: " + (T.trabajo === "comida" ? "comida" : "cena") + "</span>" : "") + "</div>");

  /* Hero: progreso del día, racha y macros */
  var hechas = hechasDia(hoyIso), rch = racha(hoyIso), R = 38, C = 2 * Math.PI * R, nTot = cd.lista.length;
  var frase = hechas === 0 ? "Hoy toca <em>arrancar</em>" : hechas >= nTot ? "Día <em>completo</em>" : hechas >= 2 ? "Vas por la <em>mitad</em>" : "Buen <em>comienzo</em>";
  var hc = carbsObjetivo(), t = cd.tot, lectura = lecturaDia(cd, hechas);
  h += '<section class="hero' + (hechas >= nTot ? " completo" : "") + '"><div class="hero-top"><div class="anillo"><svg viewBox="0 0 86 86"><circle class="fondo" cx="43" cy="43" r="' + R + '"/><circle class="valor" cx="43" cy="43" r="' + R + '" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - hechas / nTot)).toFixed(1) + '"/></svg><div class="dentro"><span data-n="' + hechas + '">' + hechas + "</span><small>DE " + nTot + "</small></div></div>" +
    '<div class="hero-txt"><div class="grande">' + frase + '</div><div class="peq lectura">' + lectura + "</div>" +
    '<span class="racha' + (rch ? " viva" : "") + '">' + I.llama + (rch ? rch + (rch === 1 ? " día seguido" : " días seguidos") : "Hoy empieza tu racha") + "</span></div></div>";
  /* Las barras cuentan lo ya comido (lo marcado), no lo planificado */
  var co = cd.com;
  /* Con cerveza (alcohol), el hidrato y la grasa del día bajan para dejar sitio a sus kcal */
  var od = cd.objDia;
  h += '<div class="hero-mac">' + hm("Prot", co.p, S.cfg.prot, true) + hm("kcal", co.k, S.cfg.kcal) + hm("HC", co.c, od ? od.c : hc) + hm("Grasa", co.f, od ? od.f : S.cfg.grasa) + "</div>";
  if (od && od.al) h += '<p class="peq" style="margin:12px 0 0;opacity:.92">Hoy llevas <b>' + num(od.al / 7) + " g de alcohol</b> (" + num(od.al) + " kcal): he bajado el hidrato y la grasa para que cuadren tus kcal. La proteína, igual.</p>";
  if (od && od.ajusteF && !od.sobraF) h += '<p class="peq" style="margin:12px 0 0;opacity:.92">Hoy la comida trae <b>' + Math.abs(od.ajusteF) + " g de grasa " + (od.ajusteF < 0 ? "menos" : "más") + "</b> que tu objetivo (el aceite es solo el del spray): ese hueco lo " + (od.ajusteF < 0 ? "pone" : "quita") + " el hidrato (" + od.c + " g en el día), y las kcal siguen en " + num(S.cfg.kcal) + ".</p>";
  if (od && od.sobraF) h += '<p class="peq" style="margin:12px 0 0;opacity:.92">Lo comido ya lleva <b>' + od.sobraF + " g de grasa de más</b>: lo que queda va con menos hidrato (" + od.c + " g en el día) para que las kcal sigan en " + num(S.cfg.kcal) + ".</p>";
  if (cd.pendiente) h += '<p class="peq" style="margin:12px 0 0;opacity:.85">Hay una comida de fuera sin calcular. Hasta entonces, sus macros no cuentan.</p>';
  else if (cd.lista.some(function (x) { return x.ext && x.ext.mac; }) && t.p < S.cfg.prot - 15)
    h += '<p class="peq" style="margin:12px 0 0;opacity:.92">Con lo de fuera te faltan <b>~' + num(S.cfg.prot - t.p) + " g de proteína</b>: un skyr (150 g, 16 g) o un batido de whey (~25 g).</p>";
  if (!cd.pendiente && S.cfg.kcal && t.k > S.cfg.kcal + 150)
    h += '<p class="peq" style="margin:12px 0 0;opacity:.92">Aunque comas solo lo que queda en el plan (ya recortado), el día cerraría <b>~' + num(t.k - S.cfg.kcal) + " kcal por encima</b>" + (t.f > S.cfg.grasa + 5 ? ", sobre todo por la grasa (" + num(t.f) + " de " + S.cfg.grasa + " g)" : "") + ". Un día así no estropea la semana: mañana, normal.</p>";
  h += "</section>";

  h += avisosHoy(d);
  h += BRASA.tarjeta();

  h += tituloSec("Tu día · " + cd.lista.length + " comidas", "El <em>plan</em>");
  /* Se abre sola la comida que toca por la hora; las que ya pasaron sin marcar se pueden marcar de golpe */
  var nm = minActivo();
  var primera = null, atras = [];
  cd.lista.forEach(function (x) {
    var xm = minutos(x.hora); if (xm < 360) xm += 1440;
    if (x.hecho) return;
    if (xm + 75 < nm) { if (!x.fuera || (x.ext && x.ext.mac)) atras.push(x.key); return; }
    if (!primera) primera = x.key;
  });
  if (!primera) cd.lista.forEach(function (x) { if (!primera && !x.hecho) primera = x.key; });
  UI.ahora = primera;
  if (atras.length) h += '<button class="btn sec peq anteriores"' + attrs({ a: "anteriores", l: L, i: i, ks: atras.join(",") }) + ">" + I.check + (atras.length === 1 ? "Marcar como hecha la anterior" : "Marcar como hechas las " + atras.length + " anteriores") + "</button>";
  h += '<div class="dia-linea">';
  var gymPuesto = !dia.gym, gm = minutos(cd.gymHora); if (gm < 360) gm += 1440;
  cd.lista.forEach(function (x) {
    var xm = minutos(x.hora); if (xm < 360) xm += 1440;
    if (!gymPuesto && gm <= xm) { h += filaGym(cd.gymHora); gymPuesto = true; }
    var clave = L + "|" + i + "|" + x.key;
    var abierta = UI.abiertas[clave] !== undefined ? UI.abiertas[clave] : x.key === primera;
    h += tarjetaComida(L, i, x, dia, abierta, clave);
  });
  if (!gymPuesto) h += filaGym(cd.gymHora);
  h += "</div>";
  h += bloquePicoteo(L, i, cd);
  h += '<p class="nota">Los macros salen de tablas de referencia. Si copias los de tus etiquetas en Ajustes › Alimentos, todo se recalcula con los tuyos.</p>';
  return h;
}

/* Una frase que lee tu día, como lo haría un entrenador: cuánto llevas, cuánto falta y qué viene */
function lecturaDia(cd, hechas) {
  var obj = S.cfg.prot, co = cd.com, t = cd.tot, sig = null;
  var nm = minActivo();
  /* La siguiente es la primera sin marcar que aún no ha pasado (con margen); si todas pasaron, la primera sin marcar */
  cd.lista.forEach(function (x) { var xm = minutos(x.hora); if (xm < 360) xm += 1440; if (!sig && !x.hecho && !x.fuera && xm + 75 >= nm) sig = x; });
  if (!sig) cd.lista.forEach(function (x) { if (!sig && !x.hecho && !x.fuera) sig = x; });
  if (hechas === 0) return "Hoy son " + num(t.p) + " g de proteína en " + cd.lista.length + " comidas." + (sig ? (sig === cd.lista[0] ? " Empiezas a las " : " La siguiente, a las ") + esc(sig.hora) + "." : "");
  if (hechas >= cd.lista.length || !sig) return co.p >= obj - 5 ? "Proteína cumplida: " + num(co.p) + " g. Así se construye." : "Has cerrado el día con " + num(co.p) + " g de proteína.";
  var falta = Math.max(0, obj - co.p);
  if (falta <= 5) return "Proteína ya cumplida. Lo que queda es energía para el día.";
  return "Llevas " + num(co.p) + " g de proteína. Te faltan " + num(falta) + " y la siguiente es a las " + esc(sig.hora) + ".";
}


/* Odómetro (de la primera Sofrito): cada dígito es una columna 0-9 que se desplaza.
   Los números parten del último valor visto en esa posición y ruedan hasta el actual; al entrar, desde cero */
var ULT = {};
function rodarNumeros(view, entra) {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  view.querySelectorAll("[data-n]").forEach(function (n, i) {
    var txt = n.textContent, clave = UI.tab + i, antes = entra ? null : ULT[clave];
    ULT[clave] = txt;
    if (rm || antes === txt) return;
    if (antes == null || antes.length !== txt.length) antes = txt.replace(/\d/g, "0");
    var h = "";
    for (var k = 0; k < txt.length; k++) {
      var c = txt.charAt(k), d = antes.charAt(k);
      if (c >= "0" && c <= "9") h += '<span class="odo-c"><span class="odo-s" data-d="' + c + '" style="transform:translateY(-' + d + 'em)">0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</span></span>';
      else h += '<span class="odo-x">' + c + "</span>";
    }
    n.setAttribute("aria-label", txt); n.innerHTML = h;
    var cols = n.querySelectorAll(".odo-s"), delay = entra ? 150 : 0;
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      for (var k = cols.length - 1; k >= 0; k--) {
        var s2 = cols[k], to = s2.dataset.d;
        if (s2.style.transform !== "translateY(-" + to + "em)") { s2.style.transitionDelay = delay + "ms"; s2.style.transform = "translateY(-" + to + "em)"; delay += 45; }
      }
    }); });
  });
}
/* Muelle con la física de iOS (amortiguación y respuesta), de la primera Sofrito */
function Muelle(v, amort, resp, on) { var w = 2 * Math.PI / resp; this.v = v; this.t = v; this.vel = 0; this.k = w * w; this.c = 2 * amort * w; this.on = on; this.raf = 0; }
Muelle.prototype.ajusta = function (amort, resp) { var w = 2 * Math.PI / resp; this.k = w * w; this.c = 2 * amort * w; };
Muelle.prototype.set = function (v) { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; this.v = this.t = v; this.vel = 0; this.on(v); };
Muelle.prototype.a = function (t) {
  var s = this; s.t = t; if (s.raf) return;
  var u = performance.now();
  function paso(now) {
    var dt = Math.max(0, Math.min((now - u) / 1000, 1 / 30)), n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; u = Math.max(u, now);
    for (var i = 0; i < n; i++) { var ac = -s.k * (s.v - s.t) - s.c * s.vel; s.vel += ac * h; s.v += s.vel * h; }
    if (Math.abs(s.v - s.t) < .05 && Math.abs(s.vel) < 2) { s.v = s.t; s.vel = 0; s.raf = 0; s.on(s.v); return; }
    s.on(s.v); s.raf = requestAnimationFrame(paso);
  }
  s.raf = requestAnimationFrame(paso);
};
/* Indicador de pestañas de dos fases: el borde que va delante corre, el de atrás lo alcanza y rebota al llegar */
var IND = null;
function moverIndicador(idx) {
  var ind = $(".tabs .ind"), b = document.querySelectorAll(".tabs button")[idx]; if (!b) return;
  var x = b.offsetLeft, w = b.offsetWidth;
  if (!IND) {
    var st = { l: x, r: x + w };
    var pon = function () { ind.style.transform = "translateX(" + (st.l - 6) + "px)"; ind.style.width = Math.max(0, st.r - st.l) + "px"; };
    IND = { l: new Muelle(x, .8, .4, function (v) { st.l = v; pon(); }), r: new Muelle(x + w, .8, .4, function (v) { st.r = v; pon(); }) };
    pon(); return;
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { IND.l.set(x); IND.r.set(x + w); return; }
  var dx = x - IND.l.t, del = dx >= 0 ? "r" : "l", tra = dx >= 0 ? "l" : "r";
  if (Math.abs(dx) > 1) { IND[del].ajusta(1, .22); IND[tra].ajusta(.62, .46); }
  IND.l.a(x); IND.r.a(x + w);
}
/* Si la barra cambia de ancho (girar el móvil, contenido que ensancha la página un instante) se recoloca */
if ("ResizeObserver" in window) new ResizeObserver(function () { if (IND) { var i = TABS.indexOf(UI.tab), b = document.querySelectorAll(".tabs button")[i]; if (b) { IND.l.a(b.offsetLeft); IND.r.a(b.offsetLeft + b.offsetWidth); } } }).observe(document.querySelector(".tabs"));
addEventListener("resize", function () { IND = null; moverIndicador(TABS.indexOf(UI.tab)); });
/* Sin pellizco para ampliar (Safari en iPhone no siempre respeta user-scalable=no) */
["gesturestart", "gesturechange"].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
document.addEventListener("touchmove", function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
/* El fondo respira con el color del turno de hoy: ámbar de mañana, fuego de tarde, violeta de noche */
function fondoTurno() {
  var f = $("#fondo"); if (!f) return;
  var sem = S.semanas[lunesDe(diaActivo())], t = sem ? sem.dias[idxDia(diaActivo())].t : "t";
  if (f.dataset.t !== t) f.dataset.t = t;
}
/* Las tarjetas que quedan por debajo de la pantalla aparecen al llegar a ellas */
var revelador = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
  es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); revelador.unobserve(e.target); } });
}, { rootMargin: "0px 0px -8% 0px" }) : null;
/* Al entrar en una pestaña: los números cuentan desde 0, el anillo se dibuja y lo de abajo aparece al hacer scroll */
function animarEntrada(view) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (revelador) {
    var alto = innerHeight;
    view.querySelectorAll(".card, .meal, .consejo, .aviso, .item, .dcard, details, .gym-fila").forEach(function (el) {
      if (el.getBoundingClientRect().top > alto) { el.classList.add("revela"); revelador.observe(el); }
    });
  }
  view.querySelectorAll(".anillo .valor").forEach(function (c) {
    var fin = c.getAttribute("stroke-dashoffset");
    c.style.transition = "none"; c.style.strokeDashoffset = c.getAttribute("stroke-dasharray");
    void c.getBoundingClientRect();
    c.style.transition = "stroke-dashoffset 1.2s var(--spring) .15s"; c.style.strokeDashoffset = fin;
    setTimeout(function () { c.style.transition = ""; c.style.strokeDashoffset = ""; }, 1500);
  });
  view.querySelectorAll(".hm .b i, .barra-b i").forEach(function (b) {
    var w = b.style.width; b.style.transition = "none"; b.style.width = "0";
    void b.offsetWidth; b.style.transition = "width 1s var(--spring) .2s"; b.style.width = w;
  });
}
function hm(l, v, obj, grande) {
  var pct = obj ? Math.min(100, v / obj * 100) : 0;
  return '<div class="hm' + (grande ? " g" : "") + '"><div class="l">' + l + '</div><div class="v"><span data-n="' + Math.round(v) + '">' + num(v) + "</span><small>" + (obj ? "/ " + num(obj) : "pendiente") + '</small></div><div class="b"><i style="width:' + pct + '%"></i></div></div>';
}
function filaGym(hora) { return '<div class="gym-fila"><span class="hora">' + esc(hora) + '</span><span class="lin">' + I.gym + "Gimnasio</span></div>"; }

function etiquetaComida(x, dia) {
  if (x.key === "desayuno") {
    var antes = dia.gym && minutos(x.hora) < minutos(x.gymHora || horario(dia.t).gym);
    return ["Desayuno", antes ? "pre-entreno" : ""];
  }
  if (x.key === "post") return dia.gym ? ["Post-entreno", ""] : ["Merienda", ""];
  if (x.key === "comida") return ["Comida", x.postGym ? "post-entreno" : ""];
  return ["Merienda-cena", x.postGym ? "post-entreno" : ""];
}

function textoIng(it) {
  var a = alimento(it[0]), c = cantidad(it[0], it[1]), n = nombreCorto(a.n);
  /* «1 plátano» ya dice qué es: no repetir el nombre */
  var dice = a.u === "ud" && a.ul && normTxt(c).indexOf(normTxt(n).split(" ")[0].replace(/s$/, "")) >= 0;
  var tag = it[3] === "batido" ? " (batido)" : it[3] === "postre" ? " (postre)" : it[3] === "extra" ? " (aparte)" : "";
  return "<b>" + esc(c) + "</b>" + (dice ? "" : a.cn !== undefined ? (a.cn ? " " + esc(a.cn) : "") : " " + esc(n)) + (tag ? '<span class="mut">' + tag + "</span>" : "");
}
function nombreCorto(n) { return n.replace(/ \(.*\)$/, "").replace("Lomos de ", "").replace(" sin espinas", "").toLowerCase(); }

function tarjetaComida(L, i, x, dia, abierta, clave) {
  var et = etiquetaComida(x, dia), p = x.ref, esPlato = x.tipo === "plato";
  var esAhora = UI.tab === "hoy" && UI.ahora === x.key && !x.hecho;
  var h = '<article class="meal k-' + x.key + (x.hecho ? " hecho" : "") + (abierta ? " abierta" : "") + (esAhora ? " ahora" : "") + (UI.flash === clave ? " recien" : "") + '">';
  h += '<div class="meal-hora">' + esc(x.hora) + "</div><div>";
  h += '<div class="meal-k">' + (esAhora ? '<span class="ya">Ahora</span>' : "") + et[0] + (et[1] ? '<span class="t2">· ' + et[1] + "</span>" : "") +
    (x.trabajo ? '<span class="tag">' + I.taper + "trabajo</span>" : "") +
    (esPlato && p.batch ? '<span class="tag">' + I.tanda + "tanda</span>" : "") + "</div>";
  h += '<button class="meal-t"' + attrs({ a: "abrir", c: clave }) + "><span>" + esc(x.fuera ? (x.ext && x.ext.plato) || "No la cocino yo" : p.n) + "</span></button>";
  var ex = x.ext, est = !x.fuera ? "" : !ex ? "sin" : ex.estado === "pendiente" ? "pend" : ex.estado === "error" ? "err" : "ok";
  h += '<button class="meal-r"' + attrs({ a: "abrir", c: clave }) + ">" +
    (est === "sin" ? "<span>sin estimar · toca para calcular</span>" : est === "pend" ? '<span class="calc">Calculando… 1-2 min</span>' : est === "err" ? '<span style="color:var(--fuego)">No se pudo calcular</span>' :
      (est === "ok" ? "<span>≈</span>" : "") + "<span><b>" + num(x.mac.k) + "</b> kcal</span><span>P <b>" + num(x.mac.p) + "</b></span><span>HC <b>" + num(x.mac.c) + "</b></span><span>G <b>" + num(x.mac.f) + "</b></span>") + '<span class="mas">' + I.flecha + "</span></button>";
  /* Postre y batido, a la vista sin abrir la tarjeta: si no se ven, se olvidan */
  if (!x.fuera) h += extrasVista(x.items);
  h += '<div class="meal-det"><div>';
  if (x.fuera) {
    h += '<p class="fuera-msg" style="margin-top:10px">' + (ex && ex.desc ? esc(ex.desc) : "Fuera, en casa de alguien o ya preparada. " + (esPlato && p.batch ? "Si el táper ya estaba hecho, queda guardado." : "No cuenta en la compra.")) + "</p>";
    h += '<p class="peq mut" style="margin:6px 0 0">En lugar de: ' + esc(p.n) + "</p>";
    if (est === "err" && ex.msg) h += '<p class="peq" style="color:var(--fuego);margin:6px 0 0">' + esc(ex.msg) + "</p>";
    h += '<div class="acciones"><button class="btn sec"' + attrs({ a: "fuera", l: L, i: i, k: x.key }) + ">" + I.fuera + (est === "ok" ? "Corregir" : "Calcular") + "</button>" +
      '<button class="btn sec"' + attrs({ a: "fuera-quitar", l: L, i: i, k: x.key }) + ">Al final, en casa</button></div>";
  } else if (p.sencillo) {
    h += sencilloHTML(L, i, x);
  } else {
    h += '<div class="ings">' + x.items.map(function (it) { return '<span class="ing' + (it[2] === "c" ? " c" : "") + '">' + textoIng(it) + "</span>"; }).join("") + "</div>";
    h += '<div class="acciones"><button class="btn sec"' + attrs({ a: "receta", l: L, i: i, k: x.key }) + ">" + I.libro + "Receta</button>" +
      '<button class="btn sec"' + attrs({ a: "cambiar", l: L, i: i, k: x.key }) + ">" + I.cambiar + "Cambiar</button>" +
      '<button class="btn sec"' + attrs({ a: "otra", l: L, i: i, k: x.key }) + ">" + I.cambiar + (p.otra ? "Ajustar lo mío" : "Me hago otra cosa") + "</button>" +
      '<button class="btn sec"' + attrs({ a: "postre", l: L, i: i, k: x.key }) + ">" + I.libro + "Añadir postre</button>" +
      (S.cfg.sencillo && dia.receta && dia.receta[x.key] ? '<button class="btn sec"' + attrs({ a: "a-sencillo", l: L, i: i, k: x.key }) + ">" + I.cambiar + "Volver al plato sencillo</button>" : "") +
      '<button class="btn sec"' + attrs({ a: "fuera", l: L, i: i, k: x.key }) + ">" + I.fuera + "No la cocino yo</button></div>";
  }
  /* Lo que comiste de verdad: quitar, cambiar o ajustar cantidades (sin miel, con edulcorante, más leche…) */
  if (!x.fuera) h += '<button class="btn sec ancho mt comi-b"' + attrs({ a: "comi", l: L, i: i, k: x.key }) + ">" + I.check + (x.hecho ? "Corregir lo que comí" : "Lo comí, pero cambié algo") + "</button>";
  h += "</div></div></div>";
  h += '<button class="check' + (x.hecho ? " on" : "") + '"' + attrs({ a: "hecho", l: L, i: i, k: x.key }) + ' aria-label="Hecho">' + I.check + "</button>";
  return h + "</article>";
}

/* Lo que va aparte del plato: el postre, el batido de proteína y el puñado de frutos secos */
function extrasVista(items) {
  var de = function (it) {
    var c = cantidad(it[0], it[1]), n = nombreSimple(it[0]).toLowerCase().replace(/ \(.*\)/, "");
    return normTxt(c).indexOf(normTxt(n).split(" ")[0].replace(/s$/, "")) >= 0 ? c : c + " de " + n;
  };
  var pos = items.filter(function (it) { return it[3] === "postre" && alimento(it[0]).m.k; }), bat = items.filter(function (it) { return it[3] === "batido"; }), h = "";
  if (pos.length) h += '<div class="extra-v"><b>+ Postre</b> ' + esc(pos.map(de).join(", ").replace(/, ([^,]*)$/, " y $1")) + "</div>";
  if (bat.length) h += '<div class="extra-v"><b>+ Batido</b> ' + esc(bat.map(function (it) { return cantidad(it[0], it[1]); }).join(" + ")) + " de whey</div>";
  return h;
}
function aparteHTML(items) {
  var de = function (it) {
    var c = cantidad(it[0], it[1]), n = nombreSimple(it[0]).toLowerCase().replace(/ \(.*\)/, "");
    /* «1 kaki» ya dice qué es */
    return normTxt(c).indexOf(normTxt(n).split(" ")[0].replace(/s$/, "")) >= 0 ? c : c + " de " + n;
  };
  var h = "", pos = items.filter(function (it) { return it[3] === "postre"; });

  items.forEach(function (it) {
    if (it[3] === "batido") h += '<p class="peq mut" style="margin:4px 0 0">El batido es lo que falta para llegar a tu proteína. Si no te apetece beberlo, mézclalo con el skyr del postre.</p>';
    if (it[3] === "extra") h += '<p class="peq" style="margin:4px 0 0"><b>Aparte:</b> ' + esc(de(it)) + ", es la grasa que te falta para el día.</p>";
  });
  return h;
}
/* Plato sencillo: gramos, cómo hacerlo y elegir proteína, hidrato y verdura entre lo que tienes */
function sencilloHTML(L, i, x) {
  var p = x.ref, A = alimentosSencillos(L), h = "";
  h += '<div class="sen-g">' + x.items.filter(function (it) { return !it[3]; }).map(function (it) {
    var c = enCocido(it[0], it[1]);
    return '<div><b>' + esc(cantidad(it[0], it[1])) + "</b><span>" + esc(nombreSimple(it[0])) + (c ? ' <small>≈ ' + c + " g hecho</small>" : "") + "</span></div>";
  }).join("") + "</div>";
  var plato = x.items.filter(function (it) { return !it[3]; }), hecho = 0;
  plato.forEach(function (it) { hecho += pesoHecho(it); });
  h += '<p class="peq mut" style="margin:6px 0 0">En el plato, ya hecho: unos <b>' + Math.round(hecho / 10) * 10 + " g</b> · " + num(sumaMacros(plato).k) + " kcal</p>";
  h += aparteHTML(x.items);
  if (p.pre) h += '<p class="peq" style="margin:6px 0 0">Antes del gym: poca grasa y la proteína justa; lo demás va a la cena.</p>';
  h += '<ul class="sen-pasos">' + p.pasos.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  function fila(t, tit, lista, actual, sinOpc) {
    if (!lista.length && !sinOpc) return "";
    return '<div class="sen-f"><span>' + tit + '</span><div class="sen-c">' + (sinOpc ? '<button class="chip' + (!actual ? " on" : "") + '"' + attrs({ a: "sen", l: L, i: i, k: x.key, t: t, id: "" }) + ">Sin</button>" : "") +
      lista.map(function (id) { return '<button class="chip' + (id === actual ? " on" : "") + '"' + attrs({ a: "sen", l: L, i: i, k: x.key, t: t, id: id }) + ">" + esc(nombreSimple(id)) + "</button>"; }).join("") + "</div></div>";
  }
  /* Si el cierre del día le ha quitado el hidrato (ya lo comiste antes), no se marca como si lo llevara */
  var conC = p.el.c && x.items.some(function (it) { return it[0] === p.el.c && !it[3]; });
  h += fila("p", "Proteína", A.p, p.el.p) + fila("c", "Hidrato", A.c, conC ? p.el.c : null) + fila("v", "Verdura", A.v, p.el.v, true);
  if (p.el.c && !conC) h += '<p class="peq mut" style="margin:6px 0 0">Hoy este plato va sin hidrato: el del día ya lo has comido antes.</p>';
  h += '<div class="acciones"><button class="btn sec"' + attrs({ a: "otra", l: L, i: i, k: x.key }) + ">" + I.cambiar + "Me hago otra cosa</button>" +
    '<button class="btn sec"' + attrs({ a: "postre", l: L, i: i, k: x.key }) + ">" + I.libro + "Añadir postre</button>" +
    '<button class="btn sec"' + attrs({ a: "fuera", l: L, i: i, k: x.key }) + ">" + I.fuera + "No la cocino yo</button></div>";
  return h;
}

function avisosHoy(d) {
  var h = "", L = lunesDe(d), sig = sumaDias(L, 7), pend = proximaPendiente(ahora());
  if (pend) {
    h += '<div class="aviso" style="--ac:var(--fuego)"><div class="ico">' + I.semana + '</div><div style="flex:1"><h3>¿Qué turno tienes la semana que viene?</h3><p class="sub" style="margin:2px 0 12px">Semana del ' + fechaCorta(pend) + ". Elígelo y te dejo listos el menú y la compra.</p>" + botonesTurno("gen", pend) +
      '<button class="btn sec peq mt"' + attrs({ a: "ir-plan", l: pend }) + ">Elegir días libres y de gym</button></div></div>";
  }
  [sig, L].forEach(function (w) {
    if (!S.semanas[w]) return;
    var info = infoCompra(w), hoyIso = iso(d);
    if (info.compra === hoyIso) {
      var lc = listaCompra(w), quedan = lc.filter(function (x) { return !x.desp && !x.ok && x.compra > 0; }).length;
      /* Con la lista marcada entera, el aviso desaparece */
      if (quedan) h += '<div class="aviso" style="--ac:var(--ok)"><div class="ico">' + I.compra + '</div><div style="flex:1"><h3>Hoy toca compra · ' + esc(info.compraHora) + '</h3><p class="sub" style="margin:2px 0 10px">' + quedan + (quedan === 1 ? " cosa" : " cosas") + ' en la lista.</p><div class="fila"><button class="btn peq"' + attrs({ a: "ir", tab: "compra", l: w }) + '>Abrir la lista</button><button class="btn sec peq"' + attrs({ a: "compra-todo", l: w }) + ">Ya la he hecho</button></div></div></div>";
    }
    if (info.prep === hoyIso) {
      var t = tandaSemana(w);
      var stt = S.tanda[w] || {}, porHacer = t.lotes.filter(function (l) { return !stt[l.p.id]; });
      if (porHacer.length) h += '<div class="aviso" style="--ac:var(--c-desayuno)"><div class="ico">' + I.cocina + '</div><div style="flex:1"><h3>Hoy toca tanda · ' + esc(info.prepHora) + '</h3><p class="sub" style="margin:2px 0 10px">' + porHacer.map(function (l) { return esc(l.p.n); }).join(" · ") + '</p><div class="fila"><button class="btn peq"' + attrs({ a: "ir", tab: "cocina", l: w }) + '>Qué cocinar</button><button class="btn sec peq"' + attrs({ a: "tanda-todo", l: w }) + ">Ya está hecha</button></div></div></div>";
    }
  });
  /* Para mañana: lo que hay que dejar hecho antes de dormir (a partir de las 14:00) */
  var pm = paraManana(d);
  if (pm.length && ahora().getHours() >= 14 || pm.length && ahora().getHours() < 6) {
    h += '<div class="aviso" style="--ac:var(--t-n)"><div class="ico">' + I.copo + '</div><div><h3>Antes de dormir</h3><p class="sub" style="margin:2px 0 0">' + pm.map(esc).join("<br>") + "</p></div></div>";
  }
  return h;
}

/* Lo que conviene dejar listo hoy para mañana: sacar del congelador y preparar el táper que no viene de la tanda */
function paraManana(hoy) {
  var r = [], man = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 1), L = lunesDe(man), i = idxDia(man), sem = S.semanas[L];
  sacarCongelador(hoy).forEach(function (s) { r.push("Pasa a la nevera " + s.p.n.toLowerCase() + ", para la " + (s.comida === "comida" ? "comida" : "cena") + " de mañana."); });
  /* Mañana toca tanda: lo que hay que dejar hecho esta noche (el adobo de los burritos…) */
  [L, sumaDias(L, 7)].forEach(function (w) {
    if (!S.semanas[w] || infoCompra(w).prep !== iso(man)) return;
    (tandaSemana(w) || { lotes: [] }).lotes.forEach(function (l) { if (l.p.prev) r.push("Mañana hay tanda de " + l.p.n.toLowerCase() + ". " + l.p.prev); });
  });
  if (sem) {
    var dia = sem.dias[i], k = TURNOS[dia.t] && TURNOS[dia.t].trabajo;
    if (k && !dia.fuera[k]) {
      var p = plato(dia[k]), lote = (tandaSemana(L) || { lotes: [] }).lotes.some(function (l) { return l.p.id === p.id; });
      if (!lote) r.push("Deja hecho el táper de mañana: " + p.n.toLowerCase() + ". Son " + p.min + " min.");
    }
  }
  return r;
}

function botonesTurno(accion, L) {
  return '<div class="turnos">' + ["m", "t", "n"].map(function (t) {
    return '<button class="turno-b t' + t + '"' + attrs({ a: accion, l: L, t: t }) + ">" + TURNOS[t].n + "<small>" + horaTurno(t) + "</small></button>";
  }).join("") + "</div>";
}
function horaTurno(t) { return { m: "07–15 h", t: "15–23 h", n: "23–07 h", l: "libre" }[t] || ""; }

/* ---------- SEMANA ---------- */
function semanaElegida() { var L = lunesDe(diaActivo()); return UI.sem === "sig" ? sumaDias(L, 7) : L; }
function selectorSemana() {
  var L = lunesDe(diaActivo()), sig = sumaDias(L, 7), w = semanaElegida();
  return '<div class="seg"><button class="' + (w === L ? "on" : "") + '"' + attrs({ a: "sem", s: "act" }) + ">Esta semana<small>" + fechaCorta(L) + " – " + fechaCorta(sumaDias(L, 6)) + "</small></button>" +
    '<button class="' + (w === sig ? "on" : "") + '"' + attrs({ a: "sem", s: "sig" }) + ">La que viene<small>" + fechaCorta(sig) + " – " + fechaCorta(sumaDias(sig, 6)) + "</small></button></div>";
}

function vSemana() {
  var w = semanaElegida(), sem = S.semanas[w];
  var h = cabecera("menú rotativo", "La <em>semana</em>");
  h += selectorSemana();
  if (!sem || (UI.plan && UI.plan.l === w)) return h + planificador(w);
  var hoyIso = iso(diaActivo());

  h += '<div class="strip">' + sem.dias.map(function (d, i) {
    var f = sumaDias(w, i);
    return '<button class="t' + d.t + (f === hoyIso ? " hoy" : "") + (diaCompleto(f) ? " ok" : "") + (i < desdeDia(sem) ? " antes" : "") + '"' + attrs({ a: "ir-dia", i: i }) + '><span class="l">' + DIAS_C[i] + '</span><span class="n">' + deIso(f).getDate() + '</span><span class="d"></span></button>';
  }).join("") + "</div>";

  var tp = turnoPrincipal(sem);
  h += '<div class="entre" style="margin:0 2px 14px"><div class="fila">' + (tp ? '<span class="chip turno t' + tp + '"><span class="dot" style="background:var(--tc)"></span>Turno de ' + TURNOS[tp].n.toLowerCase() + "</span>" : "") +
    '<span class="chip verde">' + I.gym + sem.dias.filter(function (d) { return d.gym; }).length + " días</span></div>" +
    "</div>" + '<div class="dos-b"><button class="btn sec"' + attrs({ a: "editar-plan", l: w }) + ">" + I.semana + 'Cambiar turnos</button><button class="btn sec"' + attrs({ a: "rehacer", l: w }) + ">" + I.cambiar + "Rehacer menú</button></div>";

  sem.dias.forEach(function (d, i) {
    var f = sumaDias(w, i), cd = comidasDia(w, i), porKey = {};
    cd.lista.forEach(function (x) { porKey[x.key] = x; });
    h += '<div id="d-' + i + '" class="card dcard t' + d.t + (f === hoyIso ? " hoy" : "") + (i < desdeDia(sem) ? " antes" : "") + '"><div class="dnum"><div class="n">' + deIso(f).getDate() + '</div><div class="l">' + DIAS[i].slice(0, 3) + '</div><span class="t">' + TURNOS[d.t].corto + "</span>" + (d.gym ? '<span class="g">' + I.gym + "</span>" : "") + "</div><div>";
    cd.lista.forEach(function (x) {
      var k = x.key, p = x.ref, esPlato = x.tipo === "plato";
      var color = esPlato ? COLORES_CAT[p.cat] : "var(--c-" + k + ")";
      h += '<button class="slot k-' + k + (x.hecho ? " hecho" : "") + '"' + attrs({ a: "receta", l: w, i: i, k: k }) + '><span class="k"><b>' + esc(x.hora) + "</b>" + etiquetaComida(x, d)[0].replace("Merienda-cena", "Cena").replace("Post-entreno", "Post") + '</span><span class="dot" style="background:' + color + '"></span><span class="n">' + esc(p.n) + '</span><span class="b">' +
        (x.fuera ? '<span class="mini">' + I.fuera + "</span>" : "") +
        (esPlato && p.batch ? '<span class="mini tanda">' + I.tanda + "</span>" : "") +
        (x.trabajo ? '<span class="mini">' + I.taper + "</span>" : "") + "</span></button>";
    });
    h += "</div></div>";
  });

  var cuenta = {};
  sem.dias.forEach(function (d) { [d.comida, d.cena].forEach(function (id) { var c = plato(id).cat; cuenta[c] = (cuenta[c] || 0) + 1; }); });
  h += tituloSec("Reparto de proteínas", "Esta semana <em>comes</em>");
  h += '<div class="card"><div class="resumen">';
  for (var c in cuenta) h += '<span class="chip"><span class="dot" style="background:' + COLORES_CAT[c] + '"></span>' + esc(CATEGORIAS[c].n) + ' <b class="mono">' + cuenta[c] + "</b></span>";
  h += '</div><p class="peq mut" style="margin:14px 0 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="mini tanda" style="display:inline-grid">' + I.tanda + '</span>de la tanda <span class="mini" style="display:inline-grid;margin-left:8px">' + I.taper + "</span>táper al trabajo</p></div>";
  return h;
}

function planificador(w) {
  var sem = S.semanas[w];
  if (!UI.plan || UI.plan.l !== w) {
    var t0 = S.cal[w] || turnoPrincipal(sem) || "m";
    UI.plan = { l: w, t: t0, dias: sem ? sem.dias.map(function (d) { return { t: d.t, gym: d.gym }; }) : diasPorDefecto(t0), editando: !!sem };
  }
  var P = UI.plan;
  var h = '<div class="card"><h2>' + (P.editando ? "Cambiar <em>turnos</em>" : "Planifica la <em>semana</em>") + '</h2><p class="sub">Elige el turno. Toca cada día para cambiarlo (M, T, N o L de libre) y marca los días de gym.</p>';
  h += '<div class="turnos">' + ["m", "t", "n"].map(function (t) {
    return '<button class="turno-b t' + t + (P.t === t ? " on" : "") + '"' + attrs({ a: "plan-turno", t: t }) + ">" + TURNOS[t].n + "<small>" + horaTurno(t) + "</small></button>";
  }).join("") + "</div>";
  h += '<div class="plan-dias">' + P.dias.map(function (d, i) {
    return '<div class="pd t' + d.t + '"><span class="dn">' + DIAS_C[i] + "</span><button" + attrs({ a: "plan-dia", i: i }) + ">" + TURNOS[d.t].corto + '</button><button class="g' + (d.gym ? " on" : "") + '"' + attrs({ a: "plan-gym", i: i }) + ">GYM</button></div>";
  }).join("") + "</div>";
  h += '<button class="btn fuego ancho"' + attrs({ a: "plan-ok" }) + ">" + (P.editando ? "Guardar turnos" : "Generar menú y compra") + "</button>";
  if (P.editando) h += '<button class="btn sec ancho mt"' + attrs({ a: "plan-cancel" }) + '>Cancelar</button><p class="peq mut" style="margin:12px 2px 0">Se mantienen los platos y se recolocan los tápers según los turnos nuevos.</p>';
  return h + "</div>";
}

/* ---------- COMPRA ---------- */
function semanaPorDefecto() { var L = lunesDe(diaActivo()); return S.semanas[sumaDias(L, 7)] ? "sig" : "act"; }

function vCompra() {
  if (!UI.sem) UI.sem = semanaPorDefecto();
  var w = semanaElegida();
  var h = cabecera("lista de la compra", "La <em>compra</em>");
  h += '<details class="pasos como"><summary>Cómo se usa</summary><ol class="peq">' +
    "<li>Arriba eliges la semana: <b>esta</b> o <b>la que viene</b>. Compra para la que vas a cocinar.</li>" +
    "<li>Las cantidades ya salen de tus calorías y tu proteína: no hace falta sumar nada.</li>" +
    "<li>Va separada por tienda (mercado y Lidl) y por pasillo. Toca cada cosa al meterla en el carro.</li>" +
    "<li>¿Ya lo tienes en casa? Toca «lo tengo…» y dime cuánto: lo descuento.</li>" +
    "<li>Si algo viene en paquete, te digo cuántos coger y cuánto te sobra para la semana siguiente.</li>" +
    "<li><b>La despensa</b> (aceite, avena, whey…) y <b>las especias</b> solo si te faltan: ábrelas y revisa antes de salir.</li>" +
    "<li>Carne, pescado, patata y verdura se pesan en crudo; las latas, escurridas. Si coges otra marca, pon su etiqueta en Ajustes › Alimentos.</li>" +
    "<li>Al volver, toca <b>«Ya he comprado»</b>: dime qué no cogiste y qué cogiste en su lugar (pavo por pollo…). Recalculo los gramos de las recetas y cambio los platos que ya no puedas hacer.</li>" +
    "<li>«Compartir» manda la lista por mensaje; «Desmarcar» la deja a cero.</li>" +
    "<li>¿Compras y cocinas el mismo día? Pon los dos el mismo día en Ajustes › Compra y tanda.</li></ol></details>";
  h += selectorSemana();
  if (!S.semanas[w]) return h + vacio(w);
  var info = infoCompra(w), lista = listaCompra(w);
  var compra = lista.filter(function (x) { return !x.desp; }), desp = lista.filter(function (x) { return x.desp; });
  var tot = compra.filter(function (x) { return x.compra > 0; }).length, ok = compra.filter(function (x) { return x.ok && x.compra > 0; }).length;
  var pct = tot ? Math.round(ok / tot * 100) : 0, dc = deIso(info.compra);
  h += '<section class="hero"><div class="entre" style="align-items:flex-end"><div class="grande-num"><span data-n="' + pct + '">' + pct + "</span><small>%</small></div>" +
    '<div style="text-align:right"><div style="font:400 26px/1.05 var(--serif)">' + DIAS[idxDia(dc)] + " " + dc.getDate() + '</div><div class="peq" style="opacity:.88;margin-top:4px">' + esc(info.compraHora) + " · " + ok + " de " + tot + '</div></div></div><div class="barra-b"><i style="width:' + pct + '%"></i></div>' +
    '<div class="fila"><button class="btn blanco peq"' + attrs({ a: "compartir", l: w }) + ">" + I.share + 'Compartir</button><button class="btn vidrio peq"' + attrs({ a: "compra-reset", l: w }) + ">Desmarcar</button></div>" +
    (ok ? '<button class="btn blanco ancho mt"' + attrs({ a: "fin-compra", l: w }) + ">Ya he comprado: ajustar a lo que cogí</button>" : "") + "</section>";

  var porTienda = {}, ordenT = [];
  compra.forEach(function (x) { if (!porTienda[x.tienda]) { porTienda[x.tienda] = []; ordenT.push(x.tienda); } porTienda[x.tienda].push(x); });
  ordenT.sort(function (a, b) { return TIENDAS.indexOf(a) - TIENDAS.indexOf(b); });
  ordenT.forEach(function (t) {
    var its = porTienda[t], hechos = its.filter(function (x) { return x.ok; }).length;
    h += '<div class="tienda-t"><h2>' + (t === "Mercado" ? "El <em>mercado</em>" : "<em>" + esc(t) + "</em>") + "</h2><span>" + hechos + "/" + its.length + "</span></div>";
    var sec = null, abierto = false;
    its.forEach(function (x) {
      if (x.a.sec !== sec) { if (abierto) h += "</div>"; sec = x.a.sec; h += '<div class="sec-t">' + SECCIONES[sec].n + '</div><div class="lista">'; abierto = true; }
      h += itemCompra(w, x);
    });
    if (abierto) h += "</div>";
  });
  if (desp.length) {
    h += '<details class="desp"><summary><div class="tienda-t"><h2>La <em>despensa</em></h2><span>solo si te falta · ' + desp.length + "</span></div></summary>";
    h += '<div class="lista">' + desp.map(function (x) { return itemCompra(w, x); }).join("") + "</div></details>";
  }
  var esps = especiasSemana(w), stc = S.compra[w] || { ok: {} };
  if (esps.length) {
    h += '<details class="desp"><summary><div class="tienda-t"><h2>Las <em>especias</em></h2><span>revisa que tienes · ' + esps.length + "</span></div></summary>";
    h += '<div class="lista">' + esps.map(function (e) {
      var k = "e:" + e.id, ok = !!stc.ok[k];
      return '<div class="item' + (ok ? " ok" : "") + '"><button class="check' + (ok ? " on" : "") + '"' + attrs({ a: "compra-ok", l: w, id: k }) + ' aria-label="Marcar">' + I.check + "</button>" +
        '<div class="txt"' + attrs({ a: "compra-ok", l: w, id: k }) + '><div class="nm"><span>' + esc(e.n) + '</span></div><div class="dt">' + esc(e.platos.slice(0, 2).join(" · ")) + (e.platos.length > 2 ? " y " + (e.platos.length - 2) + " más" : "") + "</div></div>" +
        '<div class="qty">' + e.platos.length + "<small>" + (e.platos.length === 1 ? "plato" : "platos") + "</small></div></div>";
    }).join("") + "</div></details>";
  }
  h += '<p class="nota">Las cantidades ya están calculadas para tu objetivo. Carne, pescado, patata y verdura se pesan en crudo; las latas, escurridas. ¿Ya tienes algo en casa? Toca «lo tengo…» y lo descuento.</p>';
  return h;
}

/* Especias que pide el menú de la semana, con los platos que las usan */
function especiasSemana(w) {
  var sem = S.semanas[w], m = {};
  if (!sem) return [];
  sem.dias.forEach(function (d, i) {
    if (i < desdeDia(sem)) return;
    comidasDia(w, i).lista.forEach(function (x) {
      if (x.fuera || !x.ref.esp) return;
      x.ref.esp.forEach(function (e) { (m[e] = m[e] || []).indexOf(x.ref.n) < 0 && m[e].push(x.ref.n); });
    });
  });
  return Object.keys(m).map(function (e) { return { id: e, n: ESPECIAS[e] ? ESPECIAS[e].n : e, platos: m[e] }; })
    .sort(function (a, b) { return b.platos.length - a.platos.length || a.n.localeCompare(b.n, "es"); });
}

function vacio(w) {
  return '<div class="card vacio"><div class="big">¿Turno?</div><p class="sub">Esta semana aún no tiene menú. Dime tu turno y en un segundo está.</p><button class="btn fuego"' + attrs({ a: "ir-plan", l: w }) + ">Planificarla</button></div>";
}

function itemCompra(w, x) {
  var qty, det = "";
  if (x.falta <= 0) qty = "ya lo tienes";
  else if (x.packs) { var pk = x.a.pack.pk || ["envase", "envases"]; qty = x.packs + " " + pk[x.packs > 1 ? 1 : 0]; det = x.a.pack.n + " · usas " + cantidad(x.id, x.falta) + (x.sobra > 0.001 ? " · sobran " + cantidad(x.id, x.sobra) : ""); }
  else qty = cantidad(x.id, x.compra);
  var sub = x.desp ? "Esta semana usas " + cantidad(x.id, x.usa) : "";
  return '<div class="item' + (x.ok ? " ok" : "") + (x.falta <= 0 ? " cero" : "") + (UI.flash === "c|" + x.id ? " recien" : "") + '"><button class="check' + (x.ok ? " on" : "") + '"' + attrs({ a: "compra-ok", l: w, id: x.id }) + ' aria-label="Marcar">' + I.check + "</button>" +
    '<div class="txt"' + attrs({ a: "compra-ok", l: w, id: x.id }) + '><div class="nm"><span>' + esc(x.a.n) + "</span></div>" + (sub ? '<div class="dt">' + sub + "</div>" : "") + (det ? '<div class="dt">' + esc(det) + "</div>" : "") + "</div>" +
    '<div class="qty">' + esc(qty) + '<button class="tengo' + (x.tengo ? " si" : "") + '"' + attrs({ a: "tengo", l: w, id: x.id }) + ">" + (x.tengo ? "tengo " + esc(cantidad(x.id, x.tengo)) : "lo tengo…") + "</button></div></div>";
}

function textoCompra(w) {
  var lista = listaCompra(w).filter(function (x) { return !x.desp && x.falta > 0; });
  var t = "Compra · semana del " + fechaCorta(w) + "\n", tienda = null;
  lista.sort(function (a, b) { return TIENDAS.indexOf(a.tienda) - TIENDAS.indexOf(b.tienda) || SECCION_ORDEN.indexOf(a.a.sec) - SECCION_ORDEN.indexOf(b.a.sec); });
  lista.forEach(function (x) {
    if (x.tienda !== tienda) { tienda = x.tienda; t += "\n" + tienda.toUpperCase() + "\n"; }
    var q = x.packs ? x.packs + " × " + x.a.pack.n : cantidad(x.id, x.compra);
    t += (x.ok ? "✓ " : "· ") + x.a.n + " — " + q + "\n";
  });
  return t;
}

/* ---------- COCINA ---------- */
function vCocina() {
  if (!UI.sem) UI.sem = semanaPorDefecto();
  var w = semanaElegida();
  var h = cabecera("tanda y tápers", "La <em>cocina</em>");
  h += '<details class="pasos como"><summary>Cómo se usa</summary><ol class="peq">' +
    "<li><b>Día de tanda</b>: los platos que se cocinan juntos, de una vez, ya con los gramos de toda la tanda. Cada plato dice qué día se come y si va a la nevera o al congelador.</li>" +
    "<li>Lo de los tres primeros días, a la nevera. El resto, al congelador en tápers con nombre y fecha.</li>" +
    "<li>Lo congelado: pásalo a la nevera la noche antes. Se calienta en el micro tapado, removiendo a mitad.</li>" +
    "<li>Reparte cada plato en tantos tápers como comidas: si sale «Lun cena · Vie comida», son dos tápers iguales.</li>" +
    "<li><b>Al momento</b>: platos rápidos que no merece la pena hacer antes (pescado, salteados). Se hacen ese día en 15–25 min.</li>" +
    "<li>Abre «Pasos» en cada plato: orden, tiempos y especias.</li>" +
    "<li>Si un día comes fuera y el táper ya estaba hecho, queda en «Tápers guardados» para otro día.</li></ol></details>";
  h += selectorSemana();
  if (!S.semanas[w]) return h + vacio(w);
  var t = tandaSemana(w), dp = deIso(t.info.prep), st = S.tanda[w] || {};
  var hechos = t.lotes.filter(function (l) { return st[l.p.id]; }).length;
  h += '<section class="hero"><div class="entre" style="align-items:flex-end"><div><div class="kicker" style="color:rgba(255,255,255,.85)">Día de tanda</div><div style="font:400 36px/1 var(--serif);margin-top:8px">' + DIAS[idxDia(dp)] + " " + dp.getDate() + '</div><div class="peq" style="opacity:.88;margin-top:4px">' + esc(t.info.prepHora) + " · " + (t.lotes.length ? t.lotes.length + (t.lotes.length === 1 ? " plato" : " platos") : "nada que preparar") + '</div></div><div class="grande-num" style="font-size:62px"><span data-n="' + hechos + '">' + hechos + "</span><small>/" + t.lotes.length + "</small></div></div>" +
    '<p class="peq" style="margin:14px 0 0;opacity:.92">' + (t.lotes.length ? "Lo de los tres primeros días va a la nevera. El resto, al congelador en tápers con nombre y fecha: así aguanta perfecto." : "Esta semana no hay tanda: todo se cocina en el momento.") + "</p></section>";

  t.lotes.forEach(function (l, n) {
    var hecho = !!st[l.p.id];
    h += '<div class="card lote' + (hecho ? " hecho" : "") + (UI.flash === "t|" + l.p.id ? " recien" : "") + '"><div class="idx">' + (n + 1 < 10 ? "0" : "") + (n + 1) + '</div><div><div class="entre" style="align-items:flex-start"><h3>' + esc(l.p.n) + '</h3><button class="check' + (hecho ? " on" : "") + '"' + attrs({ a: "tanda-ok", l: w, id: l.p.id }) + ">" + I.check + "</button></div>";
    h += '<div class="raciones">' + l.raciones.map(function (r) {
      return '<span class="chip ' + (r.donde === "nevera" ? "verde" : "") + '"' + (r.donde === "congelador" ? ' style="background:color-mix(in srgb,var(--t-n) 14%,transparent);color:var(--t-n)"' : "") + ">" + (r.donde === "congelador" ? I.copo : "") + DIAS[r.d].slice(0, 3) + " " + (r.comida === "comida" ? "comida" : "cena") + " · " + r.donde + "</span>";
    }).join("") + "</div>";
    h += '<div class="tabla-ing">' + Object.keys(l.items).filter(function (id) { return alimento(id).sec !== "pan"; }).map(function (id) { return "<div><span>" + esc(alimento(id).n) + "</span><b>" + esc(cantidad(id, l.items[id])) + "</b></div>"; }).join("") + "</div>";
    h += '<button class="btn sec peq"' + attrs({ a: "receta-id", id: l.p.id }) + ">" + I.libro + "Pasos</button></div></div>";
  });

  if (S.cfg.sencillo) {
    /* Menú sencillo: qué toca cada día, con los gramos */
    h += tituloSec("Menú sencillo", "Cada <em>día</em>");
    h += '<div class="lista">';
    S.semanas[w].dias.forEach(function (d, i) {
      if (i < desdeDia(S.semanas[w])) return;
      comidasDia(w, i).lista.forEach(function (x) {
        if (!x.ref.sencillo) return;
        h += '<div class="item"><div class="txt"><div class="nm">' + DIAS[i].slice(0, 3) + " · " + (x.key === "comida" ? "comida" : "cena") + " · " + esc(x.ref.n) + '</div><div class="dt">' +
          x.items.filter(function (it) { return it[2] === "p" || it[2] === "c"; }).map(function (it) { return esc(cantidad(it[0], it[1]) + " " + nombreSimple(it[0]).toLowerCase()); }).join(" · ") + "</div></div></div>";
      });
    });
    h += "</div>";
    h += '<p class="nota">¿Quieres adelantar? Hornea de una vez la patata o la batata de 2–3 días y guárdala en la nevera; la carne y el pescado, mejor hechos en el momento (5–15 min).</p>';
  }
  var momento = {};
  if (!S.cfg.sencillo) S.semanas[w].dias.forEach(function (d, i) { if (i < desdeDia(S.semanas[w])) return; [["comida", d.comida], ["cena", d.cena]].forEach(function (x) { var p = plato(x[1]); if (!p.batch && !d.fuera[x[0]]) (momento[p.id] = momento[p.id] || { p: p, dias: [] }).dias.push(DIAS[i].slice(0, 3)); }); });
  var mm = Object.keys(momento);
  if (mm.length) {
    h += tituloSec("Rápidos, sin tanda", "Al <em>momento</em>");
    h += '<div class="lista">' + mm.map(function (id) {
      var x = momento[id];
      return '<button class="item"' + attrs({ a: "receta-id", id: id }) + '><span class="dot" style="background:' + COLORES_CAT[x.p.cat] + '"></span><div class="txt"><div class="nm">' + esc(x.p.n) + '</div><div class="dt">' + x.dias.join(", ") + '</div></div><div class="qty">' + x.p.min + " min</div></button>";
    }).join("") + "</div>";
  }

  h += tituloSec("Para otro día", "Tápers <em>guardados</em>");
  if (!S.tapers.length) h += '<p class="nota" style="margin-top:0">Si un día comes fuera y el táper ya estaba hecho, lo guardo aquí para que lo uses otro día.</p>';
  else h += '<div class="lista">' + S.tapers.map(function (tp, n) {
    return '<div class="item"><div class="txt"><div class="nm">' + esc(plato(tp.rec).n) + '</div><div class="dt">guardado el ' + fechaCorta(tp.fecha) + '</div></div><button class="btn sec peq"' + attrs({ a: "taper-quitar", n: n }) + ">Ya no está</button></div>";
  }).join("") + "</div>";
  h += '<p class="nota">A mitad de semana, mira si queda fruta, verdura y patata. El arroz va al micro en el momento, y las latas te sacan de cualquier apuro.</p>';
  h += recetario();
  return h;
}

/* Recetario: todos los platos por proteína, con buscador (por nombre o ingrediente) */
function recetario() {
  var fav = {}, veto = {}; S.fav.forEach(function (x) { fav[x] = 1; }); S.veto.forEach(function (x) { veto[x] = 1; });
  var h = tituloSec("Todos los platos · " + PLATOS.length, "El <em>recetario</em>");
  h += '<input id="rec-q" class="busca" type="search" placeholder="Busca un plato o ingrediente" autocomplete="off" autocorrect="off" value="' + esc(UI.recQ || "") + '">';
  h += '<p class="peq mut" id="rec-nada" style="display:none;margin:10px 4px">Nada con eso.</p>';
  for (var cat in CATEGORIAS) {
    var ps = PLATOS.filter(function (p) { return p.cat === cat; }).sort(function (a, b) { return (fav[b.id] || 0) - (fav[a.id] || 0) || (veto[a.id] || 0) - (veto[b.id] || 0) || (a.nivel || 2) - (b.nivel || 2) || a.n.localeCompare(b.n, "es"); });
    if (!ps.length) continue;
    h += '<details class="desp rec"><summary><div class="tienda-t"><h2><span class="dot" style="background:' + COLORES_CAT[cat] + ';margin-right:10px;vertical-align:middle"></span>' + esc(CATEGORIAS[cat].n) + "</h2><span>" + ps.length + "</span></div></summary>";
    h += '<div class="lista">' + ps.map(function (p) {
      var txt = (p.n + " " + p.ing.map(function (it) { return alimento(it[0]).n; }).join(" ")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return '<button class="item' + (veto[p.id] ? " vetado" : "") + '"' + attrs({ a: "receta-id", id: p.id, txt: txt }) + '><div class="txt"><div class="nm">' + (fav[p.id] ? '<span class="estrella">' + I.star + "</span>" : "") + esc(p.n) + '</div><div class="dt">' +
        [p.nivel === 1 ? "sencilla" : "elaborada", p.batch ? "tanda" : "al momento", p.fake ? "capricho" : "", p.nivel === 1 ? "" : p.co || "", veto[p.id] ? "vetado" : ""].filter(Boolean).join(" · ") + '</div></div><div class="qty">' + p.min + " min</div></button>";
    }).join("") + "</div></details>";
  }
  return h;
}
function filtrarRecetario() {
  var q = (UI.recQ || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), hay = 0;
  document.querySelectorAll("details.rec").forEach(function (d) {
    var n = 0;
    d.querySelectorAll(".item").forEach(function (it) { var si = !q || it.dataset.txt.indexOf(q) >= 0; it.style.display = si ? "" : "none"; if (si) n++; });
    d.style.display = n ? "" : "none"; hay += n;
    if (q) d.open = n > 0;
  });
  var nada = $("#rec-nada"); if (nada) nada.style.display = hay ? "none" : "";
}

/* ---------- AJUSTES ---------- */
/* Avisos push: los manda GitHub Actions (avisos.yml en tu repo privado) con las claves de avisos.json */
function pushVale() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
function idDispositivo() {
  var id = null; try { id = localStorage.getItem("sofrito-dispositivo"); } catch (e) {}
  if (!id) { id = Math.random().toString(36).slice(2, 10); try { localStorage.setItem("sofrito-dispositivo", id); } catch (e) {} }
  return id;
}
/* Canal de avisos: "iphone" = los programa Scriptable a la hora exacta; "web" = push desde GitHub Actions (cada hora, sin garantía) */
function canalAvisos() {
  var a = S.cfg.avisos || {};
  return a.canal || "web";
}
function htmlAvisos() {
  var c = S.cfg, x, mio = !!(S.push && S.push.subs && S.push.subs[idDispositivo()]), canal = canalAvisos();
  x = '<div class="subgrupo" style="margin-top:0">Cómo te llegan</div><div class="seg seg2">' +
    '<button class="' + (canal === "iphone" ? "on" : "") + '"' + attrs({ a: "avi-canal", c: "iphone" }) + ">En el iPhone<small>Scriptable · hora exacta</small></button>" +
    '<button class="' + (canal === "web" ? "on" : "") + '"' + attrs({ a: "avi-canal", c: "web" }) + ">Avisos web<small>GitHub · cada hora</small></button></div>";
  x += '<p class="peq mut" style="margin:0 0 6px">' + (canal === "iphone"
    ? "Los programa el widget de Scriptable en tu iPhone cada vez que se actualiza: llegan a su hora aunque no abras nada. Necesitas el widget puesto."
    : "Los manda GitHub revisando tu plan cada hora. GitHub no garantiza esa hora: a veces se retrasan o se saltan.") + "</p>";
  x += campoSw("La comida que viene", canal === "iphone" ? "10 min antes, con plato y macros" : "Qué toca y si es del táper", "avisos.comidas", c.avisos.comidas !== false) +
    campoSw("Para mañana", "A las 21:00: congelador y táper", "avisos.manana", c.avisos.manana !== false) +
    campoSw("Compra y tanda", "Una hora antes", "avisos.compra", c.avisos.compra !== false) +
    campoSw("Planificar", "Si la semana que viene no tiene turno", "avisos.planificar", c.avisos.planificar !== false);
  x += '<div class="subgrupo">' + (canal === "iphone" ? "Avisos web en este móvil" : "Activar en este móvil") + "</div>";
  if (canal === "iphone") x += '<p class="peq mut" style="margin:0 0 6px">Solo para el resultado de las comidas de fuera (cuando Claude termina de calcular).</p>';
  if (!pushVale()) return x + '<p class="peq mut" style="margin:0">Necesitan la app añadida a la pantalla de inicio (Compartir › Añadir a pantalla de inicio) y abrirla desde el icono.</p>';
  if (!NUBE.repo()) return x + '<p class="peq mut" style="margin:0">Conecta antes tu repositorio privado (abajo, en Copia en GitHub): los avisos salen de ahí.</p>';
  var neg = Notification.permission === "denied";
  x += '<div class="acciones" style="margin-top:4px">' + (mio
    ? '<button class="btn sec"' + attrs({ a: "avi-prueba" }) + ">Probar aviso</button>" + '<button class="btn sec"' + attrs({ a: "avi-off" }) + ">Desactivar aquí</button>"
    : '<button class="btn"' + attrs({ a: "avi-on" }) + ">Activar avisos web</button>") + "</div>";
  x += '<p class="peq mut" id="avi-msg" role="status" style="margin:8px 0 0">' + (mio ? "Activos en este móvil." : neg ? "Permiso denegado: actívalo en Ajustes del iPhone › Notificaciones › Lar." : "") + "</p>";
  return x;
}
function aviMsg(t) { var m = document.getElementById("avi-msg"); if (m) m.textContent = t; }
function b64aU8(b) {
  var pad = "=".repeat((4 - b.length % 4) % 4), raw = atob((b + pad).replace(/-/g, "+").replace(/_/g, "/")), o = new Uint8Array(raw.length);
  for (var i = 0; i < raw.length; i++) o[i] = raw.charCodeAt(i);
  return o;
}
function activarAvisos() {
  aviMsg("Un momento…");
  var perm; try { perm = Notification.requestPermission(); } catch (e) { perm = Promise.resolve("denied"); } /* dentro del toque, para iOS */
  var espera = new Promise(function (r) { setTimeout(function () { r("denied"); }, 8000); });
  var pub;
  Promise.race([Promise.resolve(perm), espera]).then(function (p) {
    if (p !== "granted") throw new Error("perm");
    return NUBE.leerArchivo("avisos.json");
  }).then(function (f) {
    var j = null; try { j = f && JSON.parse(f.texto); } catch (e) {}
    pub = j && j.vapid && j.vapid.public; if (!pub) throw new Error("claves");
    return navigator.serviceWorker.ready;
  }).then(function (reg) {
    return reg.pushManager.getSubscription().then(function (v) { return v ? v.unsubscribe().then(function () { return reg; }) : reg; });
  }).then(function (reg) {
    return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64aU8(pub) });
  }).then(function (sub) {
    var j = sub.toJSON();
    S.push = S.push || { subs: {} }; S.push.subs = S.push.subs || {};
    S.push.subs[idDispositivo()] = { endpoint: j.endpoint, keys: j.keys, alta: iso(new Date()) };
    guardar(); FX.s("logro"); render(); toast("Avisos activados");
  }).catch(function (e) {
    var m = String(e && e.message);
    aviMsg(m === "perm" ? "Sin permiso. Puedes darlo en Ajustes del iPhone › Notificaciones › Lar."
      : m === "claves" ? "No encuentro avisos.json en tu repositorio. Lanza el workflow Avisos una vez (Actions › Avisos › Run workflow) y vuelve."
      : "No se pudo activar. Comprueba la conexión.");
  });
}
function desactivarAvisos() {
  navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); })
    .then(function (s) { return s ? s.unsubscribe() : true; }).catch(function () {})
    .then(function () { if (S.push && S.push.subs) delete S.push.subs[idDispositivo()]; guardar(); render(); toast("Avisos desactivados en este móvil"); });
}

function campoNum(label, sub, path, val, unidad) {
  return '<div class="campo"><label>' + label + (sub ? "<small>" + sub + "</small>" : "") + '</label><div class="fila"><input class="inp" inputmode="numeric" type="number" value="' + esc(val == null ? "" : val) + '"' + attrs({ cfg: path }) + ">" + (unidad ? '<span class="peq mut">' + unidad + "</span>" : "") + "</div></div>";
}
function campoSw(label, sub, path, val) {
  return '<div class="campo"><label>' + label + (sub ? "<small>" + sub + "</small>" : "") + '</label><label class="sw"><input type="checkbox" switch' + (val ? " checked" : "") + attrs({ cfg: path, tipo: "bool" }) + "><span></span></label></div>";
}
function selDia(path, val) {
  return '<select class="sel"' + attrs({ cfg: path, tipo: "int" }) + ">" + DIAS.map(function (d, i) { return '<option value="' + i + '"' + (i === val ? " selected" : "") + ">" + d + "</option>"; }).join("") + "</select>";
}
function selCfg(path, opts, val, tipo) {
  return '<select class="sel"' + attrs({ cfg: path, tipo: tipo || "" }) + ">" + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
}
function inHora(path, val) { return '<input class="inp time" type="time" value="' + esc(val) + '"' + attrs({ cfg: path, tipo: "str" }) + ">"; }
function puntoNube() {
  var e = NUBE.estado(), c = !NUBE.repo() ? "var(--line)" : e.fase === "error" ? "var(--fuego)" : e.fase === "ok" && !NUBE.pendiente() ? "var(--ok)" : "#E8A23A";
  return '<span class="nube-pt" style="background:' + c + '"></span>';
}
function bloqueNube() {
  var e = NUBE.estado(), r = NUBE.repo(), x = "";
  if (!r) {
    var vieja = NUBE.antigua();
    if (vieja && !UI.nb.repo && !UI.nb.token) UI.nb = { repo: vieja.repo, token: vieja.token };
    if (vieja) x += '<p class="peq" style="margin:0 0 12px;color:var(--ok)"><b>He encontrado en este móvil la conexión de la Sofrito antigua.</b> Ya está rellenada: pulsa Conectar.</p>';
    x += '<p class="peq mut" style="margin:0 0 12px">Como en Okane: esta app es la carcasa pública y tus datos van a un repositorio privado tuyo. Si cambias de móvil, conectas el mismo repositorio y aparece todo.</p>';
    x += '<label class="nube-c"><span>Repositorio privado</span><input id="nb-repo" placeholder="usuario/Sofrito-Datos" autocapitalize="none" autocorrect="off" spellcheck="false" value="' + esc(UI.nb.repo || "") + '"></label>';
    x += '<label class="nube-c"><span>Token de acceso</span><input id="nb-token" type="password" placeholder="github_pat_…" autocapitalize="none" autocorrect="off" spellcheck="false" value="' + esc(UI.nb.token || "") + '"></label>';
    if (UI.nb.err) x += '<p class="peq" style="color:var(--fuego);margin:8px 0 0">' + esc(UI.nb.err) + "</p>";
    x += '<button class="btn" style="margin-top:12px;width:100%"' + attrs({ a: "nube-conectar" }) + ">Conectar</button>";
    x += '<button class="btn sec" style="margin-top:8px;width:100%"' + attrs({ a: "nube-pegar" }) + ">Pegar conexión copiada</button>";
    x += '<p class="peq mut" style="margin:12px 0 0">Token: GitHub › Settings › Developer settings › Fine-grained tokens. Acceso solo a ese repositorio, permiso <b>Contents: Read and write</b>. Se guarda solo en este móvil.</p>';
    return x;
  }
  var txt = e.fase === "subiendo" ? "Sincronizando…" : e.fase === "error" ? e.msg : e.fase === "offline" ? "Sin conexión: se subirá al volver" : NUBE.pendiente() ? "Cambios por subir" : e.hora ? "Al día · " + pad(e.hora.getHours()) + ":" + pad(e.hora.getMinutes()) : "Conectado";
  x += '<div class="campo"><label>' + esc(r) + "<small" + (e.fase === "error" ? ' style="color:var(--fuego)"' : "") + ">" + esc(txt) + "</small></label>" + puntoNube() + "</div>";
  x += '<div class="fila" style="margin-top:10px"><button class="btn sec peq"' + attrs({ a: "nube-sync" }) + ">Sincronizar ahora</button><button class=\"btn sec peq\" style=\"color:var(--fuego)\"" + attrs({ a: "nube-salir" }) + ">Desconectar</button></div>";
  x += '<button class="btn sec peq" style="margin-top:8px"' + attrs({ a: "nube-copiar" }) + ">Copiar conexión</button>";
  x += '<p class="peq mut" style="margin:8px 0 0">Antes de reinstalar o cambiar el icono, copia la conexión y pégala en la app nueva: cada icono de inicio guarda sus datos aparte. Lleva tu token (y la clave de Gemini si la tienes), así que pégala solo en Lar.</p>';
  return x;
}
function bloqueIA() {
  var x = "";
  if (!IA.activa()) {
    x += '<p class="peq mut" style="margin:0 0 12px">La Brasa contesta sola todo lo que sabe leer de tus datos. Con Gemini, también lo demás: le paso un resumen de tu día y tu semana, sin tu nombre. Hace como mucho ' + IA.tope + " consultas al día.</p>";
    x += '<label class="nube-c"><span>Clave de Gemini</span><input id="ia-clave" type="password" placeholder="AIza…" autocapitalize="none" autocorrect="off" spellcheck="false"></label>';
    if (UI.iaErr) x += '<p class="peq" style="color:var(--fuego);margin:8px 0 0">' + esc(UI.iaErr) + "</p>";
    x += '<button class="btn" style="margin-top:12px;width:100%"' + attrs({ a: "ia-conectar" }) + ">Conectar Gemini</button>";
    x += '<p class="peq mut" style="margin:12px 0 0">La clave se saca gratis en Google AI Studio › Get API key. Se guarda solo en este móvil. En Google Cloud puedes limitarla a la dirección de la app para que no sirva en otro sitio.</p>';
    return x;
  }
  x += '<div class="campo"><label>Gemini conectado<small>' + esc(IA.modelo()) + " · hoy " + IA.uso() + " de " + IA.tope + " consultas</small></label>" + '<span class="nube-pt" style="background:var(--ok)"></span></div>';
  x += '<div class="fila" style="margin-top:10px"><button class="btn sec peq"' + attrs({ a: "ia-probar" }) + '>Hablar con la Brasa</button><button class="btn sec peq" style="color:var(--fuego)"' + attrs({ a: "ia-quitar" }) + ">Quitar clave</button></div>";
  return x;
}
/* El sueño llega de la app Salud con un Atajo de iOS que sube un archivo a tu repositorio privado */
function bloqueSueno() {
  var u = SUENO.ultimo(), g = SUENO.guardado(), repo = NUBE.repo(), x = "";
  if (u) {
    var f = u.fin;
    x += '<div class="campo"><label>Has dormido ' + String(u.h).replace(".", ",") + " h<small>Despierto desde las " + pad(f.getHours()) + ":" + pad(f.getMinutes()) + " · lo manda el Atajo de Salud</small></label></div>";
  } else x += '<p class="peq mut" style="margin:0 0 10px">' + (g ? "El último sueño que llegó es de hace más de 20 horas, así que ahora calculo por tu turno." : "Sin datos de Salud calculo por tu turno a qué hora te has levantado (mañana 05:30, noche 14:00, el resto 09:00).") + " Con el Atajo, la Brasa sabe cuánto has dormido de verdad: con poco sueño la verás apagada y con buen descanso, con chispa.</p>";
  if (!repo) return x + '<p class="peq mut" style="margin:0">Para mandarlo hace falta tener conectada la Copia en GitHub.</p>';
  x += '<details class="pasos"><summary>Cómo montar el Atajo</summary><ol class="peq">' +
    "<li>En la app Atajos, crea uno nuevo llamado «Sueño a Lar».</li>" +
    "<li><b>Buscar muestras de Salud</b>: tipo <i>Análisis del sueño</i>, fecha de inicio <i>en las últimas 16 horas</i>, ordenar por <i>Fecha de inicio</i>, <i>más antiguo primero</i>, límite 1. De ahí saca la <b>Fecha de inicio</b>.</li>" +
    "<li>Otra igual, pero ordenando por <i>Fecha de finalización</i>, <i>más reciente primero</i>, límite 1. De ahí, la <b>Fecha de finalización</b>.</li>" +
    "<li><b>Formatear fecha</b> las dos en <i>ISO 8601</i> con la hora incluida.</li>" +
    '<li><b>Texto</b>: <code>{"inicio":"[inicio]","fin":"[fin]"}</code> con las dos fechas formateadas, y luego <b>Codificar en Base64</b> (saltos de línea: ninguno).</li>' +
    "<li><b>Formatear fecha</b> de la fecha actual con formato personalizado <code>yyyy-MM-dd</code>.</li>" +
    "<li><b>Obtener contenido de URL</b>: <code>https://api.github.com/repos/" + esc(repo) + "/contents/sueno/[fecha].json</code>, método <i>PUT</i>, cabecera <code>Authorization</code> = <code>Bearer</code> + tu token (el de la Copia en GitHub), cuerpo JSON con <code>message</code> = <i>sueño</i> y <code>content</code> = el texto en Base64.</li>" +
    "<li>En Automatización: <i>Al despertarte</i> (o al parar la alarma) → este atajo, sin preguntar.</li>" +
    "</ol><p class=\"peq mut\" style=\"margin:8px 0 0\">El token se queda en el Atajo, en tu iPhone. Si un día lo lanzas dos veces, el segundo falla sin más: ya había archivo ese día.</p></details>";
  return x;
}
function grupo(titulo, contenido, abierto, extra) { return '<details class="aj"' + (abierto ? " open" : "") + "><summary>" + titulo + (extra || "") + '</summary><div class="in">' + contenido + "</div></details>"; }

/* El peso en una frase: media, ritmo y qué hacer */
function textoPeso(tp) {
  var t = "Último: <b>" + num(tp.ultimo, 1) + " kg</b> (" + fechaCorta(tp.fecha) + ")";
  if (tp.media7) t += " · media de 7 días: <b>" + num(tp.media7, 1) + " kg</b>";
  if (tp.ritmo == null) return t + ". Con unas 3 pesadas por semana durante dos semanas te digo a qué ritmo vas.";
  var pc = num(Math.abs(tp.pct), 1).replace(".", ",");
  t += Math.abs(tp.ritmo) < 0.05 ? ". En dos semanas, la media no se ha movido. " : ". En dos semanas: " + (tp.ritmo <= 0 ? "−" : "+") + num(Math.abs(tp.ritmo), 1) + " kg/semana (" + (tp.ritmo <= 0 ? "−" : "+") + pc + " %). ";
  if (tp.pct <= -0.5 && tp.pct >= -1) t += "Ritmo bueno para perder grasa sin perder músculo (0,5–1 % por semana).";
  else if (tp.pct < -1) t += "Bajas rápido: más del 1 % por semana se lleva músculo." + (tp.propone ? " Propuesta: +100 kcal de hidrato." : "");
  else if (tp.pct > -0.25) t += "Parado." + (tp.propone ? " Antes de tocar nada: lo que no se apunta (bebidas, picoteo, fines de semana) y los pasos. Si eso está bien: −100 kcal de hidrato." : " Acabas de cambiar las kcal: espera a que pasen dos semanas.");
  else t += "Algo lento, pero baja: dale una semana más antes de tocar nada.";
  return t;
}

function vAjustes() {
  var c = S.cfg, hc = carbsObjetivo(), x;
  var h = cabecera("objetivo, rutina y datos", "Los <em>ajustes</em>"), G = {};

  var kg = c.peso, porKg = function (g) { return kg ? " · " + num(g / kg, 1) + " g/kg" : ""; };
  var es = estimacion();
  var tp = tendenciaPeso();
  x = campoNum("Peso", tp && tp.media7 ? "Media de 7 días; se actualiza al apuntar tu peso a la Brasa" : "Con él se comprueba todo por kilo. Apunta tu peso a la Brasa («peso 96,4») y saco la media", "peso", c.peso || "", "kg") +
    (tp ? '<div class="est"><p class="peq" style="margin:0">' + textoPeso(tp) + "</p>" + (tp.propone ? '<button class="chip mt"' + attrs({ a: "kcal-ajusta", d: tp.propone }) + ">" + (tp.propone > 0 ? "Subir" : "Bajar") + " 100 kcal (hidrato)</button>" : "") + "</div>" : "") +
    campoNum("Altura", "", "talla", c.talla || "", "cm") +
    campoNum("Edad", "", "edad", c.edad || "", "años") +
    '<div class="campo"><label>Sexo<small>Cambia la fórmula del gasto en reposo</small></label>' + selCfg("sexo", [["h", "Hombre"], ["m", "Mujer"]], c.sexo || "h", "str") + "</div>" +
    '<div class="campo"><label>Actividad</label>' + selCfg("actividad", ACTIVIDAD, c.actividad || 1.55, "") + "</div>" +
    '<div class="campo"><label>Objetivo</label>' + selCfg("meta", [["", "—"]].concat(Object.keys(METAS).map(function (k) { return [k, METAS[k].n]; })), c.meta || "", "str") + "</div>" +
    (es ? '<div class="est"><p class="peq" style="margin:0">Gastas unas <b>' + num(es.mant, 0) + " kcal</b> al día (±10 %). Para " + es.meta.n.toLowerCase() + ": <b>" + num(es.kcal, 0) + " kcal</b>" + (es.ajuste ? " (" + (es.ajuste > 0 ? "+" : "−") + num(Math.abs(es.ajuste), 0) + ")" : "") + " y <b>" + es.prot + " g</b> de proteína (" + num(es.pKg, 2) + ' g/kg).</p><p class="peq mut" style="margin:4px 0 0">Es una estimación. Pésate 2–3 veces por semana: si en 3 semanas la media no se mueve como toca, sube o baja 150 kcal.</p>' +
      ((c.kcal !== es.kcal || c.prot !== es.prot) ? '<button class="chip mt"' + attrs({ a: "usar-estimacion" }) + ">Usar " + num(es.kcal, 0) + " kcal y " + es.prot + " g</button>" : '<p class="peq mut" style="margin:4px 0 0">Ya la estás usando.</p>') + "</div>"
      : '<p class="peq mut" style="margin:0 0 6px">Con peso, altura, edad y objetivo te estimo las calorías.</p>') +
    campoNum("Calorías", "Vacío = hidratos pendientes", "kcal", c.kcal || "", "kcal") +
    campoNum("Proteína", (kg ? "Evidencia: 1,6–2,2 g/kg = " + Math.round(1.6 * kg) + "–" + Math.round(2.2 * kg) + " g" : "Pon tu peso para ver tu rango") + porKg(c.prot), "prot", c.prot, "g") +
    campoNum("Grasa", (c.kcal ? "Guías: 20–35 % de las kcal = " + Math.round(0.2 * c.kcal / 9) + "–" + Math.round(0.35 * c.kcal / 9) + " g" : "Orientativo 70-90 g") + porKg(c.grasa), "grasa", c.grasa, "g") +
    '<div class="campo"><label>Hidratos<small>(kcal − 4×prot − 9×grasa) ÷ 4' + (kg && hc != null ? " · " + num(hc / kg, 1) + " g/kg (fuerza: 3–7 g/kg)" : "") + '</small></label><b class="num">' + (hc == null ? "pendiente" : hc + " g") + "</b></div>" +
    campoSw("Ajustar raciones al objetivo", "Arroz, pasta, patata… para las kcal; la grasa, con huevo o crema de cacahuete, nunca con aceite", "ajusteHC", c.ajusteHC) +
    campoSw("Menú sencillo", "Comida y cena: proteína + hidrato + verdura de lo que has comprado, con sus gramos y cómo hacerlo. Apagado: recetas completas", "sencillo", c.sencillo) +
    '<div class="campo"><label>Tu pan<small>El que compras para las tostadas</small></label>' + selCfg("pan", [["pan", "Integral"], ["pan_centeno", "De centeno"], ["pan_molde", "De molde"], ["pan_barra", "Blanco (barra)"]], c.pan || "pan", "str") + "</div>" +
    campoNum("Peso de tu rebanada", "Pesa una: las recetas van en rebanadas", "rebanada", c.rebanada || 30, "g") +
    campoSw("Skyr de postre en la cena", "Si lo quitas, baja la proteína ~16 g", "postre", c.postre) +
    '<details class="pasos"><summary>De dónde salen estos números</summary><p class="peq">Proteína: 1,6–2,2 g/kg al día. Morton 2018 sitúa la meseta en 1,62 g/kg (IC 95 %: 1,03–2,20) y ve prudente ~2,2 g/kg; ISSN (Jäger 2017) da 1,4–2,0 como suficiente y 2,3–3,1 g/kg en déficit; ACSM/AND/DC 2016, 1,2–2,0. Por toma: 0,25 g/kg o 20–40 g cada 3–4 h (Jäger 2017); 0,4–0,55 g/kg en 4 tomas (Schoenfeld y Aragon 2018). Más por toma no se pierde: 100 g dan una respuesta mayor y más larga que 25 g (Trommelen 2023), así que repartir es práctico, no obligatorio. Después de entrenar: proteína en las 0–2 h siguientes; el momento del hidrato solo importa si vuelves a entrenar en menos de 4 h (ACSM/AND/DC 2016), por eso el post-entreno puede ser la comida. Antes de entrenar: 1–4 h antes, con hidrato y poca grasa, proteína y fibra (ACSM/AND/DC 2016). Ninguna guía da gramos de grasa: el tope de 15 g y los 0,4 g/kg de proteína cuando comes a 2 h 30 o menos son criterio de la app, no cifra de una guía. Hidratos en fuerza: 3–7 g/kg según volumen (los 5–7 g/kg vienen de deportes de resistencia). Grasa: 20–35 % de las kcal. Calorías: Mifflin-St Jeor (acierta dentro de ±10 % en la mayoría de adultos, Frankenfield 2005) por factor de actividad; para perder grasa sin perder músculo, 0,5–1 % del peso por semana (Helms 2014); recomposición = el ritmo más lento de ese rango. Ningún plato pasa del ~38 % de las kcal del día (criterio de la app). Alimentos: valores típicos de BEDCA; tu etiqueta manda.</p></details>' +
    '<p class="peq mut" style="margin:8px 0 0">Caseína: opcional, mezclada con el yogur o como toma aparte. No se suma.</p>';
  G.obj = grupo("Objetivo", x, true);

  x = campoSw("Sonidos", "Con el iPhone en silencio no suenan, solo vibra. No cortan tu música", "sonido", c.sonido) +
    campoSw("Vibración", "Al tocar. En iPhone necesita Ajustes › Sonidos y vibraciones › Vibración del sistema", "vibra", c.vibra) +
    '<div class="campo"><label>Comprobar<small>Si el interruptor nativo no vibra, la vibración del sistema está apagada en el iPhone</small></label><div class="fila" style="gap:10px"><button class="chip"' + attrs({ a: "probar-sonido" }) + '>Sonido</button><input type="checkbox" switch class="sw-nativo" aria-label="Prueba de vibración"></div></div>';
  G.son = grupo("Sonido y vibración", x);
  G.avi = grupo("Avisos", htmlAvisos());

  var L = lunesDe(diaActivo());
  x = '<p class="peq mut" style="margin:0 0 6px">Con el turno puesto, la semana se genera sola el ' + DIAS[c.planDia].toLowerCase() + " a las " + c.planHora + ".</p>";
  for (var k = 0; k < 8; k++) {
    var w = sumaDias(L, 7 * k), cur = S.cal[w] || (S.semanas[w] ? turnoPrincipal(S.semanas[w]) : "");
    x += '<div class="campo"><label>' + fechaCorta(w) + " – " + fechaCorta(sumaDias(w, 6)) + (k === 0 ? "<small>esta semana</small>" : k === 1 ? "<small>la que viene</small>" : "") + '</label><div class="fila" style="gap:4px">' +
      ["m", "t", "n"].map(function (t) { return '<button class="chip ' + (cur === t ? "on" : "") + '"' + attrs({ a: "cal", l: w, t: t }) + ">" + TURNOS[t].corto + "</button>"; }).join("") + "</div></div>";
  }
  G.cal = grupo("Calendario de turnos", x);

  x = "";
  ["m", "t", "n", "l"].forEach(function (t) {
    x += '<div class="subgrupo">' + TURNOS[t].n + (t !== "l" ? " · " + horaTurno(t) : "") + "</div>";
    [["desayuno", "Desayuno"], ["gym", "Gimnasio"], ["post", "Post-entreno"], ["comida", "Comida"], ["cena", "Merienda-cena"]].forEach(function (y) {
      x += '<div class="campo"><label>' + y[1] + (TURNOS[t].trabajo === y[0] ? "<small>táper al trabajo</small>" : "") + "</label>" + inHora("turnos." + t + "." + y[0], horario(t)[y[0]]) + "</div>";
    });
    var sg = (c.sinGym || {})[t] || SIN_GYM[t];
    x += '<div class="subgrupo">' + TURNOS[t].n + " · sin gym</div>";
    [["desayuno", "Desayuno"], ["comida", "Comida"], ["cena", "Merienda-cena"]].forEach(function (y) {
      x += '<div class="campo"><label>' + y[1] + (comeEnTrabajo(t, y[0], false) ? "<small>táper al trabajo</small>" : "") + "</label>" + inHora("sinGym." + t + "." + y[0], sg[y[0]]) + "</div>";
    });
  });
  G.hor = grupo("Horarios por turno", x);

  x = '<p class="peq mut" style="margin:0 0 4px">Según el turno de la semana en la que compras.</p>';
  ["m", "t", "n"].forEach(function (t) {
    var cf = c.compra[t];
    x += '<div class="subgrupo">' + TURNOS[t].n + "</div>" +
      '<div class="campo"><label>Compra</label><div class="fila">' + selDia("compra." + t + ".compraDia", cf.compraDia) + inHora("compra." + t + ".compraHora", cf.compraHora) + "</div></div>" +
      '<div class="campo"><label>Tanda</label><div class="fila">' + selDia("compra." + t + ".prepDia", cf.prepDia) + inHora("compra." + t + ".prepHora", cf.prepHora) + "</div></div>";
  });
  x += '<div class="subgrupo">Planificar la semana siguiente</div><div class="campo"><label>A partir de</label><div class="fila">' + selDia("planDia", c.planDia) + inHora("planHora", c.planHora) + "</div></div>";
  x += '<div class="subgrupo">Burritos de la semana</div>' +
    campoSw("Un burrito al día", "Tanda de 7 el día de la tanda: uno cada día, con ración fija. El relleno cambia cada semana (butter chicken, ternera, pavo, cerdo)", "burritos", c.burritos) +
    (c.burritos ? '<div class="campo"><label>En qué comida<small>En turno de noche, la comida es la de antes de salir</small></label>' + selCfg("burritoK", [["comida", "Comida"], ["cena", "Cena"]], c.burritoK || "comida", "str").replace('class="sel"', 'class="sel" style="min-width:8.5em"') + "</div>" +
      '<p class="peq mut" style="margin:4px 0 0">La semana que viene toca: ' + esc(plato(burritoDeSemana(sumaDias(lunesDe(ahora()), 7))).n) + ".</p>" : "");
  G.comp = grupo("Compra y tanda", x);

  x = '<div class="subgrupo">Días libres</div><div class="dias7">' + DIAS_C.map(function (d, i) { return '<button class="chip ' + (c.libres.indexOf(i) >= 0 ? "on" : "") + '"' + attrs({ a: "lista-dia", k: "libres", i: i }) + ">" + d + "</button>"; }).join("") + "</div>" +
    '<div class="subgrupo">Días de gym</div><div class="dias7">' + DIAS_C.map(function (d, i) { return '<button class="chip ' + (c.gymDias.indexOf(i) >= 0 ? "verde" : "") + '"' + attrs({ a: "lista-dia", k: "gymDias", i: i }) + ">" + d + "</button>"; }).join("") + "</div>" +
    '<p class="peq mut">Lo que sale por defecto al planificar. Cada semana lo puedes cambiar.</p>';
  G.dias = grupo("Días habituales", x);

  var tot = 0; for (var q in c.cuotas) tot += c.cuotas[q];
  x = "";
  for (var cat in CATEGORIAS) x += '<div class="campo"><label><span class="dot" style="margin-right:8px;background:' + COLORES_CAT[cat] + '"></span>' + CATEGORIAS[cat].n + '</label><div class="stepper"><button' + attrs({ a: "cuota", c: cat, d: -1 }) + ">−</button><b>" + c.cuotas[cat] + "</b><button" + attrs({ a: "cuota", c: cat, d: 1 }) + ">+</button></div></div>";
  x += '<div class="campo"><label>Tiempo máximo por plato<small>Solo salen platos de hasta ese tiempo</small></label><select class="sel"' + attrs({ cfg: "maxMin", tipo: "int" }) + ">" + [15, 20, 25, 30].map(function (m) { return '<option value="' + m + '"' + ((c.maxMin || 30) === m ? " selected" : "") + ">" + m + " min</option>"; }).join("") + "</select></div>";
  x += campoSw("Recetas elaboradas en el menú", "Por defecto solo entran las sencillas: proteína, hidrato y verdura en dos o tres pasos. Actívalo cuando quieras complicarte más", "elaboradas", c.elaboradas === true);
  x += campoSw("Caprichos fit", "Pollo tipo KFC, smash burger, pizza de tortilla… versión fácil y con tus macros", "caprichos", c.caprichos !== false);
  x += campoSw("Platos de tanda, por parejas", "Un plato de tanda sale 2 veces en la semana", "tandaDoble", c.tandaDoble) +
    '<p class="peq mut">14 = comida y merienda-cena de 7 días. Si sobran o faltan, se ajusta solo. Se aplica al generar o rehacer una semana.</p>';
  G.plat = grupo("Platos por semana", x, false, '<span class="cuenta"' + (tot !== 14 ? ' style="color:var(--fuego)"' : "") + ">" + tot + "/14</span>");

  x = SECCION_ORDEN.map(function (s) {
    return '<div class="campo"><label>' + SECCIONES[s].n + '</label><select class="sel"' + attrs({ cfg: "tiendas." + s, tipo: "str" }) + ">" + TIENDAS.map(function (t) { return "<option" + (c.tiendas[s] === t ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></div>";
  }).join("");
  G.tien = grupo("Dónde compras", x);

  /* Alimentos: los de la app (con tus correcciones) y los tuyos. Buscador y por secciones */
  var nAli = 0, nTuyos = 0;
  x = '<p class="peq mut" style="margin:0 0 8px">Valores genéricos de tablas. Si tu marca da otra cosa, toca el alimento y cambia solo lo que no coincida: todo se recalcula con lo tuyo.</p>' +
    '<input id="al-q" class="inp ot-q" type="search" placeholder="Busca: picada, yogur, pan de molde…" autocomplete="off">' +
    '<button class="btn sec ancho" style="margin:6px 0 4px"' + attrs({ a: "alimento-nuevo" }) + ">+ Añadir un alimento tuyo</button>";
  var porSec = {}, propios = S.cfg.propios || {};
  Object.keys(ALIMENTOS).concat(Object.keys(propios)).forEach(function (id) {
    var a = alimento(id), sc = propios[id] ? "propio" : a.sec;
    (porSec[sc] = porSec[sc] || []).push(id);
  });
  ["propio"].concat(SECCION_ORDEN).forEach(function (sc) {
    var ids = porSec[sc]; if (!ids) return;
    ids.sort(function (a, b) { return alimento(a).n.localeCompare(alimento(b).n, "es"); });
    x += '<div class="al-sec"><div class="subgrupo">' + (sc === "propio" ? "Tuyos" : SECCIONES[sc].n) + "</div>";
    ids.forEach(function (id) {
      var a = alimento(id), tuyo = !!S.cfg.alimentos[id]; nAli++; if (tuyo) nTuyos++;
      var txt = normTxt(a.n + " " + (a.syn || []).join(" "));
      x += '<button class="opcion al-it" data-txt="' + esc(txt) + '"' + attrs({ a: "alimento", id: id }) + '><span class="n">' + esc(a.n) + "<small>" + num(a.m.k) + " kcal · P " + num(a.m.p, 1) + " · HC " + num(a.m.c, 1) + " · G " + num(a.m.f, 1) + (a.u === "ud" ? " por " + (a.ul ? a.ul[0] : "ud") : " por 100 g") + "</small></span>" +
        (propios[id] ? '<span class="chip fuego" style="height:24px">' + (propios[id].ia ? "IA" : "tuyo") + "</span>" : tuyo ? '<span class="chip verde" style="height:24px">tu etiqueta</span>' : '<span class="chip" style="height:24px">genérico</span>') + "</button>";
    });
    x += "</div>";
  });
  x += '<p id="al-nada" class="peq mut" style="display:none">Nada con ese nombre. Añádelo tú con el botón de arriba.</p>';
  G.ali = grupo("Alimentos y etiquetas", x, false, '<span class="cuenta">' + nAli + (nTuyos ? " · " + nTuyos + " tuyos" : "") + "</span>");

  x = (!S.fav.length && !S.veto.length) ? '<p class="peq mut" style="margin:0">Desde cualquier receta puedes marcarla como favorita (sale más) o vetarla (no vuelve a salir).</p>' : "";
  S.fav.forEach(function (id) { x += '<div class="campo"><label>' + esc(plato(id).n) + '<small>favorito</small></label><button class="btn sec peq"' + attrs({ a: "fav", id: id }) + ">Quitar</button></div>"; });
  S.veto.forEach(function (id) { x += '<div class="campo"><label>' + esc(plato(id).n) + '<small>vetado</small></label><button class="btn sec peq"' + attrs({ a: "veto", id: id }) + ">Recuperar</button></div>"; });
  G.fav = grupo("Favoritos y vetados", x);

  G.sueno = grupo("La Brasa · sueño", bloqueSueno(), false, SUENO.ultimo() ? '<span class="nube-pt" style="background:var(--ok)"></span>' : "");
  G.ia = grupo("La Brasa · IA", '<div id="ia-blq">' + bloqueIA() + "</div>", false, IA.activa() ? '<span class="nube-pt" style="background:var(--ok)"></span>' : "");
  G.nube = grupo("Copia en GitHub", '<div id="nube-blq">' + bloqueNube() + "</div>", !NUBE.repo(), puntoNube());
  x = '<p class="peq mut" style="margin:0 0 10px">Un archivo con todo, por si acaso. Guárdalo en Archivos o iCloud.</p><div class="fila"><button class="btn sec peq"' + attrs({ a: "exportar" }) + '>Exportar</button><button class="btn sec peq"' + attrs({ a: "importar" }) + '>Importar</button><button class="btn sec peq" style="color:var(--fuego)"' + attrs({ a: "borrar" }) + '>Borrar todo</button></div><input type="file" id="fimp" accept="application/json" hidden>';
  G.arch = grupo("Archivo de copia", x);
  /* Tres bloques: lo que comes, cuándo, y la app */
  h += '<div class="bloque-aj">Tu objetivo y el menú</div>' + G.obj + G.plat + G.fav + G.ali;
  h += '<div class="bloque-aj">Tu rutina</div>' + G.cal + G.hor + G.dias + G.comp + G.tien;
  h += '<div class="bloque-aj">La app y tus datos</div>' + G.son + (G.avi || "") + G.ia + G.sueno + G.nube + G.arch;
  h += '<p class="nota" id="version">Versión ' + esc(UI.version || "…") + "</p>";
  return h;
}

/* ---------- Hojas ---------- */
function abrirHoja(html) {
  $("#hoja").innerHTML = '<div class="asa"></div>' + html;
  $("#hoja").scrollTop = 0;
  FX.hapticos($("#hoja"));
  $("#velo").classList.add("on"); $("#hoja").classList.add("on"); $("#app").style.transformOrigin = "50% " + (scrollY + innerHeight / 2) + "px"; document.body.classList.add("con-hoja");
  FX.s("abrir");
}
function cerrarHoja(silencio) {
  if (!$("#hoja").classList.contains("on")) return;
  $("#velo").classList.remove("on"); $("#hoja").classList.remove("on"); document.body.classList.remove("con-hoja");
  var ap = $("#app"); ap.style.transform = ""; ap.style.transition = "";
  if (!silencio) FX.s("cerrar");
}

function hojaReceta(ref, items, ctx) {
  var esPlato = !!ref.cat;
  var h = '<div class="fila" style="margin-bottom:10px">' + (esPlato ? '<span class="chip"><span class="dot" style="background:' + COLORES_CAT[ref.cat] + '"></span>' + CATEGORIAS[ref.cat].n + "</span>" : "") +
    (ref.min ? '<span class="chip">' + I.reloj + ref.min + " min</span>" : "") +
    (ref.batch ? '<span class="chip fuego">' + I.tanda + "Tanda · congela</span>" : esPlato ? '<span class="chip">Al momento</span>' : "") +
    (esPlato && ref.taper ? '<span class="chip">' + I.taper + "Táper ok</span>" : "") + "</div>";
  if (ref.fake) h = h.replace('<div class="fila" style="margin-bottom:10px">', '<div class="fila" style="margin-bottom:10px"><span class="chip capricho">Capricho fit</span>');
  if (ref.co) h = h.replace('<div class="fila" style="margin-bottom:10px">', '<div class="fila" style="margin-bottom:10px"><span class="chip co">' + esc(ref.co) + "</span>");
  h += "<h2>" + esc(ref.n) + "</h2>";
  var its = items || ref.ing, m = sumaMacros(its);
  h += '<div class="tabla-ing">' + its.map(function (it) {
    return "<div><span>" + esc(alimento(it[0]).n) + (it[3] ? ' <span class="mut">(' + (it[3] === "extra" ? "aparte" : it[3]) + ")</span>" : "") + "</span><b>" + esc(cantidad(it[0], it[1])) + "</b></div>";
  }).join("") + "</div>";
  h += '<div class="meal-r" style="margin-bottom:6px"><span><b>' + num(m.k) + "</b> kcal</span><span>P <b>" + num(m.p) + "</b></span><span>HC <b>" + num(m.c) + "</b></span><span>G <b>" + num(m.f) + "</b></span></div>";
  if (ref.esp && ref.esp.length) h += '<div class="esp-r"><div class="sec-t" style="margin:14px 0 8px">Especias y aliño</div><div class="fila">' + ref.esp.map(function (e) { return '<span class="chip esp">' + esc(ESPECIAS[e] ? ESPECIAS[e].n : e) + "</span>"; }).join("") + "</div></div>";
  if (ref.prev) h += '<div class="caja prev"><b>Antes</b>' + esc(ref.prev) + "</div>";
  h += '<div class="sep"></div><ol class="pasos">' + ref.pasos.map(function (p) {
    if (typeof p === "string") return "<li>" + esc(p) + "</li>";
    return "<li>" + esc(p.t) + '<div class="coccion"><div class="af"><b>Air fryer</b>' + esc(p.af) + '</div><div class="ho"><b>Horno</b>' + esc(p.ho) + "</div></div></li>";
  }).join("") + "</ol>";
  if (ref.truco) h += '<div class="caja truco"><b>Truco</b>' + esc(ref.truco) + "</div>";
  if (ctx) h += '<button class="btn fuego ancho"' + attrs({ a: "cambiar", l: ctx.l, i: ctx.i, k: ctx.k }) + ">" + I.cambiar + "Otro plato al azar</button>";
  else if (esPlato) h += '<button class="btn fuego ancho"' + attrs({ a: "poner", id: ref.id }) + ">" + I.semana + "Ponerlo en el menú</button>";
  if (esPlato) {
    var fav = S.fav.indexOf(ref.id) >= 0, veto = S.veto.indexOf(ref.id) >= 0;
    h += '<div class="fila mt"><button class="btn sec peq"' + attrs({ a: "fav", id: ref.id }) + (fav ? ' style="color:var(--c-desayuno)"' : "") + ">" + I.star + (fav ? "Favorito" : "Hacer favorito") + '</button><button class="btn sec peq"' + attrs({ a: "veto", id: ref.id }) + (veto ? ' style="color:var(--fuego)"' : "") + ">" + I.ban + (veto ? "Vetado" : "No me lo pongas") + "</button></div>";
  }
  abrirHoja(h);
}

function cambiarAlAzar(l, i, k) {
  var sem = S.semanas[l], dia = sem.dias[i];
  if (dia.otra) delete dia.otra[k];
  var azar = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  if (k === "desayuno" || k === "post") {
    var campo = k === "desayuno" ? "des" : "post", lista = (k === "desayuno" ? DESAYUNOS : POSTS).filter(function (x) { return x.id !== dia[campo] && enMenu(x); });
    return (dia[campo] = azar(lista).id);
  }
  var veto = {}, enSemana = {}; S.veto.forEach(function (v) { veto[v] = 1; });
  sem.dias.forEach(function (d) { enSemana[d.comida] = 1; enSemana[d.cena] = 1; });
  var tope = S.cfg.maxMin || 30, trabajo = comeEnTrabajo(dia.t, k);
  var base = PLATOS.filter(function (p) { return p.id !== dia[k] && !veto[p.id] && !p.burrito; });
  var filtros = [
    function (p) { return enMenu(p) && p.min <= tope && (S.cfg.caprichos !== false || !p.fake) && (!trabajo || p.taper) && !enSemana[p.id]; },
    function (p) { return p.min <= tope && (!trabajo || p.taper); },
    function () { return true; }
  ];
  for (var f = 0; f < filtros.length; f++) { var c = base.filter(filtros[f]); if (c.length) return (dia[k] = azar(c).id); }
  return dia[k];
}

/* Recetario: elegir en qué comida o cena de los próximos días va el plato */
function hojaPoner(id) {
  var p = plato(id), hoy = diaActivo(), L = lunesDe(hoy), h = "<h2>¿Cuándo lo <em>comes</em>?</h2><p class='sub'>" + esc(p.n) + "</p>", n = 0;
  [L, sumaDias(L, 7)].forEach(function (w) {
    var sem = S.semanas[w]; if (!sem) return;
    sem.dias.forEach(function (d, i) {
      var f = sumaDias(w, i); if (f < iso(hoy) || i < desdeDia(sem)) return;
      var cd = comidasDia(w, i), op = "";
      ["comida", "cena"].forEach(function (k) {
        var x = null; cd.lista.forEach(function (y) { if (y.key === k) x = y; });
        if (x.hecho || x.fuera) return;
        var aviso = comeEnTrabajo(d.t, k) && !p.taper ? " · no va bien en táper" : "";
        op += '<button class="opcion"' + attrs({ a: "poner-ok", l: w, i: i, k: k, id: id }) + '><span class="n">' + (k === "comida" ? "Comida" : "Cena") + " · " + esc(x.hora) + "<small>en lugar de " + esc(x.ref.n) + esc(aviso) + "</small></span></button>";
      });
      if (op) { n++; h += '<div class="subgrupo">' + (f === iso(hoy) ? "Hoy" : DIAS[i]) + " " + deIso(f).getDate() + "</div>" + op; }
    });
  });
  if (!n) h += '<p class="peq mut">No hay días planificados por delante. Planifica la semana y vuelve.</p>';
  abrirHoja(h);
}

/* El día: si vas al gym, a qué hora, y las horas de cada comida. Todo es solo para ese día */
/* «Cuscús con carne picada»: los dos primeros ingredientes, en corto */
function nombreOtra(items) {
  var ns = items.slice(0, 3).map(function (it, n) {
    var a = alimento(it[0]), t = a.n.split(/ \(|,/)[0];
    return n === 0 ? t : t.charAt(0).toLowerCase() + t.slice(1);
  });
  return ns.length === 1 ? ns[0] : ns.slice(0, -1).join(", ") + " con " + ns[ns.length - 1];
}
function hojaDia(l, i, refresco) {
  var dia = S.semanas[l].dias[i], P = planDia(l, i), f = deIso(sumaDias(l, i)), cd = comidasDia(l, i);
  var h = "<h2>Tu <em>día</em></h2><p class='sub'>" + DIAS[i] + " " + f.getDate() + " · " + (dia.t === "l" ? "libre" : "turno de " + TURNOS[dia.t].n.toLowerCase()) + ". Lo que cambies aquí vale solo para este día; avisos y widget lo siguen.</p>";
  h += '<div class="campo"><label>Voy al gym<small>' + (dia.gym ? (P.junta ? "Tres comidas: " + (P.junta === "cena" ? "la merienda-cena" : "la comida") + " hace de post-entreno" : "Cuatro comidas, con post-entreno") : "Tres comidas: desayuno, comida y merienda-cena") + '</small></label><label class="sw"><input type="checkbox" switch' + (dia.gym ? " checked" : "") + attrs({ hd: "gym", l: l, i: i }) + "><span></span></label></div>";
  if (dia.gym) h += '<div class="campo"><label>Hora del gym<small>Las comidas se colocan alrededor</small></label><input class="inp time" type="time" value="' + esc(P.h.gym) + '"' + attrs({ hd: "gymH", l: l, i: i }) + "></div>";
  h += '<div class="subgrupo">Horas de las comidas</div>';
  cd.lista.forEach(function (x) {
    var et = etiquetaComida(x, dia);
    h += '<div class="campo"><label>' + et[0] + (et[1] ? "<small>" + et[1] + "</small>" : "") + (x.hecho ? "<small>hecha</small>" : "") + '</label><input class="inp time" type="time" value="' + esc(x.hora) + '"' + attrs({ hd: "horas." + x.key, l: l, i: i }) + "></div>";
  });
  if (P.junta) h += '<p class="peq mut">' + (P.junta === "cena" ? "La merienda-cena" : "La comida") + " cae justo al volver del gym, así que hace de post-entreno: lleva su proteína y su hidrato.</p>";
  if (dia.gymH || dia.horas) h += '<button class="btn sec ancho mt"' + attrs({ a: "dia-reset", l: l, i: i }) + ">Volver al horario del turno</button>";
  if (refresco) { var hj = $("#hoja"), y = hj.scrollTop; hj.innerHTML = '<div class="asa"></div>' + h; hj.scrollTop = y; FX.hapticos(hj); }
  else abrirHoja(h);
}

/* «Me hago otra cosa»: eliges lo que tienes y la app calcula los gramos para que esa comida siga dando
   la proteína y el hidrato que tocaba. Si tu marca es distinta, sus valores se cambian en Ajustes › Alimentos */
var NOMBRE_COMIDA = { desayuno: "desayuno", post: "post-entreno", comida: "comida", cena: "merienda-cena" };
function hojaComi(l, i, k, refresco) {
  var C = UI.comi;
  if (!C || C.l !== l || C.i !== i || C.k !== k) {
    var cd = comidasDia(l, i), its = [];
    cd.lista.forEach(function (y) { if (y.key === k) its = y.items.map(clone); });
    C = UI.comi = { l: l, i: i, k: k, its: its, q: "" };
  }
  var h = "<h2>Lo que <em>comí</em></h2><p class='sub'>Cambia las cantidades, quita lo que no echaste o añade lo que sí. Al guardar se marca como hecha y el resto del día se reajusta.</p>";
  h += '<div class="tabla-ing comi-t">' + C.its.map(function (it, n) {
    var a = alimento(it[0]), ud = a.u === "ud";
    return '<div><span>' + esc(a.n) + '</span><span class="fila"><input class="inp cm-g" data-n="' + n + '" type="number" step="any" inputmode="decimal" value="' + (Math.round(it[1] * 10) / 10) + '"><small class="mut">' + (ud ? (a.ul ? a.ul[1] : "uds") : "g") + '</small></span><button class="ot-x" aria-label="Quitar"' + attrs({ a: "comi-quita", n: n }) + ">×</button></div>";
  }).join("") + "</div>";
  h += '<div id="cm-mac">' + macComi() + "</div>";
  h += '<button class="btn fuego ancho mt"' + attrs({ a: "comi-ok" }) + ">" + I.check + "Guardar lo que comí</button>";
  h += '<div class="subgrupo">Añadir</div><input id="cm-q" class="inp ot-q" type="search" placeholder="Busca: edulcorante, leche, queso…" autocomplete="off" value="' + esc(C.q) + '"><div id="cm-lista">' + listaComi() + "</div>";
  if (refresco) { var hj = $("#hoja"), y = hj.scrollTop; hj.innerHTML = '<div class="asa"></div>' + h; hj.scrollTop = y; FX.hapticos(hj); }
  else abrirHoja(h);
}
function macComi() {
  var m = sumaMacros(UI.comi.its.filter(function (it) { return it[1] > 0; }));
  return '<div class="meal-r" style="margin:8px 0 4px"><span><b>' + num(m.k) + "</b> kcal</span><span>P <b>" + num(m.p) + "</b></span><span>HC <b>" + num(m.c) + "</b></span><span>G <b>" + num(m.f) + "</b></span></div>";
}
function listaComi() {
  var C = UI.comi, q = normTxt(C.q || "").trim();
  if (!q) return "";
  var ya = C.its.map(function (it) { return it[0]; }), r = [];
  Object.keys(ALIMENTOS).concat(Object.keys(S.cfg.propios || {})).forEach(function (id) {
    if (ya.indexOf(id) >= 0 || r.indexOf(id) >= 0) return;
    var a = alimento(id), n = normTxt(a.n), syn = (a.syn || []).map(normTxt).join(" ");
    if (n.indexOf(q) >= 0 || id.indexOf(q) >= 0 || syn.indexOf(q) >= 0) r.push(id);
  });
  return r.slice(0, 20).map(function (id) { var a = alimento(id); return '<button class="opcion"' + attrs({ a: "comi-anade", id: id }) + '><span class="n">' + esc(a.n) + "<small>" + (a.u === "ud" ? "por unidad" : "100 g") + ": " + num(a.m.k) + " kcal · P " + num(a.m.p) + " · HC " + num(a.m.c) + " · G " + num(a.m.f) + "</small></span></button>"; }).join("") || '<p class="peq mut">Nada con ese nombre. Si no está, díselo a la Brasa («he comido…») y lo crea.</p>';
}
function hojaOtra(l, i, k, refresco) {
  var dia = S.semanas[l].dias[i], O = UI.otra;
  if (!O || O.l !== l || O.i !== i || O.k !== k) {
    var ya = dia.otra && dia.otra[k];
    O = UI.otra = { l: l, i: i, k: k, sel: ya ? ya.items.map(function (it) { return it[0]; }) : [], q: "" };
  }
  var obj = objetivoComida(l, i, k);
  var h = "<h2>Me hago <em>otra cosa</em></h2><p class='sub'>Elige lo que tienes y te digo cuánto poner para que tu " + NOMBRE_COMIDA[k] + " dé <b>" + num(obj.p) + " g de proteína</b> y <b>" + num(obj.c) + " g de hidrato</b>.</p>";
  if (obj.pre) h += '<p class="peq ot-pre">' + I.gym + "Entrenas " + (obj.pre < 60 ? "en " + obj.pre + " min" : "en " + Math.floor(obj.pre / 60) + " h" + (obj.pre % 60 >= 10 ? " " + obj.pre % 60 : "")) + ": pre-entreno ligero, con proteína moderada (" + num(obj.p) + " g) y poca grasa (máx. " + PRE.grasa + " g) para hacer bien la digestión." + (obj.pPlan - obj.p > 5 ? (proteinaAMover(obj, obj.p) > 3 ? " Lo que quito aquí de proteína pasa a la comida de después." : " Lo que quito aquí de proteína no hace falta recuperarlo: el día sigue por encima de 1,6 g/kg.") : "") + "</p>";
  h += '<div id="ot-res">' + resultadoOtra(obj) + "</div>";
  h += '<div class="subgrupo">Añadir ingrediente</div><input id="ot-q" class="inp ot-q" type="search" placeholder="Busca: cuscús, picada, atún…" autocomplete="off" value="' + esc(O.q) + '"><div id="ot-lista">' + listaOtra() + "</div>";
  h += '<p class="peq mut">Los valores son de referencia. Si tu marca da otra cosa, toca el ingrediente arriba y pon los de su etiqueta: todo se recalcula.</p>';
  if (refresco) { var hj = $("#hoja"), y = hj.scrollTop; hj.innerHTML = '<div class="asa"></div>' + h; hj.scrollTop = y; FX.hapticos(hj); }
  else abrirHoja(h);
}
function resultadoOtra(obj) {
  var O = UI.otra, dia = S.semanas[O.l].dias[O.i];
  if (!O.sel.length) return '<p class="peq mut" style="margin:6px 0 0">Aún no has elegido nada.</p>';
  var r = calcularOtra(O.sel, obj); O.res = r;
  var h = '<div class="tabla-ing">' + r.items.map(function (it) {
    var cc = enCocido(it[0], it[1]);
    return '<div><button class="ot-ing"' + attrs({ a: "alimento", id: it[0], v: "otra" }) + ">" + esc(alimento(it[0]).n) + (cc ? '<small class="mut"> ≈ ' + cc + " g ya hecho</small>" : "") + "</button><b>" + esc(cantidad(it[0], it[1])) + '</b><button class="ot-x" aria-label="Quitar"' + attrs({ a: "otra-quitar", id: it[0] }) + ">×</button></div>";
  }).join("") + "</div>";
  var m = r.mac;
  h += '<div class="meal-r" style="margin:8px 0 4px"><span><b>' + num(m.k) + "</b> kcal</span><span>P <b>" + num(m.p) + "</b>/" + num(obj.p) + "</span><span>HC <b>" + num(m.c) + "</b>/" + num(obj.c) + "</span><span>G <b>" + num(m.f) + "</b></span></div>";
  var aviso = "";
  if (m.p < obj.p - 8) aviso = "Con esto te quedas algo corto de proteína: añade algo más proteico (claras, atún, skyr…).";
  else if (m.c < obj.c - 12) aviso = "Te falta hidrato: añade pan, arroz, cuscús o fruta.";
  else if (m.f > obj.f + (obj.pre ? 3 : 15)) aviso = obj.pre ? "Antes de entrenar, mejor con menos grasa: cambia a una carne más magra (pollo, pavo, picada de pavo) o quita queso, frutos secos o aceite." : "Sale con bastante grasa. Si puedes, elige una versión más magra.";
  if (aviso) h += '<p class="peq" style="margin:4px 0 0;color:var(--fuego)">' + aviso + "</p>";
  h += '<button class="btn fuego ancho mt"' + attrs({ a: "otra-ok" }) + ">" + I.check + "Me hago esto</button>";
  if (dia.otra && dia.otra[O.k]) h += '<button class="btn sec ancho mt"' + attrs({ a: "otra-borrar" }) + ">Volver a lo del plan</button>";
  return h;
}
function listaOtra() {
  var O = UI.otra, q = (O.q || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), r = [];
  var todos = Object.keys(ALIMENTOS).concat(Object.keys(S.cfg.propios || {}));
  for (var t0 = 0; t0 < todos.length; t0++) {
    var id = todos[t0];
    if (O.sel.indexOf(id) >= 0) continue;
    var a = alimento(id), n = a.n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (q && n.indexOf(q) < 0 && id.indexOf(q) < 0) continue;
    r.push(id);
  }
  if (!q) r = r.filter(function (id) { var a = alimento(id); return a.m.p >= 10 || (a.sc && a.m.c >= 15); }).slice(0, 14);
  return r.slice(0, 30).map(function (id) { var a = alimento(id); return '<button class="opcion"' + attrs({ a: "otra-anadir", id: id }) + '><span class="n">' + esc(a.n) + "<small>" + (a.u === "ud" ? "por unidad" : "100 g") + ": P " + num(a.m.p) + " · HC " + num(a.m.c) + " · G " + num(a.m.f) + "</small></span></button>"; }).join("") || '<p class="peq mut">Nada con ese nombre.</p>';
}

/* ---------- Picoteo: lo que comes fuera de las comidas (un trozo de roscón, una bolsa de patatas) ----------
   No cambia ninguna comida: cuenta como comido y lo que queda del día se reajusta */
function bloquePicoteo(L, i, cd) {
  var ps = cd.pico || [], h = '<div class="pico">';
  if (ps.length) {
    var m = cd.picMac;
    h += '<div class="subgrupo">Picoteo · ' + num(m.k) + " kcal</div><div class=\"tabla-ing\">" + ps.map(function (x, n) {
      return "<div><span>" + esc(x.n) + (x.h ? '<small class="mut"> · ' + esc(x.h) + "</small>" : "") + '<small class="mut" style="display:block">' + num(x.mac.k) + " kcal · P " + num(x.mac.p) + " · HC " + num(x.mac.c) + " · G " + num(x.mac.f) + "</small></span>" +
        '<button class="ot-x" aria-label="Quitar"' + attrs({ a: "pico-quita", l: L, i: i, n: n }) + ">×</button></div>";
    }).join("") + "</div>";
  }
  h += '<button class="btn sec ancho"' + attrs({ a: "pico", l: L, i: i }) + ">+ Apuntar picoteo</button></div>";
  return h;
}
function hojaPico(l, i, refresco) {
  var P = UI.pico;
  if (!P || P.l !== l || P.i !== i) P = UI.pico = { l: l, i: i, id: null, q: "", n: "" };
  var h = "<h2>Apuntar <em>picoteo</em></h2><p class='sub'>Lo que comes fuera de las comidas. No cambia ninguna: cuenta como comido y lo que queda del día se reajusta.</p>";
  if (P.foto) {
    var F = P.foto;
    h += '<div class="fila" style="gap:12px;align-items:center;margin:4px 0 8px"><img class="fu-mini" src="' + F.url + '" alt=""><span class="peq mut">' + esc(F.nota || "Revisa los gramos: es una estimación.") + "</span></div>";
    if (!F.items.length) h += '<p class="peq">No he visto comida en la foto. Prueba con otra o apúntalo a mano.</p>';
    F.items.forEach(function (it, n) {
      h += '<div class="subgrupo">' + esc(it.nombre) + (it.etiqueta ? " · etiqueta" : "") + "</div>" +
        '<p class="peq mut" style="margin:0 0 6px">Por 100 g: ' + num(it.kcal) + " kcal · P " + num(it.prot, 1) + " · HC " + num(it.hc, 1) + " · G " + num(it.grasa, 1) + (it.etiqueta ? "" : " (valores típicos)") + "</p>" +
        '<div class="campo"><label>Cuánto</label><div class="fila"><input class="inp pf-g" data-n="' + n + '" type="number" step="any" inputmode="decimal" value="' + Math.round(it.gramos) + '"><span class="peq mut">g</span></div></div>';
    });
    h += '<div id="pf-mac">' + macFoto() + "</div>";
    if (F.items.length) h += '<button class="btn fuego ancho mt"' + attrs({ a: "pico-foto-ok" }) + ">" + I.check + "Apuntar</button>";
    h += '<button class="btn sec ancho mt"' + attrs({ a: "pico-otro" }) + ">Volver</button>";
  } else if (P.id) {
    var a = alimento(P.id), ud = a.u === "ud";
    if (P.n === "") P.n = ud ? 1 : 100;
    h += '<div class="subgrupo">' + esc(a.n) + "</div>" + (a.nota ? '<p class="peq mut" style="margin:0 0 8px">' + esc(a.nota) + "</p>" : "");
    h += '<div class="campo"><label>Cuánto<small>a ojo vale</small></label><div class="fila"><input class="inp" id="pi-n" type="number" step="any" inputmode="decimal" value="' + esc(String(P.n)) + '"><span class="peq mut">' + (ud ? (a.ul ? a.ul[1] : "uds") : "g") + "</span></div></div>";
    h += '<div id="pi-mac">' + macPico() + "</div>";
    h += '<button class="btn fuego ancho mt"' + attrs({ a: "pico-ok" }) + ">" + I.check + "Apuntar</button>";
    h += '<button class="btn sec ancho mt"' + attrs({ a: "pico-otro" }) + ">Elegir otra cosa</button>";
  } else {
    h += '<label class="btn sec ancho">' + I.foto + '<input type="file" id="pi-foto" accept="image/*" hidden><span id="pi-foto-t">Hazle una foto (plato, bolsa o etiqueta)</span></label>' +
      '<input id="pi-nota" class="inp ot-q" style="margin-top:8px" placeholder="Opcional: «me como la mitad», «3 trozos»…" autocomplete="off">' +
      '<p class="peq mut" style="margin:6px 0 10px">' + (IA.activa() ? "Gemini mira la foto y estima qué es y cuánto. Si se ve la etiqueta, usa sus valores." : "Para la foto hace falta Gemini: conéctalo en Ajustes › La Brasa · IA.") + "</p>";
    h += '<div class="subgrupo">O búscalo</div>';
    h += '<input id="pi-q" class="inp ot-q" type="search" placeholder="Busca: roscón, patatas, cerveza…" autocomplete="off" value="' + esc(P.q) + '"><div id="pi-lista">' + listaPico() + "</div>";
    h += '<div class="subgrupo">Si no está: a mano</div><p class="peq mut" style="margin:0 0 6px">Copia la etiqueta o ponlo a ojo.</p>';
    h += '<div class="campo"><label>Qué era</label><input class="inp ot-q" id="pm-n" style="width:60%" placeholder="Bombón, canapé…"></div>';
    [["k", "Calorías", "kcal"], ["p", "Proteína", "g"], ["c", "Hidratos", "g"], ["f", "Grasa", "g"]].forEach(function (x) {
      h += '<div class="campo"><label>' + x[1] + '</label><div class="fila"><input class="inp" id="pm-' + x[0] + '" type="number" step="any" inputmode="decimal"><span class="peq mut">' + x[2] + "</span></div></div>";
    });
    h += '<button class="btn fuego ancho mt"' + attrs({ a: "pico-mano" }) + ">" + I.check + "Apuntar</button>";
  }
  if (refresco) { var hj = $("#hoja"), y = hj.scrollTop; hj.innerHTML = '<div class="asa"></div>' + h; hj.scrollTop = y; FX.hapticos(hj); }
  else abrirHoja(h);
}
function macFoto() {
  var t = { k: 0, p: 0, c: 0, f: 0 };
  UI.pico.foto.items.forEach(function (it) { var g = (+it.gramos || 0) / 100; t.k += it.kcal * g; t.p += it.prot * g; t.c += it.hc * g; t.f += it.grasa * g; });
  return '<div class="meal-r" style="margin:8px 0 4px"><span><b>' + num(t.k) + "</b> kcal</span><span>P <b>" + num(t.p) + "</b></span><span>HC <b>" + num(t.c) + "</b></span><span>G <b>" + num(t.f) + "</b></span></div>";
}
function cantPico() { var v = parseFloat(String(UI.pico.n).replace(",", ".")); return v > 0 ? v : 0; }
function macPico() {
  var m = macros(UI.pico.id, cantPico());
  return '<div class="meal-r" style="margin:8px 0 4px"><span><b>' + num(m.k) + "</b> kcal</span><span>P <b>" + num(m.p) + "</b></span><span>HC <b>" + num(m.c) + "</b></span><span>G <b>" + num(m.f) + "</b></span></div>";
}
function listaPico() {
  var q = normTxt((UI.pico.q || "").trim()), r = [];
  var todos = Object.keys(ALIMENTOS).concat(Object.keys(S.cfg.propios || {}));
  todos.forEach(function (id) {
    var a = alimento(id);
    if (!q) { if (a.pico || a.al) r.push(id); return; }
    var txt = normTxt(a.n) + " " + id + " " + (a.syn || []).join(" ");
    if (txt.indexOf(q) >= 0) r.push(id);
  });
  if (!r.length) return '<p class="peq mut">No lo tengo. Apúntalo a mano aquí debajo.</p>';
  return r.slice(0, 30).map(function (id) { var a = alimento(id); return '<button class="opcion"' + attrs({ a: "pico-elige", id: id }) + '><span class="n">' + esc(a.n) + "<small>" + (a.u === "ud" ? "por " + (a.ul ? a.ul[0] : "unidad") : "100 g") + ": " + num(a.m.k) + " kcal · P " + num(a.m.p) + " · HC " + num(a.m.c) + " · G " + num(a.m.f) + "</small></span></button>"; }).join("");
}
function apuntarPico(l, i, x) {
  var d = S.semanas[l].dias[i], ah = new Date(), xs = [].concat(x), k = 0;
  xs.forEach(function (y, n) {
    y.h = pad(ah.getHours()) + ":" + pad(ah.getMinutes()); y.t = Date.now() + n;
    ["k", "p", "c", "f"].forEach(function (z) { y.mac[z] = Math.round((+y.mac[z] || 0) * 10) / 10; });
    k += y.mac.k;
  });
  d.pico = (d.pico || []).concat(xs);
  guardar(); cerrarHoja(true); FX.s("check"); UI.pico = null;
  toast("Apuntado: " + (xs.length === 1 ? xs[0].n : xs.length + " cosas") + " · " + num(k) + " kcal. El resto del día ya está reajustado");
}

/* Solo cuando hay tápers guardados: usar uno o pedir otro plato al azar */
function hojaCambiar(l, i, k) {
  var dia = S.semanas[l].dias[i], h = "";
  h += "<h2>Cambiar <em>" + (k === "comida" ? "comida" : "cena") + "</em></h2><p class='sub'>Tienes tápers guardados. ¿Usas uno?</p>";
  S.tapers.forEach(function (tp, n) { h += '<button class="opcion"' + attrs({ a: "usar-taper", l: l, i: i, k: k, n: n }) + '><span class="dot" style="background:' + COLORES_CAT[plato(tp.rec).cat] + '"></span><span class="n">' + esc(plato(tp.rec).n) + "<small>guardado el " + fechaCorta(tp.fecha) + "</small></span></button>"; });
  h += '<button class="btn fuego ancho mt"' + attrs({ a: "azar", l: l, i: i, k: k }) + ">" + I.cambiar + "No, otro plato al azar</button>";
  abrirHoja(h);
}

function hojaAlimento(id) {
  var nuevo = !id, propio = !nuevo && !!(S.cfg.propios || {})[id];
  var a = nuevo ? { n: "", u: "g", m: { k: "", p: "", c: "", f: "" } } : alimento(id);
  var ref = nuevo ? null : propio ? S.cfg.propios[id] : ALIMENTOS[id], tuyo = !nuevo && !!S.cfg.alimentos[id];
  var base = a.u === "ud" ? "por " + (a.ul ? a.ul[0] : "unidad") : "por 100 g";
  var h = nuevo ? "<h2>Un alimento <em>tuyo</em></h2><p class='sub'>Copia los datos de la etiqueta (por 100 g, o por unidad si lo cuentas por piezas).</p>"
    : "<h2>" + esc(a.n) + "</h2><p class='sub'>Valores " + base + ". " + (tuyo ? "Estás usando los tuyos." : propio ? (ref.ia ? "Estimados por la IA: compruébalos con la etiqueta." : "Alimento tuyo.") : "Genéricos: cambia solo lo que no coincida con tu marca.") + " " + esc(a.nota || "") + "</p>";
  if (nuevo) h += '<div class="campo"><label>Nombre</label><input class="inp ot-q" id="al-n" style="width:60%" placeholder="Picada El Pozo"></div>' +
    '<div class="campo"><label>Lo cuentas</label><select class="sel" id="al-u"><option value="g">por gramos</option><option value="ud">por unidades</option></select></div>';
  [["k", "Calorías", "kcal"], ["p", "Proteína", "g"], ["c", "Hidratos", "g"], ["f", "Grasa", "g"]].forEach(function (x) {
    var r = ref && tuyo && ref.m[x[0]] !== a.m[x[0]] ? "<small>genérico: " + num(ref.m[x[0]], 1) + "</small>" : "";
    h += '<div class="campo"><label>' + x[1] + r + '</label><div class="fila"><input class="inp" id="al-' + x[0] + '" type="number" step="0.1" inputmode="decimal" value="' + a.m[x[0]] + '"><span class="peq mut">' + x[2] + "</span></div></div>";
  });
  if (!nuevo) {
    h += '<div class="campo"><label>Envase<small>' + (a.pack ? esc(a.pack.n) : "Opcional: cuánto trae cada envase") + '</small></label><div class="fila"><input class="inp" id="al-pack" type="number" inputmode="decimal" value="' + (a.pack ? a.pack.q : "") + '"><span class="peq mut">' + (a.u === "ud" ? (a.ul ? a.ul[1] : "uds") : "g") + "</span></div></div>";
    h += '<input type="checkbox" id="al-src" hidden checked>';
  }
  h += '<button class="btn fuego ancho mt"' + attrs({ a: nuevo ? "alimento-crear" : "alimento-ok", id: id || "" }) + ">Guardar</button>";
  if (tuyo) h += '<button class="btn sec ancho mt"' + attrs({ a: "alimento-reset", id: id }) + ">Volver a los valores genéricos</button>";
  if (propio) h += '<button class="btn sec ancho mt"' + attrs({ a: "alimento-borrar", id: id }) + ">Borrar este alimento</button>";
  abrirHoja(h);
}

function hojaTengo(l, id) {
  var a = alimento(id), st = S.compra[l] || { tengo: {} };
  var h = "<h2>¿Cuánto <em>tienes</em>?</h2><p class='sub'>" + esc(a.n) + "</p>";
  h += '<div class="campo"><label>En casa</label><div class="fila"><input class="inp" id="tengo-q" type="number" inputmode="decimal" value="' + (st.tengo[id] || "") + '"><span class="peq mut">' + (a.u === "ud" ? (a.ul ? a.ul[1] : "uds") : "g") + "</span></div></div>";
  h += '<button class="btn fuego ancho mt"' + attrs({ a: "tengo-ok", l: l, id: id }) + ">Guardar</button>";
  abrirHoja(h);
  setTimeout(function () { var x = $("#tengo-q"); if (x) x.focus(); }, 350);
}

/* ---------- Ya he comprado: lo que cogiste de verdad ---------- */
/* La lista original (sin los cambios aplicados), para poder decir de cada cosa qué pasó */
function listaOriginal(l) {
  var st = S.compra[l] || {}, c = st.cambio, fr = st.frutas;
  delete st.cambio; delete st.frutas;
  var L = listaCompra(l) || [];
  if (c) st.cambio = c;
  if (fr) st.frutas = fr;
  return L.filter(function (x) { return !x.desp && x.falta > 0; });
}
function hojaFinCompra(l, refresco) {
  var st = S.compra[l] = S.compra[l] || { ok: {}, tengo: {} }, cb = st.cambio || {};
  var h = "<h2>¿Qué has <em>comprado</em>?</h2><p class='sub'>Marca lo que no cogiste y lo que cogiste en su lugar. Luego cambio los gramos de las recetas y, si a un plato le falta lo principal, te pongo otro que puedas hacer con lo que tienes.</p>";
  h += '<div class="lista">' + listaOriginal(l).map(function (x) {
    var c = cb[x.id], est = c && c !== "-" ? "otra" : c === "-" ? "no" : st.ok[x.id] ? "si" : "";
    var q = x.packs ? x.packs + " " + (x.a.pack.pk || ["envase", "envases"])[x.packs > 1 ? 1 : 0] : cantidad(x.id, x.compra);
    return '<div class="fc-it"><div class="txt"><div class="nm"><span>' + esc(x.a.n) + '</span></div><div class="dt">' + esc(q) +
      (est === "otra" ? ' · <b>cogí ' + esc(alimento(c).n.toLowerCase()) + "</b>" : !est ? " · sin marcar" : "") + "</div></div>" +
      '<div class="fila fc-b">' +
      '<button class="chip' + (est === "si" ? " on" : "") + '"' + attrs({ a: "fc-estado", l: l, id: x.id, v: "si" }) + ">Sí</button>" +
      '<button class="chip' + (est === "no" ? " on" : "") + '"' + attrs({ a: "fc-estado", l: l, id: x.id, v: "no" }) + ">No</button>" +
      '<button class="chip' + (est === "otra" ? " on" : "") + '"' + attrs({ a: "fc-otra", l: l, id: x.id }) + ">Otra cosa</button></div>" +
      (x.id === "fruta" ? frutasChips(l) : "") + "</div>";
  }).join("") + "</div>";
  h += '<button class="btn fuego ancho mt"' + attrs({ a: "compra-reajustar", l: l }) + ">Reajustar menú y tanda</button>";
  h += '<p class="peq mut" style="margin:10px 0 0">Si no cogiste algo secundario (un pimiento, la lechuga), el plato sigue igual sin eso. La despensa y las especias no salen aquí: las doy por tenidas.</p>';
  if (refresco) { var hj = $("#hoja"), y = hj.scrollTop; hj.innerHTML = '<div class="asa"></div>' + h; hj.scrollTop = y; FX.hapticos(hj); }
  else abrirHoja(h);
}
/* Qué fruta has cogido: puede ser más de una. El plátano va al entreno; las demás se turnan */
function frutasChips(l) {
  var fr = (S.compra[l] || {}).frutas || [];
  return '<div class="fc-frutas" style="flex-basis:100%;margin-top:8px"><div class="peq mut" style="margin-bottom:6px">¿Cuál? Marca todas las que tengas:</div><div class="fila" style="flex-wrap:wrap;gap:6px">' +
    FRUTAS.map(function (id) {
      return '<button class="chip' + (fr.indexOf(id) >= 0 ? " on" : "") + '"' + attrs({ a: "fc-fruta", l: l, id: id }) + ">" + esc(nombreSimple(id).replace(/ \(.*\)/, "")) + "</button>";
    }).join("") + "</div></div>";
}
/* Postres caseros: los pones tú el día que los haces; el resto del día se recalcula */
function hojaPostre(l, i, k) {
  var d = S.semanas[l].dias[i], ya = (d.postres || {})[k];
  var ids = Object.keys(ALIMENTOS).filter(function (x) { return ALIMENTOS[x].postre; });
  var h = "<h2>Añadir <em>postre</em></h2><p class='sub'>Solo cuando lo hayas hecho. Lo sumo a esta comida y ajusto lo que queda del día.</p>";
  h += ids.map(function (id) {
    var a = alimento(id), m = a.m;
    return '<div class="caja" style="margin-top:12px"><b>' + esc(a.n) + "</b><p class='peq mut' style='margin:4px 0 8px'>Por trozo (¼): " + num(m.k) + " kcal · P " + num(m.p) + " · HC " + num(m.c) + " · G " + num(m.f) + "</p>" +
      '<div class="fila">' + [1, 2].map(function (q) { return '<button class="chip' + (ya && ya.id === id && ya.q === q ? " on" : "") + '"' + attrs({ a: "postre-pon", l: l, i: i, k: k, id: id, q: q }) + ">" + q + (q > 1 ? " trozos" : " trozo") + "</button>"; }).join("") + "</div>" +
      (a.receta ? '<ol class="pasos" style="margin-top:10px">' + a.receta.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ol>" : "") + "</div>";
  }).join("");
  if (ya) h += '<button class="btn sec ancho mt"' + attrs({ a: "postre-quita", l: l, i: i, k: k }) + ">Quitar el postre</button>";
  abrirHoja(h);
}
function hojaSustituto(l, id) {
  var a0 = alimento(id), propios = S.cfg.propios || {};
  var ids = Object.keys(ALIMENTOS).concat(Object.keys(propios)).filter(function (x) { return x !== id && !alimento(x).desp; });
  /* Primero los de la misma sección (carne por carne…) */
  ids.sort(function (x, y) { var a = alimento(x).sec === a0.sec ? 0 : 1, b = alimento(y).sec === a0.sec ? 0 : 1; return a - b || alimento(x).n.localeCompare(alimento(y).n, "es"); });
  var h = "<h2>¿Qué cogiste en vez de <em>" + esc(a0.n.toLowerCase()) + "</em>?</h2><p class='sub'>Cambio los gramos para que el plato dé lo mismo.</p>" +
    '<input id="fc-q" class="inp ot-q" type="search" placeholder="Busca: pavo, merluza, arroz…" autocomplete="off">' +
    '<div class="lista mt">' + ids.map(function (x) {
      var a = alimento(x);
      return '<button class="opcion fc-op"' + attrs({ a: "fc-sust", l: l, id: id, n: x, txt: normTxt(a.n + " " + (a.syn || []).join(" ")) }) + (a.sec !== a0.sec ? ' style="display:none" data-otra="1"' : "") + '><span class="n">' + esc(a.n) + "<small>" + esc(SECCIONES[a.sec] ? SECCIONES[a.sec].n : "Tuyo") + " · " + num(a.m.p, 0) + " g prot · " + num(a.m.c, 0) + " g HC por " + (a.u === "ud" ? "ud" : "100 g") + "</small></span></button>";
    }).join("") + "</div>" +
    '<button class="btn sec ancho mt"' + attrs({ a: "fin-compra", l: l }) + ">Volver</button>";
  abrirHoja(h);
}
function hojaReajuste(l, r) {
  var h = "<h2>Menú <em>reajustado</em></h2>";
  var cb = (S.compra[l] || {}).cambio || {}, subs = Object.keys(cb).filter(function (x) { return cb[x] !== "-"; });
  if (subs.length) h += "<p class='sub'>" + subs.map(function (x) { return esc(alimento(cb[x]).n) + " en vez de " + esc(alimento(x).n.toLowerCase()); }).join(" · ") + ": gramos recalculados en todas las recetas.</p>";
  if (!r.length) h += "<p class='sub'>No hace falta cambiar ningún plato: todos se pueden hacer con lo que tienes.</p>";
  else h += '<div class="lista">' + r.map(function (x) {
    return '<div class="item"><div class="txt"><div class="nm"><span>' + DIAS[x.d] + " · " + (x.k === "comida" ? "comida" : "cena") + '</span></div><div class="dt">' + esc(x.antes) + " → <b>" + (x.ahora ? esc(x.ahora) : "sin plato posible: falta " + esc(x.falta.map(function (f) { return alimento(f).n.toLowerCase(); }).join(", "))) + "</b></div></div></div>";
  }).join("") + "</div>";
  if (r.some(function (x) { return !x.ahora; })) h += '<p class="peq mut">Para esos, cámbialo a mano en Semana o compra lo que falta.</p>';
  if (r.mas && r.mas.length) h += '<p class="peq" style="margin-top:10px"><b>Ojo:</b> con el cambio necesitas algo más de ' + r.mas.map(function (x) { return esc(alimento(x.id).n.toLowerCase()) + " (unos " + esc(cantidad(x.id, x.q)) + ")"; }).join(", ") + '. Si no te llega, cambia ese plato en Semana o tira de lo que tengas en casa.</p>';
  h += '<button class="btn fuego ancho mt"' + attrs({ a: "ir-cocina" }) + ">Ver la tanda</button>";
  abrirHoja(h);
}

/* ---------- Comidas que no cocinas tú ---------- */
var RAPIDO = [
  { n: "ligera", k: 550, p: 30, c: 55, f: 20 },
  { n: "normal", k: 850, p: 40, c: 85, f: 35 },
  { n: "contundente", k: 1250, p: 50, c: 120, f: 60 }
];
function esPlatoKey(k) { return k === "comida" || k === "cena"; }
/* Marca o desmarca la comida como de fuera. Si era un plato de tanda ya cocinado, el táper se guarda para otro día */
function marcarFuera(l, i, k, si) {
  var d = S.semanas[l].dias[i];
  if (!!d.fuera[k] === si) return;
  d.fuera[k] = si;
  if (!si && d.ext) delete d.ext[k];
  if (esPlatoKey(k)) {
    var p = plato(d[k]);
    if (p.batch && (S.tanda[l] || {})[p.id]) {
      if (si) { S.tapers.push({ rec: p.id, fecha: iso(diaActivo()) }); toast("Táper guardado para otro día"); }
      else for (var n = S.tapers.length - 1; n >= 0; n--) if (S.tapers[n].rec === p.id) { S.tapers.splice(n, 1); break; }
    }
  }
}
function guardarFuera(l, i, k, datos) {
  var d = S.semanas[l].dias[i];
  marcarFuera(l, i, k, true);
  d.ext = d.ext || {}; d.ext[k] = datos;
  guardar();
}
function hojaFuera(l, i, k) {
  var d = S.semanas[l].dias[i], ex = (d.ext || {})[k], conectado = !!NUBE.repo();
  var h = "<h2>No la he <em>cocinado</em> yo</h2><p class='sub'>Fuera, en casa de alguien o comprada hecha. Cuéntalo como se lo contarías a un amigo y Claude calcula los macros.</p>";
  h += '<textarea id="fu-txt" class="area" rows="3" placeholder="Ej.: paella de mi padre, 400 g de arroz para 4, medio vaso de aceite, pollo y conejo, un plato hondo">' + esc(ex && ex.txt || "") + "</textarea>";
  h += '<p class="pistas">Lo que más cuenta: el <b>aceite</b>, el <b>arroz, la pasta o el pan</b>, la <b>carne o el pescado</b> y <b>cuánto te serviste</b>.</p>';
  h += '<div class="fila"><label class="btn sec peq">' + I.foto + '<input type="file" id="fu-foto" accept="image/*" hidden><span id="fu-foto-t">' + (UI.fuFoto ? "Foto lista · cambiar" : "Añadir foto") + "</span></label>" +
    (UI.fuFotoUrl && UI.fuFoto ? '<img class="fu-mini" src="' + UI.fuFotoUrl + '" alt="">' : "") + "</div>";
  h += conectado ? '<button class="btn fuego ancho mt"' + attrs({ a: "fuera-ia", l: l, i: i, k: k }) + ">Calcular con Claude</button>"
    : '<p class="peq" style="color:var(--fuego);margin:14px 0 0">Para calcular con Claude, conecta antes tu repositorio en Ajustes › Copia en GitHub.</p>';
  h += '<div class="subgrupo">O a ojo, sin esperar</div><div class="fila3">' + RAPIDO.map(function (r, n) {
    return '<button class="btn sec"' + attrs({ a: "fuera-rapido", l: l, i: i, k: k, n: n }) + ">" + r.n.charAt(0).toUpperCase() + r.n.slice(1) + "</button>";
  }).join("") + "</div>";
  if (ex && ex.mac) {
    h += '<div class="subgrupo">Corregir a mano</div>';
    [["k", "Calorías", "kcal"], ["p", "Proteína", "g"], ["c", "Hidratos", "g"], ["f", "Grasa", "g"]].forEach(function (x) {
      h += '<div class="campo"><label>' + x[1] + '</label><div class="fila"><input class="inp" id="fm-' + x[0] + '" type="number" inputmode="decimal" value="' + ex.mac[x[0]] + '"><span class="peq mut">' + x[2] + "</span></div></div>";
    });
    if (ex.items && ex.items.length) h += '<p class="peq mut" style="margin:6px 0 0">Claude ha supuesto: ' + esc(ex.items.map(function (it) { return it.n + " " + it.g + " g"; }).join(" · ")) + "</p>";
    h += '<button class="btn ancho mt"' + attrs({ a: "fuera-manual", l: l, i: i, k: k }) + ">Guardar cambios</button>";
  }
  if (d.fuera[k]) h += '<button class="btn sec ancho mt"' + attrs({ a: "fuera-quitar", l: l, i: i, k: k }) + ">Al final la he comido en casa</button>";
  abrirHoja(h);
}
/* Foto: se reduce a 1280 px en JPEG antes de subirla */
function prepararFoto(file) {
  return new Promise(function (ok, ko) {
    var img = new Image(), u = URL.createObjectURL(file);
    img.onload = function () {
      var m = 1280, s = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      var url = c.toDataURL("image/jpeg", 0.8); URL.revokeObjectURL(u);
      ok({ b64: url.split(",")[1], url: url });
    };
    img.onerror = function () { ko(new Error("No he podido leer la foto")); };
    img.src = u;
  });
}
/* La comida pendiente, buscada en el S de ahora (una sincronización puede haberlo sustituido) */
function actualFuera(p) {
  var sm = S.semanas[p.l], dx = sm && sm.dias[p.i] && (sm.dias[p.i].ext || {})[p.k];
  if (!dx || dx.id !== p.x.id) return false;
  p.x = dx; return true;
}
/* Mientras haya comidas calculándose, mira cada 20 s si el resultado ya está en el repo */
/* El sueño que manda el Atajo de Salud: si cambia, la Brasa cambia de ánimo */
function traerSueno() {
  var antes = JSON.stringify(SUENO.guardado());
  SUENO.traer().then(function (s) { if (JSON.stringify(s) !== antes) render(); }, function () {});
}
function vigilarFuera() {
  clearTimeout(vigilarFuera.t);
  if (!NUBE.repo() || document.hidden) return;
  var pend = [];
  Object.keys(S.semanas).forEach(function (l) {
    S.semanas[l].dias.forEach(function (d, i) { for (var k in (d.ext || {})) if (d.ext[k].estado === "pendiente") pend.push({ l: l, i: i, k: k, x: d.ext[k] }); });
  });
  if (!pend.length) return;
  Promise.all(pend.map(function (p) {
    return NUBE.leerArchivo("fuera/" + p.x.id + ".res.json").then(function (r) {
      if (!r) {
        if (Date.now() - p.x.t > 20 * 60000 && actualFuera(p)) { p.x.estado = "error"; p.x.msg = "Claude no ha respondido en 20 minutos. Puede que haya caducado su acceso: mira la tarea «Comidas de fuera» en GitHub."; return 1; }
        return 0;
      }
      var j; try { j = JSON.parse(r.texto); } catch (e) { j = { ok: false, error: "Respuesta ilegible" }; }
      /* S puede haberse sustituido por una sincronización mientras tanto: se busca la comida en el S actual */
      if (!actualFuera(p)) return 0;
      if (j.ok) {
        p.x.estado = "ok"; p.x.mac = { k: Math.round(j.k), p: Math.round(j.p), c: Math.round(j.c), f: Math.round(j.f) };
        p.x.plato = j.plato || ""; p.x.desc = (j.resumen || "") + (j.confianza ? " Confianza " + j.confianza + "." : ""); p.x.items = j.items || []; p.x.conf = j.confianza;
        toast((j.plato || "Comida") + ": ≈ " + p.x.mac.k + " kcal"); FX.s("logro");
      } else { p.x.estado = "error"; p.x.msg = j.error || "Error al calcular"; }
      p.borrar = r.sha;
      return 1;
    }).catch(function () {
      if (Date.now() - p.x.t > 20 * 60000 && actualFuera(p)) { p.x.estado = "error"; p.x.msg = "No he podido consultar GitHub. Revisa la conexión y vuelve a calcular."; return 1; }
      return 0;
    });
  })).then(function (cambios) {
    if (cambios.some(Boolean)) {
      guardar(); render();
      /* El resultado solo se borra del repo cuando ya está guardado aquí */
      pend.forEach(function (p) { if (p.borrar) NUBE.borrarArchivo("fuera/" + p.x.id + ".res.json", p.borrar); });
    }
    if (pend.length > cambios.filter(Boolean).length) vigilarFuera.t = setTimeout(vigilarFuera, 20000);
  });
}

/* ---------- Acciones ---------- */
/* Aviso flotante arriba. Con accion = { txt, fn } lleva un botón (p. ej. Deshacer) y dura más */
function toast(t, accion) {
  var x = $("#toast");
  x.innerHTML = "<span>" + esc(t) + "</span>" + (accion ? '<button type="button">' + esc(accion.txt) + "</button>" : "");
  x.classList.toggle("con", !!accion);
  if (accion) x.querySelector("button").onclick = function (ev) { ev.stopPropagation(); x.classList.remove("on"); accion.fn(); };
  FX.hapticos(x);
  x.classList.add("on"); clearTimeout(toast.t);
  toast.t = setTimeout(function () { x.classList.remove("on"); }, accion ? 5000 : 2400);
}

function crearSemana(l, t, dias) {
  S.cal[l] = t;
  S.semanas[l] = generarSemana(l, dias || diasPorDefecto(t), 0);
  var hoy = diaActivo(); if (l === lunesDe(hoy) && idxDia(hoy) > 0) S.semanas[l].desde = idxDia(hoy);
  guardar();
}
function recolocarTrabajo(sem) {
  sem.dias.forEach(function (d) {
    var k = TURNOS[d.t].trabajo; if (!k) return;
    var otro = k === "comida" ? "cena" : "comida";
    if (!plato(d[k]).taper && plato(d[otro]).taper) { var x = d[k]; d[k] = d[otro]; d[otro] = x; }
  });
}

/* ================= Efectos visuales ================= */

/* Celebración de día completo: pantalla entera, el anillo se cierra arco a arco con brillo, la racha y confeti.
   Como cuando cierras los anillos del Apple Watch. Se quita sola o tocando */
function celebrarDia(r, nT) {
  nT = nT || 4;
  FX.s("logro");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { toast("Día completo · " + r + (r === 1 ? " día" : " días") + " de racha"); return; }
  var R = 70, C = 2 * Math.PI * R, seg = C / nT - 10, arcos = "";
  (nT === 4 ? ["var(--c-desayuno)", "var(--c-post)", "var(--c-comida)", "var(--c-cena)"] : ["var(--c-desayuno)", "var(--c-comida)", "var(--c-cena)"]).forEach(function (c, n) {
    arcos += '<circle cx="90" cy="90" r="' + R + '" stroke="' + c + '" stroke-dasharray="0 ' + C + '" data-s="' + seg + '" data-c="' + C + '" stroke-dashoffset="' + (-(n * C / nT) - 5) + '" style="transition-delay:' + (0.25 + n * 0.22) + 's"/>';
  });
  var o = document.createElement("div");
  o.className = "fiesta";
  o.innerHTML = '<div class="fi-luz"></div><div class="fi-c"><svg viewBox="0 0 180 180">' + '<circle cx="90" cy="90" r="' + R + '" class="fi-pista"/>' + arcos +
    '</svg><div class="fi-n"><b>' + nT + '</b><small>de ' + nT + '</small></div></div><div class="fi-t">Día <em>completo</em></div><div class="fi-s">' + (r === 1 ? "Primer día de racha. Mañana, el segundo." : r + " días seguidos. Así se construye.") + "</div>";
  document.body.appendChild(o);
  requestAnimationFrame(function () { requestAnimationFrame(function () {
    o.classList.add("on");
    o.querySelectorAll("circle[data-s]").forEach(function (c) { c.setAttribute("stroke-dasharray", c.dataset.s + " " + c.dataset.c); });
  }); });
  setTimeout(function () { FX.confeti(); FX.vibra(20); }, 1150);
  var fuera = function () { if (o.dataset.sale) return; o.dataset.sale = 1; o.classList.add("sale"); setTimeout(function () { o.remove(); }, 500); };
  o.addEventListener("click", fuera);
  setTimeout(fuera, 3200);
}

/* Al hacer scroll: el título grande se encoge y aparece una barra compacta con desenfoque (como los títulos grandes de iOS);
   el hero se queda un poco atrás (parallax) */
var barra = null;
function alScroll() {
  if (alScroll.p) return; alScroll.p = true;
  requestAnimationFrame(function () {
    alScroll.p = false;
    var y = scrollY, h1 = $("#view .top h1"), hero = $("#view .hero");
    if (!barra) { barra = document.createElement("div"); barra.id = "barra"; document.body.appendChild(barra); }
    if (h1) {
      var lim = h1.offsetTop + h1.offsetHeight, k = Math.max(0, Math.min(1, y / 90));
      h1.style.transform = "scale(" + (1 - .14 * k) + ")"; h1.style.opacity = String(1 - .6 * k);
      var ver = y > lim - 10;
      if (ver && barra.dataset.t !== h1.textContent) { barra.dataset.t = h1.textContent; barra.innerHTML = "<span>" + h1.innerHTML + "</span>"; }
      barra.classList.toggle("on", ver && !document.body.classList.contains("con-hoja"));
    } else barra.classList.remove("on");
    /* Solo desplazamiento: escalar el bloque obligaba a repintarlo en cada fotograma del scroll */
    if (hero) hero.style.transform = y > 0 && y < 600 ? "translate3d(0," + (y * .12).toFixed(1) + "px,0)" : "";
  });
}
addEventListener("scroll", alScroll, { passive: true });

/* Luz que nace donde pones el dedo, en tarjetas y botones */
document.addEventListener("pointerdown", function (ev) {
  var el = ev.target.closest(".meal, .card, .btn, .item, .dcard, .slot, .opcion, .consejo, .aviso");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var r = el.getBoundingClientRect(), s = document.createElement("span");
  s.className = "luz-toque";
  var d = Math.max(r.width, r.height) * 2.2;
  s.style.cssText = "left:" + (ev.clientX - r.left) + "px;top:" + (ev.clientY - r.top) + "px;width:" + d + "px;height:" + d + "px";
  el.appendChild(s);
  setTimeout(function () { s.remove(); }, 700);
}, { passive: true });

/* Tirar hacia abajo arriba del todo: una llama crece y, al soltar, sincroniza con GitHub */
(function () {
  var y0 = null, dy = 0, tira = false, ind = null;
  function llama() {
    if (!ind) {
      ind = document.createElement("div"); ind.id = "tirar";
      ind.innerHTML = '<svg viewBox="0 0 40 48"><path d="M20 2c3 8 14 14 14 26a14 14 0 0 1-28 0c0-6 3-10 6-13 1 4 3 6 5 7-1-8 0-14 3-20z"/></svg>';
      document.body.appendChild(ind);
    }
    return ind;
  }
  document.addEventListener("touchstart", function (ev) {
    if (scrollY > 0 || document.body.classList.contains("con-hoja") || ev.touches.length !== 1 || ev.target.closest("#hoja, .tabs, #intro")) { y0 = null; return; }
    y0 = ev.touches[0].clientY; dy = 0; tira = false;
  }, { passive: true });
  document.addEventListener("touchmove", function (ev) {
    if (y0 === null) return;
    var d = ev.touches[0].clientY - y0;
    if (!tira) { if (d > 8 && scrollY <= 0) { tira = true; y0 = ev.touches[0].clientY; d = 0; } else if (d < 0) { y0 = null; return; } else return; }
    ev.preventDefault();
    dy = Math.max(0, d);
    var k = Math.min(1, dy / 110), l = llama();
    l.classList.remove("gira", "vuelve");
    l.style.transform = "translate(-50%," + (Math.min(dy, 140) * .6) + "px) scale(" + (.4 + .7 * k) + ")";
    l.style.opacity = String(Math.min(1, k * 1.5));
    l.classList.toggle("lista", k >= 1);
    $("#app").style.transform = "translateY(" + Math.min(dy, 140) * .45 + "px)"; $("#app").style.transition = "none";
  }, { passive: false });
  document.addEventListener("touchend", function () {
    if (y0 === null) return;
    var listo = tira && dy >= 110; y0 = null;
    if (!tira) return;
    var ap = $("#app"); ap.style.transition = ""; ap.style.transform = "";
    var l = llama();
    if (!listo) { l.classList.add("vuelve"); l.style.transform = ""; l.style.opacity = "0"; return; }
    FX.s("cambio"); l.classList.add("gira");
    var fin = function (t) { l.classList.remove("gira"); l.classList.add("vuelve"); l.style.transform = ""; l.style.opacity = "0"; if (t) toast(t); };
    if (!NUBE.repo()) { setTimeout(function () { fin("Sin conexión con GitHub: los datos están solo en este móvil"); }, 600); return; }
    Promise.all([NUBE.sync(), new Promise(function (r) { setTimeout(r, 900); })]).then(function () { autoPlanificar(); render(); fin("Al día"); }, function () { fin("No he podido sincronizar ahora"); });
  });
})();

function celebrar(texto) { FX.s("logro"); FX.confeti(); toast(texto); }

var ACC = {
  "avi-on": function () { activarAvisos(); return false; },
  "avi-canal": function (e) { S.cfg.avisos = S.cfg.avisos || {}; S.cfg.avisos.canal = e.c; if (e.c === "iphone" && S.cfg.avisos.comidas === false) S.cfg.avisos.comidas = true; guardar(); FX.s("tap"); toast(e.c === "iphone" ? "Avisos desde Scriptable: abre el widget una vez para programarlos" : "Avisos web desde GitHub"); },
  "avi-off": function () { desactivarAvisos(); return false; },
  "avi-prueba": function () {
    navigator.serviceWorker.ready.then(function (reg) { return reg.showNotification("Comida a las 14:00", { body: "Así te llegarán los avisos de Lar.", icon: "icon-192.png", badge: "icon-192.png", tag: "prueba", data: { tab: "hoy" } }); })
      .catch(function () { aviMsg("No se pudo mostrar. Revisa el permiso de notificaciones."); });
    return false;
  },
  "usar-estimacion": function () {
    var es = estimacion(); if (!es) return false;
    S.cfg.kcal = es.kcal; S.cfg.prot = es.prot; guardar(); toast(num(es.kcal, 0) + " kcal y " + es.prot + " g de proteína");
  },
  "probar-sonido": function () {
    var a = FX.audio();
    if (!a) { toast("Los sonidos están apagados. Actívalos arriba"); return false; }
    FX.s("logro");
    setTimeout(function () { toast(a.state === "running" ? "¿No lo oyes? Con el interruptor en silencio no suena; sube el volumen" : "El iPhone no deja sonar ahora (" + a.state + ")"); }, 700);
    return false;
  },
  ir: function (e) { UI.tab = e.tab; UI.sem = e.l === lunesDe(diaActivo()) ? "act" : "sig"; scrollTo(0, 0); FX.s("tab", TABS.indexOf(UI.tab)); return "entra"; },
  "ir-plan": function (e) { UI.tab = "semana"; UI.sem = e.l === lunesDe(diaActivo()) ? "act" : "sig"; UI.plan = null; scrollTo(0, 0); FX.s("tab"); return "entra"; },
  sem: function (e) { UI.sem = e.s; UI.plan = null; FX.s("tap"); return "entra"; },
  gen: function (e) { crearSemana(e.l, e.t); FX.s("logro"); toast("Listo: menú, compra y tanda"); return "entra"; },
  otra: function (e) { UI.otra = null; hojaOtra(e.l, +e.i, e.k); return false; },
  comi: function (e) { UI.comi = null; hojaComi(e.l, +e.i, e.k); return false; },
  "comi-quita": function (e) { UI.comi.its.splice(+e.n, 1); FX.s("tap"); hojaComi(UI.comi.l, UI.comi.i, UI.comi.k, true); return false; },
  "comi-anade": function (e) {
    var C = UI.comi, a = alimento(e.id);
    C.its.push([e.id, a.u === "ud" ? 1 : a.pack && a.pack.q < 100 ? a.pack.q : a.m.k === 0 ? 2 : 100, "x"]); C.q = ""; FX.s("tap"); hojaComi(C.l, C.i, C.k, true); return false;
  },
  "comi-ok": function () {
    var C = UI.comi, d = S.semanas[C.l].dias[C.i];
    var its = C.its.filter(function (it) { return it[1] > 0; });
    if (!its.length) { toast("No queda nada: si no la comiste, desmárcala"); return false; }
    d.real = d.real || {}; d.real[C.k] = its; d.hecho[C.k] = true;
    if (d.otra) delete d.otra[C.k];
    guardar(); cerrarHoja(true); FX.s("check"); UI.comi = null;
    var cd = comidasDia(C.l, C.i); toast("Apuntado. Llevas " + Math.round(cd.com.k) + " kcal; el resto del día ya está reajustado");
  },
  "otra-chat": function (e, el) {
    var P = BRASA.pendiente(); if (!P) return false;
    S.cfg.propios = S.cfg.propios || {}; for (var pid in P.propios) S.cfg.propios[pid] = P.propios[pid];
    var d = S.semanas[P.l].dias[P.i]; d.otra = d.otra || {};
    d.otra[P.k] = { n: nombreOtra(P.items), items: P.items.map(function (it) { return [it[0], it[1]]; }) };
    if (P.mover) d.otra[P.k].mover = P.mover;
    if (d.real) delete d.real[P.k];
    guardar(); FX.s("check"); render();
    var fila = el.closest(".b-acc"); if (fila) fila.innerHTML = '<span class="peq">' + I.check + " Apuntado en tu plan de hoy</span>";
    return false;
  },
  "apunta-chat": function (e, el) {
    var P = BRASA.apunte(); if (!P) return false;
    S.cfg.propios = S.cfg.propios || {}; for (var pid in P.propios) S.cfg.propios[pid] = P.propios[pid];
    var d = S.semanas[P.l].dias[P.i]; d.real = d.real || {}; d.hecho = d.hecho || {};
    if (P.pico) {
      var ah = new Date(), hh = pad(ah.getHours()) + ":" + pad(ah.getMinutes());
      d.pico = (d.pico || []).concat(P.items.map(function (it, n) {
        var m = macros(it[0], it[1]), r = function (v) { return Math.round(v * 10) / 10; };
        return { id: it[0], q: it[1], n: alimento(it[0]).n.replace(/\s*\(.*?\)/g, "") + " · " + cantidad(it[0], it[1]), mac: { k: r(m.k), p: r(m.p), c: r(m.c), f: r(m.f) }, h: hh, t: Date.now() + n };
      }));
      guardar(); FX.s("check"); render();
      var cdp = comidasDia(P.l, P.i), filap = el.closest(".b-acc");
      if (filap) filap.innerHTML = '<span class="peq">' + I.check + " Apuntado como picoteo. Llevas " + Math.round(cdp.com.k) + " kcal y " + Math.round(cdp.com.p) + " g de proteína; el resto ya está reajustado.</span>";
      BRASA.limpiaApunte();
      return false;
    }
    var its = P.items.map(function (it) { return it.slice(0, 3); });
    if (P.postre) {
      if (!d.hecho[P.k]) { var cdh = comidasDia(P.l, P.i); cdh.lista.forEach(function (y) { if (y.key === P.k && !y.fuera) d.real[P.k] = y.items.map(clone); }); }
      d.real[P.k] = (d.real[P.k] || []).concat(its.map(function (it) { return [it[0], it[1], "x"]; }));
    } else d.real[P.k] = its;
    d.hecho[P.k] = true;
    if (d.otra) delete d.otra[P.k];
    guardar(); FX.s("check"); render();
    var f = sumaDias(P.l, P.i), cd = comidasDia(P.l, P.i), reg = { p: 0, k: 0 };
    cd.lista.forEach(function (y) { if (y.hecho || (y.fuera && y.ext && y.ext.mac)) { var mm = y.fuera ? y.ext.mac : y.mac; reg.p += mm.p; reg.k += mm.k; } });
    var fila = el.closest(".b-acc");
    if (fila) fila.innerHTML = '<span class="peq">' + I.check + " Apuntado. Llevas " + Math.round(reg.p) + " g de proteína de " + S.cfg.prot + " y " + Math.round(reg.k) + " kcal" + (hechasDia(f) >= totalDia(f) ? ". Día cerrado." : "; el resto ya está reajustado.") + "</span>";
    BRASA.limpiaApunte();
    return false;
  },
  "apunta-cambia": function (e, el) {
    var P = BRASA.apunte(); if (!P) return false;
    var cd = comidasDia(P.l, P.i), fila = el.closest(".b-acc");
    if (fila) fila.innerHTML = cd.lista.filter(function (y) { return y.key !== P.k && !y.fuera; }).map(function (y) { return '<button class="chip"' + attrs({ a: "apunta-en", k: y.key }) + ">" + esc(etiquetaComida(y, cd.dia)[0]) + " · " + esc(y.hora) + "</button>"; }).join("");
    return false;
  },
  "apunta-en": function (e, el) {
    var P = BRASA.apunte(); if (!P) return false;
    P.k = e.k; P.pico = false; var d = S.semanas[P.l].dias[P.i]; P.postre = !!(d.hecho && d.hecho[e.k]);
    var fila = el.closest(".b-acc");
    if (fila) fila.innerHTML = '<span class="peq">Va a ' + esc(e.k === "cena" ? "la merienda-cena" : e.k === "post" ? "el post-entreno" : "la " + e.k) + '.</span> <button class="btn peq" data-a="apunta-chat">Apuntar</button>';
    return false;
  },
  "kcal-ajusta": function (e, el) {
    var d = +e.d; if (!S.cfg.kcal || !d) return false;
    S.cfg.kcal += d; S.cfg.kcalCambio = iso(diaActivo());
    guardar(); FX.s("check"); render(); toast("Objetivo: " + S.cfg.kcal + " kcal. El cambio sale del hidrato; proteína y grasa igual");
    var fila = el.closest(".b-acc"); if (fila) fila.innerHTML = '<span class="peq">' + I.check + " Hecho: " + S.cfg.kcal + " kcal. Lo vuelvo a mirar en dos semanas.</span>";
    return false;
  },
  "otra-chat-ajustar": function () {
    var P = BRASA.pendiente(); if (!P) return false;
    S.cfg.propios = S.cfg.propios || {}; for (var pid in P.propios) S.cfg.propios[pid] = P.propios[pid];
    UI.otra = { l: P.l, i: P.i, k: P.k, sel: P.ids.slice(), q: "" }; hojaOtra(P.l, P.i, P.k, true); return false;
  },
  "otra-anadir": function (e) { var O = UI.otra; if (O.sel.length >= 5) { toast("Como mucho 5 ingredientes"); return false; } O.sel.push(e.id); O.q = ""; FX.s("tap"); hojaOtra(O.l, O.i, O.k, true); return false; },
  "otra-quitar": function (e) { var O = UI.otra; O.sel = O.sel.filter(function (x) { return x !== e.id; }); FX.s("tap"); hojaOtra(O.l, O.i, O.k, true); return false; },
  "otra-ok": function () {
    var O = UI.otra, d = S.semanas[O.l].dias[O.i];
    d.otra = d.otra || {};
    d.otra[O.k] = { n: nombreOtra(O.res.items), items: O.res.items.map(function (it) { return [it[0], it[1]]; }) };
    var ob = objetivoComida(O.l, O.i, O.k), mv = proteinaAMover(ob, O.res.mac.p);
    if (mv > 3) d.otra[O.k].mover = { a: ob.sig, p: mv };
    if (d.real) delete d.real[O.k];
    guardar(); cerrarHoja(true); FX.s("cambio"); toast("Hecho: " + d.otra[O.k].n);
  },
  "otra-borrar": function () { var O = UI.otra, d = S.semanas[O.l].dias[O.i]; if (d.otra) delete d.otra[O.k]; guardar(); cerrarHoja(true); FX.s("cambio"); toast("Vuelves a lo del plan"); },
  pico: function (e) { UI.pico = null; hojaPico(e.l, +e.i); return false; },
  "pico-elige": function (e) { UI.pico.id = e.id; UI.pico.n = ""; FX.s("tap"); hojaPico(UI.pico.l, UI.pico.i, true); return false; },
  "pico-foto-ok": function () {
    var P = UI.pico, xs = P.foto.items.filter(function (it) { return +it.gramos > 0; }).map(function (it) {
      var g = it.gramos / 100;
      return { n: it.nombre + " · " + num(it.gramos) + " g" + (it.etiqueta ? "" : " (foto)"), q: +it.gramos, mac: { k: it.kcal * g, p: it.prot * g, c: it.hc * g, f: it.grasa * g } };
    });
    if (!xs.length) { toast("Pon cuánto"); return false; }
    apuntarPico(P.l, P.i, xs);
  },
  "pico-otro": function () { UI.pico.id = null; UI.pico.foto = null; FX.s("tap"); hojaPico(UI.pico.l, UI.pico.i, true); return false; },
  "pico-ok": function () {
    var P = UI.pico, q = cantPico(); if (!q) { toast("Pon cuánto"); return false; }
    var a = alimento(P.id), m = macros(P.id, q);
    apuntarPico(P.l, P.i, { id: P.id, q: q, n: a.n.replace(/\s*\(.*?\)/g, "") + " · " + cantidad(P.id, q), mac: { k: m.k, p: m.p, c: m.c, f: m.f } });
  },
  "pico-mano": function () {
    var g = function (k) { return Math.max(0, parseFloat(($("#pm-" + k).value || "0").replace(",", ".")) || 0); };
    var mac = { k: g("k"), p: g("p"), c: g("c"), f: g("f") };
    if (!mac.k && (mac.p || mac.c || mac.f)) mac.k = Math.round(4 * mac.p + 4 * mac.c + 9 * mac.f);
    if (!mac.k) { toast("Pon al menos las calorías"); return false; }
    apuntarPico(UI.pico.l, UI.pico.i, { n: ($("#pm-n").value || "").trim() || "Picoteo", mac: mac });
  },
  "pico-quita": function (e) {
    var d = S.semanas[e.l].dias[+e.i], x = (d.pico || [])[+e.n]; if (!x) return false;
    d.pico.splice(+e.n, 1); if (!d.pico.length) delete d.pico;
    guardar(); FX.s("uncheck"); toast("Quitado: " + x.n);
  },
  "hoja-dia": function (e) { hojaDia(e.l, +e.i); return false; },
  "dia-reset": function (e) { var d = S.semanas[e.l].dias[+e.i]; delete d.gymH; delete d.horas; guardar(); FX.s("tap"); render(); hojaDia(e.l, +e.i, true); return false; },
  gym: function (e) { var d = S.semanas[e.l].dias[+e.i]; d.gym = !d.gym; guardar(); FX.s("tap"); },
  abrir: function (e, el) {
    var card = el.closest(".meal"), abierta = !card.classList.contains("abierta");
    card.classList.toggle("abierta", abierta); UI.abiertas[e.c] = abierta; FX.s("tap");
    return false;
  },
  hecho: function (e) {
    var d = S.semanas[e.l].dias[+e.i], clave = e.l + "|" + e.i + "|" + e.k;
    d.real = d.real || {};
    if (!d.hecho[e.k]) { var cdh = comidasDia(e.l, +e.i); cdh.lista.forEach(function (y) { if (y.key === e.k && !y.fuera) d.real[e.k] = y.items.map(clone); }); }
    else delete d.real[e.k];
    d.hecho[e.k] = !d.hecho[e.k]; guardar();
    UI.abiertas[clave] = false; UI.flash = clave;
    if (d.hecho[e.k]) {
      var f = sumaDias(e.l, +e.i);
      if (hechasDia(f) >= totalDia(f)) celebrarDia(racha(f), totalDia(f));
      else FX.s("check");
    } else FX.s("uncheck");
  },
  anteriores: function (e) {
    var d = S.semanas[e.l].dias[+e.i], cd = comidasDia(e.l, +e.i);
    d.real = d.real || {};
    e.ks.split(",").forEach(function (k) {
      cd.lista.forEach(function (y) { if (y.key === k && !y.fuera) d.real[k] = y.items.map(clone); });
      d.hecho[k] = true;
    });
    guardar();
    var fa = sumaDias(e.l, +e.i);
    if (hechasDia(fa) >= totalDia(fa)) celebrarDia(racha(fa), totalDia(fa));
    else { FX.s("check"); toast("Hecho. Bien llevado."); }
  },
  fuera: function (e) { UI.fuFoto = null; hojaFuera(e.l, +e.i, e.k); return false; },
  postre: function (e) { hojaPostre(e.l, +e.i, e.k); return false; },
  "a-sencillo": function (e) { var d = S.semanas[e.l].dias[+e.i]; if (d.receta) delete d.receta[e.k]; guardar(); FX.s("cambio"); toast("Vuelves al plato sencillo"); },
  "postre-pon": function (e) {
    var d = S.semanas[e.l].dias[+e.i]; d.postres = d.postres || {}; d.postres[e.k] = { id: e.id, q: +e.q };
    guardar(); cerrarHoja(true); FX.s("check"); toast("Postre añadido: " + nombreSimple(e.id).replace(/ \(.*\)/, "").toLowerCase());
  },
  "postre-quita": function (e) { var d = S.semanas[e.l].dias[+e.i]; if (d.postres) delete d.postres[e.k]; guardar(); cerrarHoja(true); FX.s("cambio"); toast("Postre quitado"); },
  "fuera-quitar": function (e) { marcarFuera(e.l, +e.i, e.k, false); guardar(); cerrarHoja(true); FX.s("tap"); toast("Vuelve tu plato de siempre"); },
  "fuera-rapido": function (e) {
    var f = e.k === "desayuno" || e.k === "post" ? 0.6 : 1, base = RAPIDO[+e.n];
    var mac = { k: Math.round(base.k * f), p: Math.round(base.p * f), c: Math.round(base.c * f), f: Math.round(base.f * f) };
    guardarFuera(e.l, +e.i, e.k, { tipo: "rapido", estado: "ok", mac: mac, plato: "Comida " + base.n + " (a ojo)", desc: "Estimación a ojo, sin detalle." });
    cerrarHoja(true); FX.s("check"); toast("Apuntado: ≈ " + mac.k + " kcal");
  },
  "fuera-manual": function (e) {
    var g = function (k) { return Math.max(0, Math.round(parseFloat(($("#fm-" + k).value || "0").replace(",", ".")) || 0)); };
    var d = S.semanas[e.l].dias[+e.i], prev = (d.ext || {})[e.k] || {};
    guardarFuera(e.l, +e.i, e.k, { tipo: prev.tipo || "manual", estado: "ok", mac: { k: g("k"), p: g("p"), c: g("c"), f: g("f") }, plato: prev.plato, desc: prev.desc || "Macros puestos a mano.", items: prev.items });
    cerrarHoja(true); FX.s("check"); toast("Guardado");
  },
  "fuera-ia": function (e, el) {
    var txt = ($("#fu-txt").value || "").trim();
    if (!txt && !UI.fuFoto) { toast("Escribe qué has comido o añade una foto"); return false; }
    var id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), l = e.l, i = +e.i, k = e.k;
    var d = S.semanas[l].dias[i], prev = esPlatoKey(k) ? plato(d[k]).n : "";
    el.disabled = true; el.textContent = "Enviando…";
    var foto = UI.fuFoto, ruta = "fuera/" + id;
    var pedido = { id: id, fecha: sumaDias(l, i), comida: k, texto: txt, foto: foto ? ruta + ".jpg" : null, previsto: prev };
    (foto ? NUBE.subirArchivo(ruta + ".jpg", foto, "sofrito: foto de comida") : Promise.resolve())
      .then(function () { return NUBE.subirArchivo(ruta + ".json", NUBE.textoB64(JSON.stringify(pedido, null, 1)), "sofrito: comida para calcular"); })
      .then(function () {
        guardarFuera(l, i, k, { tipo: "ia", estado: "pendiente", id: id, txt: txt, t: Date.now() });
        UI.fuFoto = null; cerrarHoja(true); FX.s("check"); toast("Enviado. En un par de minutos tienes los macros"); render(); vigilarFuera();
      }, function (err) { el.disabled = false; el.textContent = "Calcular con Claude"; toast(err.message); });
    return false;
  },
  receta: function (e) {
    var cd = comidasDia(e.l, +e.i), x = null;
    cd.lista.forEach(function (y) { if (y.key === e.k) x = y; });
    hojaReceta(x.ref, x.items, { l: e.l, i: +e.i, k: e.k });
    return false;
  },
  "receta-id": function (e) { hojaReceta(plato(e.id), null, null); return false; },
  /* Cambiar = otro plato al azar, sin lista. Si hay tápers guardados, primero se ofrecen. */
  cambiar: function (e, el) {
    var desdeHoja = !!el.closest("#hoja");
    if (S.tapers.length && (e.k === "comida" || e.k === "cena") && !desdeHoja && !e.sinTaper) { hojaCambiar(e.l, +e.i, e.k); return false; }
    var dd = S.semanas[e.l].dias[+e.i], campo = e.k === "desayuno" ? "des" : e.k, antes = dd[campo];
    var id = cambiarAlAzar(e.l, +e.i, e.k);
    guardar(); FX.s("cambio");
    var deshacer = { txt: "Deshacer", fn: function () { dd[campo] = antes; guardar(); FX.s("cambio"); render(); } };
    if (desdeHoja) { render(); ACC.receta({ l: e.l, i: e.i, k: e.k }); toast("Otro plato", deshacer); return false; }
    toast("Ahora: " + (e.k === "desayuno" ? desayuno(id) : e.k === "post" ? post(id) : plato(id)).n, deshacer);
  },
  poner: function (e) { hojaPoner(e.id); return false; },
  "poner-ok": function (e) {
    var d = S.semanas[e.l].dias[+e.i], antes = d[e.k];
    /* Con el menú sencillo, ese día manda la receta que has puesto */
    var rAntes = (d.receta || {})[e.k];
    d[e.k] = e.id; d.receta = d.receta || {}; d.receta[e.k] = true; guardar(); cerrarHoja(true); FX.s("cambio");
    toast(plato(e.id).n + " · " + DIAS[+e.i].toLowerCase(), { txt: "Deshacer", fn: function () { d[e.k] = antes; if (!rAntes) delete d.receta[e.k]; guardar(); FX.s("cambio"); render(); } });
  },
  azar: function (e) { cerrarHoja(true); return ACC.cambiar({ l: e.l, i: e.i, k: e.k, sinTaper: 1 }, document.body); },
  elegir: function (e) {
    var d = S.semanas[e.l].dias[+e.i];
    if (e.k === "desayuno") d.des = e.id; else if (e.k === "post") d.post = e.id; else d[e.k] = e.id;
    if (d.otra) delete d.otra[e.k];
    guardar(); cerrarHoja(true); FX.s("cambio"); toast("Cambiado");
  },
  "usar-taper": function (e) {
    var tp = S.tapers.splice(+e.n, 1)[0];
    S.semanas[e.l].dias[+e.i][e.k] = tp.rec; guardar(); cerrarHoja(true); FX.s("cambio"); toast("Hoy tira de táper guardado");
  },
  "taper-quitar": function (e) { S.tapers.splice(+e.n, 1); guardar(); FX.s("tap"); },
  rehacer: function (e) {
    var sem = S.semanas[e.l], hoy = diaActivo(), desde = e.l === lunesDe(hoy) ? idxDia(hoy) : e.l < lunesDe(hoy) ? 7 : 0;
    if (desde >= 7) { toast("Esa semana ya ha pasado"); return false; }
    if (!confirm(desde ? "¿Rehacer el menú desde hoy? Los días pasados se quedan como están." : "¿Rehacer el menú de esta semana? Se pierden los cambios hechos a mano.")) return false;
    var nueva = generarSemana(e.l, sem.dias.map(function (d) { return { t: d.t, gym: d.gym }; }), (sem.seed || 0) + 1);
    /* Lo ya vivido no se toca: se conservan platos, marcas y racha */
    for (var j = 0; j < desde; j++) nueva.dias[j] = sem.dias[j];
    /* Hoy: lo que ya has comido se queda */
    if (desde) { var vh = sem.dias[desde], nh = nueva.dias[desde], cl = { desayuno: "des", post: "post", comida: "comida", cena: "cena" };
      nh.hecho = vh.hecho; nh.fuera = vh.fuera; if (vh.real) nh.real = vh.real; if (vh.ext) nh.ext = vh.ext; for (var km in cl) if (vh.hecho[km] || vh.fuera[km]) nh[cl[km]] = vh[cl[km]]; }
    if (sem.desde) nueva.desde = sem.desde;
    S.semanas[e.l] = nueva;
    guardar(); FX.s("cambio"); toast("Menú nuevo, mismas cuentas"); return "entra";
  },
  "ir-dia": function (e) {
    var el = document.getElementById("d-" + e.i); if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); FX.s("tap");
    return false;
  },
  "editar-plan": function (e) { var sem = S.semanas[e.l]; UI.plan = { l: e.l, t: S.cal[e.l] || turnoPrincipal(sem) || "m", dias: sem.dias.map(function (d) { return { t: d.t, gym: d.gym }; }), editando: true }; FX.s("tap"); return "entra"; },
  "plan-turno": function (e) { var P = UI.plan; P.t = e.t; P.dias.forEach(function (d) { if (d.t !== "l") d.t = e.t; }); FX.s("tap"); },
  "plan-dia": function (e) { var d = UI.plan.dias[+e.i], ord = ["m", "t", "n", "l"]; d.t = ord[(ord.indexOf(d.t) + 1) % 4]; FX.s("tap"); },
  "plan-gym": function (e) { var d = UI.plan.dias[+e.i]; d.gym = !d.gym; FX.s("tap"); },
  "plan-cancel": function () { UI.plan = null; FX.s("tap"); return "entra"; },
  "plan-ok": function () {
    var P = UI.plan;
    if (P.editando) {
      var sem = S.semanas[P.l];
      sem.dias.forEach(function (d, i) { d.t = P.dias[i].t; d.gym = P.dias[i].gym; });
      recolocarTrabajo(sem); S.cal[P.l] = P.t; guardar(); FX.s("cambio"); toast("Turnos cambiados. Los tápers ya están en su sitio");
    } else { crearSemana(P.l, P.t, P.dias); FX.s("logro"); toast("Listo: menú, compra y tanda"); }
    UI.plan = null; scrollTo(0, 0); return "entra";
  },
  "compra-ok": function (e) {
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} }, antes = listaCompra(e.l);
    st.ok[e.id] = !st.ok[e.id]; fijarComprado(e.l, antes); guardar(); UI.flash = "c|" + e.id;
    if (st.ok[e.id]) {
      var faltan = listaCompra(e.l).filter(function (x) { return !x.desp && x.compra > 0 && !x.ok; }).length;
      if (!faltan) celebrar("¡Compra hecha!"); else FX.s("check");
    } else FX.s("uncheck");
  },
  "compra-todo": function (e) {
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} }, antes = JSON.stringify(st.ok), lc = listaCompra(e.l);
    lc.forEach(function (x) { if (!x.desp && x.compra > 0) st.ok[x.id] = true; });
    fijarComprado(e.l, lc); guardar(); FX.s("logro"); FX.confeti();
    toast("Compra hecha", { txt: "Deshacer", fn: function () { st.ok = JSON.parse(antes); fijarComprado(e.l); guardar(); render(); } });
  },
  "tanda-todo": function (e) {
    var st = S.tanda[e.l] = S.tanda[e.l] || {}, antes = JSON.stringify(st);
    tandaSemana(e.l).lotes.forEach(function (l) { st[l.p.id] = true; });
    guardar(); FX.s("logro"); FX.confeti();
    toast("Tanda terminada", { txt: "Deshacer", fn: function () { S.tanda[e.l] = JSON.parse(antes); guardar(); render(); } });
  },
  "compra-reset": function (e) { if (!confirm("¿Desmarcar toda la lista?")) return false; if (S.compra[e.l]) S.compra[e.l].ok = {}; fijarComprado(e.l); guardar(); FX.s("uncheck"); },
  tengo: function (e) { hojaTengo(e.l, e.id); return false; },
  sen: function (e) {
    var dia = S.semanas[e.l].dias[+e.i]; dia.simple = dia.simple || {};
    var g = dia.simple[e.k] = dia.simple[e.k] || {};
    g[e.t] = e.t === "v" ? (e.id || null) : e.id;
    guardar(); FX.s("tap");
  },
  "fin-compra": function (e) { hojaFinCompra(e.l); return false; },
  "fc-estado": function (e) { var lc0 = listaCompra(e.l);
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} }; st.cambio = st.cambio || {};
    var c = st.cambio[e.id]; if (c && c !== "-") delete st.ok[c];
    if (e.v === "si") { st.ok[e.id] = true; delete st.cambio[e.id]; } else { delete st.ok[e.id]; st.cambio[e.id] = "-"; if (e.id === "fruta") delete st.frutas; }
    fijarComprado(e.l, lc0); guardar(); FX.s("tap"); hojaFinCompra(e.l, true); return false;
  },
  "fc-otra": function (e) { hojaSustituto(e.l, e.id); return false; },
  "fc-fruta": function (e) { var lc0 = listaCompra(e.l);
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} }, fr = st.frutas = st.frutas || [], j = fr.indexOf(e.id);
    if (j >= 0) { fr.splice(j, 1); delete st.ok[e.id]; } else { fr.push(e.id); st.ok[e.id] = true; }
    if (fr.length) { st.ok.fruta = true; if (st.cambio) delete st.cambio.fruta; } else delete st.frutas;
    fijarComprado(e.l, lc0); guardar(); FX.s("tap"); hojaFinCompra(e.l, true); return false;
  },
  "fc-sust": function (e) { var lc0 = listaCompra(e.l);
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} }; st.cambio = st.cambio || {};
    st.cambio[e.id] = e.n; delete st.ok[e.id]; st.ok[e.n] = true;
    fijarComprado(e.l, lc0); guardar(); FX.s("check"); hojaFinCompra(e.l); return false;
  },
  "compra-reajustar": function (e) {
    var sem = S.semanas[e.l], antes = JSON.stringify(sem.dias.map(function (d) { return [d.comida, d.cena]; }));
    var tenia = {}; (necesidadesSemana(e.l) ? listaCompra(e.l) : []).forEach(function (x) { tenia[x.id] = x.usa; });
    var r = reajustarConCompra(e.l), nec = necesidadesSemana(e.l) || {};
    /* Lo que el menú nuevo pide de más respecto a lo que había en la lista (y por tanto compraste) */
    r.mas = Object.keys(nec).filter(function (id) { var a = alimento(id); return !a.desp && nec[id] > (tenia[id] || 0) * 1.1 + (a.u === "ud" ? 0.5 : 20); })
      .map(function (id) { return { id: id, q: nec[id] - (tenia[id] || 0) }; });
    guardar(); FX.s("logro"); render(); hojaReajuste(e.l, r);
    if (r.some(function (x) { return x.ahora; })) toast("Platos cambiados", { txt: "Deshacer", fn: function () { JSON.parse(antes).forEach(function (cc, i) { sem.dias[i].comida = cc[0]; sem.dias[i].cena = cc[1]; }); guardar(); render(); } });
    return false;
  },
  "ir-cocina": function () { cerrarHoja(true); UI.tab = "cocina"; scrollTo(0, 0); return "entra"; },
  "tengo-ok": function (e) {
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} };
    var v = parseFloat(($("#tengo-q").value || "").replace(",", "."));
    if (v > 0) st.tengo[e.id] = v; else delete st.tengo[e.id];
    guardar(); cerrarHoja(true); FX.s("check");
  },
  compartir: function (e) {
    var t = textoCompra(e.l); FX.s("tap");
    if (navigator.share) navigator.share({ text: t }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast("Lista copiada"); });
    return false;
  },
  "tanda-ok": function (e) {
    var st = S.tanda[e.l] = S.tanda[e.l] || {}; st[e.id] = !st[e.id]; guardar(); UI.flash = "t|" + e.id;
    if (st[e.id]) {
      var t = tandaSemana(e.l), todos = t.lotes.every(function (l) { return st[l.p.id]; });
      if (todos) celebrar("Tanda terminada"); else FX.s("check");
    } else FX.s("uncheck");
  },
  fav: function (e) { alternar(S.fav, e.id); quitar(S.veto, e.id); guardar(); cerrarHoja(true); FX.s("check"); toast(S.fav.indexOf(e.id) >= 0 ? "Lo verás más a menudo" : "Quitado de favoritos"); },
  veto: function (e) { alternar(S.veto, e.id); quitar(S.fav, e.id); guardar(); cerrarHoja(true); FX.s("tap"); toast(S.veto.indexOf(e.id) >= 0 ? "No volverá a aparecer en tus menús" : "Recuperado"); },
  cal: function (e) { if (S.cal[e.l] === e.t) delete S.cal[e.l]; else S.cal[e.l] = e.t; guardar(); FX.s("tap"); autoPlanificar(); },
  "lista-dia": function (e) { var arr = S.cfg[e.k], i = +e.i, p = arr.indexOf(i); if (p >= 0) arr.splice(p, 1); else arr.push(i); arr.sort(); guardar(); FX.s("tap"); },
  cuota: function (e) { var c = S.cfg.cuotas; c[e.c] = Math.max(0, Math.min(7, c[e.c] + (+e.d))); guardar(); FX.s("tap"); },
  alimento: function (e) { UI.volverOtra = e.v === "otra" && !!UI.otra; hojaAlimento(e.id); return false; },
  "alimento-ok": function (e) {
    var g = function (k) { return parseFloat(($("#al-" + k).value || "0").replace(",", ".")) || 0; };
    var o = { m: { k: g("k"), p: g("p"), c: g("c"), f: g("f") }, src: $("#al-src").checked ? "etiqueta" : "ref" };
    var pq = g("pack"); if (pq > 0) o.packQ = pq;
    var pr = (S.cfg.propios || {})[e.id], gen = ALIMENTOS[e.id];
    if (pr) { pr.m = o.m; delete pr.ia; if (o.packQ) S.cfg.alimentos[e.id] = { packQ: o.packQ }; }
    /* Si lo dejas igual que el genérico, no se guarda como tuyo */
    else if (gen && ["k", "p", "c", "f"].every(function (k) { return +gen.m[k] === o.m[k]; }) && !o.packQ) delete S.cfg.alimentos[e.id];
    else S.cfg.alimentos[e.id] = o;
    guardar(); FX.s("check"); toast("Guardado");
    if (UI.volverOtra) { UI.volverOtra = false; hojaOtra(UI.otra.l, UI.otra.i, UI.otra.k, true); return; }
    cerrarHoja(true);
  },
  "alimento-nuevo": function () { UI.volverOtra = false; hojaAlimento(""); return false; },
  "alimento-crear": function () {
    var g = function (k) { return parseFloat(($("#al-" + k).value || "0").replace(",", ".")) || 0; }, n = ($("#al-n").value || "").trim();
    if (!n) { toast("Ponle un nombre"); return false; }
    var id = "p_" + normTxt(n).replace(/[^a-z0-9]+/g, "_").slice(0, 40), u = $("#al-u").value;
    S.cfg.propios = S.cfg.propios || {};
    S.cfg.propios[id] = { n: n.slice(0, 60), sec: "propio", u: u, est: "envase", m: { k: g("k"), p: g("p"), c: g("c"), f: g("f") }, ul: u === "ud" ? ["unidad", "unidades"] : undefined };
    if (!S.cfg.propios[id].ul) delete S.cfg.propios[id].ul;
    guardar(); cerrarHoja(true); FX.s("check"); toast("Añadido: " + n);
  },
  "alimento-borrar": function (e) { delete S.cfg.propios[e.id]; delete S.cfg.alimentos[e.id]; guardar(); cerrarHoja(true); FX.s("tap"); toast("Borrado"); },
  "alimento-reset": function (e) {
    delete S.cfg.alimentos[e.id]; guardar(); FX.s("tap");
    if (UI.volverOtra) { UI.volverOtra = false; hojaOtra(UI.otra.l, UI.otra.i, UI.otra.k, true); return; }
    cerrarHoja(true);
  },
  exportar: function () {
    var b = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sofrito-" + iso(new Date()) + ".json"; a.click();
    return false;
  },
  "nube-conectar": function () {
    var repo = $("#nb-repo").value, token = $("#nb-token").value, bt = $("[data-a=nube-conectar]");
    UI.nb = { repo: repo, token: token };
    if (bt) { bt.textContent = "Conectando…"; bt.disabled = true; }
    NUBE.conectar(repo, token).then(function (x) {
      UI.nb = {}; render(); FX.s("logro");
      toast(x === "bajado" ? "Datos cargados desde GitHub" : "Conectado · copia subida");
    }, function (e) { UI.nb.err = e.message; render(); FX.s("uncheck"); });
    return false;
  },
  brasa: function () { abrirHoja(BRASA.hoja()); return false; },
  "brasa-q": function (e) { BRASA.enviar(e.q); return false; },
  "brasa-enviar": function () { var i = $("#bq"); BRASA.enviar(i && i.value); return false; },
  "nube-copiar": function () {
    var t = NUBE.clave(); if (!t) return false;
    var ok = function () { FX.s("check"); toast("Conexión copiada. Pégala en la app nueva"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () { prompt("Copia esto:", t); });
    else prompt("Copia esto:", t);
    return false;
  },
  "nube-pegar": function () {
    var usar = function (txt) {
      var c = NUBE.leerClave(txt);
      if (!c) { UI.nb = { err: "Eso no parece una conexión de Lar. Cópiala otra vez desde la app antigua." }; render(); return; }
      if (c.g && !IA.activa()) IA._poner(c.g, c.gm);
      UI.nb = { repo: c.repo, token: c.token }; render(); ACC["nube-conectar"]();
    };
    if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(usar, function () { var t = prompt("Pega aquí la conexión:"); if (t) usar(t); });
    else { var t = prompt("Pega aquí la conexión:"); if (t) usar(t); }
    return false;
  },
  "ia-conectar": function () {
    var i = $("#ia-clave"), bt = $("[data-a=ia-conectar]"), k = i && i.value;
    if (bt) { bt.textContent = "Comprobando…"; bt.disabled = true; }
    IA.conectar(k).then(function (m) { UI.iaErr = ""; render(); FX.s("logro"); toast("Gemini conectado · " + m); },
      function (e) { UI.iaErr = e.message; render(); FX.s("uncheck"); });
    return false;
  },
  "ia-quitar": function () { if (!confirm("¿Quitar la clave de Gemini de este móvil?")) return false; IA.quitar(); return true; },
  "ia-probar": function () { abrirHoja(BRASA.hoja()); return false; },
  "nube-sync": function () { NUBE.sync(); return false; },
  "nube-salir": function () {
    if (!confirm("¿Desconectar? Los datos se quedan en este móvil y en GitHub, pero dejan de sincronizarse.")) return false;
    NUBE.desconectar(); return true;
  },
  importar: function () { $("#fimp").click(); return false; },
  borrar: function () {
    if (NUBE.repo()) {
      if (!confirm("¿Borrar TODOS los datos de Lar, también la copia de GitHub?\n\nSi solo quieres dejar este móvil limpio, cancela y usa antes «Desconectar».")) return false;
      localStorage.removeItem(KEY); cargar(); guardar(); NUBE.sync();
    } else {
      if (!confirm("¿Borrar todos los datos de Lar en este móvil?")) return false;
      localStorage.removeItem(KEY); cargar();
    }
    UI.tab = "hoy"; return "entra";
  }
};
function alternar(arr, id) { var p = arr.indexOf(id); if (p >= 0) arr.splice(p, 1); else arr.push(id); }
function quitar(arr, id) { var p = arr.indexOf(id); if (p >= 0) arr.splice(p, 1); }
function setCfg(path, val) {
  var p = path.split("."), o = S.cfg;
  for (var i = 0; i < p.length - 1; i++) o = o[p[i]] = o[p[i]] || {};
  o[p[p.length - 1]] = val;
}
function autoPlanificar() {
  var pend = proximaPendiente(ahora());
  if (pend && S.cal[pend]) { crearSemana(pend, S.cal[pend]); toast("Semana del " + fechaCorta(pend) + " planificada"); }
}

/* ---------- Intro: la Brasa entra, saluda y salta hacia ti; al caer, la app aparece desde arriba ---------- */
var INTRO = false;
function intro() {
  var ov = document.getElementById("intro"); if (!ov) return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  scrollTo(0, 0);
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { ov.remove(); return; }
  /* Sale cada vez que se abre la app (o se recarga la página). Solo se salta si la recarga la ha hecho la propia app al actualizarse */
  try { if (sessionStorage.getItem("sofrito-sin-intro")) { sessionStorage.removeItem("sofrito-sin-intro"); ov.remove(); return; } } catch (e) {}
  INTRO = true;
  var d = diaActivo(), hr = ahora().getHours(), L = lunesDe(d), i = idxDia(d), sem = S.semanas[L];
  var saludo = hr >= 6 && hr < 14 ? ["Buenos", "<em>días</em>"] : hr >= 14 && hr < 21 ? ["Buenas", "<em>tardes</em>"] : ["Buenas", "<em>noches</em>"];
  var k = DIAS[i].toLowerCase() + " " + d.getDate(), linea, hechas = 0, noche = hr >= 23 || hr < 5, nA = 4;
  if (!sem) linea = "Vamos a montar <b>tu semana</b>";
  else {
    var cd = comidasDia(L, i), T = TURNOS[cd.dia.t], sig = null;
    if (cd.dia.t === "n" || cd.ht === "pn") noche = true;
    k = (cd.dia.t === "l" ? "Día libre" : "Turno de " + T.n.toLowerCase()) + " · " + k;
    ov.style.setProperty("--tc", "var(--t-" + cd.dia.t + ")");
    hechas = cd.lista.filter(function (x) { return x.hecho; }).length; nA = cd.lista.length;
    cd.lista.forEach(function (x) { if (!sig && !x.hecho && !x.fuera) sig = x; });
    var nm = minActivo();
    var sm = sig ? minutos(sig.hora) : 0; if (sm < 360) sm += 1440;
    linea = sig ? (sm + 30 < nm ? "Tienes pendiente <b>" + etiquetaComida(sig, cd.dia)[0].toLowerCase() + "</b> de las <b>" : "Te toca <b>" + etiquetaComida(sig, cd.dia)[0].toLowerCase() + "</b> a las <b>") + esc(sig.hora) + "</b><span>" + esc(sig.ref.n) + "</span>"
      : "Día <b>completo</b>. A descansar.";
  }
  ov.querySelector(".in-k").innerHTML = "<i></i>" + esc(k);
  ov.querySelector(".in-s").innerHTML = saludo.map(function (w, n) { return '<span class="w" style="--n:' + n + '">' + w + "</span>"; }).join(" ");
  ov.querySelector(".in-l").innerHTML = linea;
  /* El aro: cuatro tramos de metal, uno por comida. Se encienden uno tras otro los hechos; el siguiente, late */
  var C = 2 * Math.PI * 78, gap = 12, seg = C / nA - gap, svg = "", grados = gap / 2 / C * 360;
  for (var n = 0; n < nA; n++) {
    var rot = "rotate(" + (n * 360 / nA + grados) + " 84 84)";
    svg += '<circle class="pista" cx="84" cy="84" r="78" stroke-dasharray="' + seg.toFixed(1) + " " + (C - seg).toFixed(1) + '" transform="' + rot + '"/>';
    if (n < hechas) svg += '<circle class="valor" cx="84" cy="84" r="78" stroke-dasharray="' + seg.toFixed(1) + " " + C.toFixed(1) + '" stroke-dashoffset="' + seg.toFixed(1) + '" transform="' + rot + '" style="transition-delay:' + (1.0 + n * 0.16) + 's"/>';
    else if (n === hechas && sem) svg += '<circle class="toca" cx="84" cy="84" r="78" stroke-dasharray="' + seg.toFixed(1) + " " + (C - seg).toFixed(1) + '" transform="' + rot + '"/>';
  }
  var aro = ov.querySelector(".in-aro"); aro.innerHTML = svg;
  requestAnimationFrame(function () { requestAnimationFrame(function () { aro.querySelectorAll(".valor").forEach(function (c) { c.setAttribute("stroke-dashoffset", "0"); c.style.strokeDashoffset = "0"; }); }); });

  var mas = ov.querySelector(".in-mascota"), som = ov.querySelector(".in-sombra"), txt = ov.querySelector(".in-txt"), esc2 = ov.querySelector(".in-escena"), capa = ov.querySelector(".in-capa");
  /* El color de la Brasa en la intro es el mismo que tendrá luego en la app (noche, cansada, con energía…) */
  COMPA.iniciar();
  var palI = COMPA.animo().pal;
  var cara = function (c) { mas.innerHTML = BRASA.svg(c, palI); };
  cara("atenta");
  var W = innerWidth, H = innerHeight, sp = "cubic-bezier(.3,0,.5,1)";
  /* 1 · Entra dando dos saltitos desde abajo a la derecha y aterriza en el aro (con aplaste) */
  mas.animate([
    { transform: "translate(" + W * 0.6 + "px," + H * 0.45 + "px) scale(.45)", offset: 0, easing: "cubic-bezier(.2,.6,.4,1)" },
    { transform: "translate(" + W * 0.38 + "px," + H * 0.08 + "px) scale(.6)", offset: 0.22, easing: "cubic-bezier(.6,0,.8,.4)" },
    { transform: "translate(" + W * 0.26 + "px," + H * 0.2 + "px) scale(.66,.56)", offset: 0.36, easing: "cubic-bezier(.2,.6,.4,1)" },
    { transform: "translate(" + W * 0.1 + "px," + -H * 0.12 + "px) scale(.85)", offset: 0.62, easing: "cubic-bezier(.6,0,.8,.4)" },
    { transform: "translate(0,8px) scale(1.18,.8)", offset: 0.8, easing: "ease-out" },
    { transform: "translate(0,-6px) scale(.95,1.06)", offset: 0.9, easing: "ease-in-out" },
    { transform: "none", offset: 1 }
  ], { duration: 1050, fill: "backwards" });
  som.animate([{ opacity: 0, transform: "scale(.3)" }, { opacity: 0, transform: "scale(.3)", offset: 0.7 }, { opacity: 1, transform: "scale(1.2)", offset: 0.82 }, { opacity: 1, transform: "none" }], { duration: 1050, fill: "backwards" });
  var tos = [], fase = 0;
  function luego(ms, fn) { tos.push(setTimeout(fn, ms)); }
  /* 2 · Saluda: se pone contenta y se balancea de lado a lado, con chispas */
  luego(1150, function () {
    if (fase) return; fase = 1;
    cara("feliz");
    mas.animate([{ transform: "none" }, { transform: "rotate(-16deg) translateX(-6px)" }, { transform: "rotate(14deg) translateX(6px)" }, { transform: "rotate(-11deg) translateX(-4px)" }, { transform: "rotate(7deg) translateX(2px)" }, { transform: "none" }], { duration: 1000, easing: "ease-in-out" });
    var r = mas.getBoundingClientRect(); FX.chispas(r.left + r.width / 2, r.top + r.height * 0.35, 10, 60);
  });
  luego(2250, function () { if (fase === 1) cara("atenta"); });
  luego(2900, saltar);

  /* 3 · Se va a su sitio. La Brasa da un salto hasta donde vivirá en Hoy (encogiéndose por el camino) y,
     a la vez, la oscuridad se abre en un círculo desde donde estaba, con un borde de luz de su color:
     como si al moverse encendiera la casa. Al llegar, la intro desaparece y ella sigue ahí, ya en la app.
     Todo es vectorial (el dibujo encoge, nunca se agranda) y solo se animan transform, opacity y la máscara. */
  var t0 = Date.now(), fuera = false;
  var LUZ = { "": "255,120,40", N: "140,120,255", C: "200,90,45", E: "255,190,50" };
  function saltar() {
    if (fuera || Date.now() - t0 < 500) return; fuera = true; fase = 2;
    tos.forEach(clearTimeout);
    mas.getAnimations().forEach(function (a) { a.cancel(); });
    var R = mas.getBoundingClientRect(), c0 = { x: R.left + R.width / 2, y: R.top + R.height / 2 }, t1 = R.width;
    var dest = COMPA.reservar(), an = COMPA.animo(), luz = LUZ[an.pal] || LUZ[""];
    /* La que vuela va fuera de la intro, para que la máscara no la recorte */
    var vu = document.createElement("div"); vu.className = "in-vuelo"; vu.innerHTML = BRASA.svg(an.cara === "dormida" ? "dormida" : "feliz", an.pal);
    vu.style.width = vu.style.height = t1 + "px"; document.body.appendChild(vu);
    var aura = document.createElement("div"); aura.className = "in-aura"; document.body.appendChild(aura);
    mas.style.visibility = "hidden";
    txt.animate([{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: "translateY(-18px)", filter: "blur(8px)" }], { duration: 420, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
    aro.animate([{ opacity: 1, transform: "rotate(-90deg)" }, { opacity: 0, transform: "rotate(-30deg) scale(1.35)" }], { duration: 560, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
    som.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(.4)" }], { duration: 300, fill: "forwards" });
    var app = $("#app"), tabs = $(".tabs");
    app.style.transformOrigin = c0.x + "px " + (c0.y + scrollY) + "px";
    app.classList.add("aparece"); tabs.classList.add("aparece");
    var tAg = 150, tVu = 720, tAb = 950, ini = performance.now(), diag = Math.hypot(Math.max(c0.x, W - c0.x), Math.max(c0.y, H - c0.y)) + 120;
    var P1 = dest ? COMPA.punto(dest) : { x: W - 50, y: H * 0.3, t: 62 }, H0 = 0;
    (function () { var D = P1.y - c0.y, A = c0.y - Math.min(c0.y, P1.y) + 70, B = 8 * D + 16 * A; H0 = (B + Math.sqrt(Math.max(0, B * B - 64 * D * D))) / 32; })();
    function e3(u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
    function marco(t) {
      t -= ini;
      /* La Brasa: se agacha, sale estirada y vuela en parábola encogiendo hasta su tamaño de compañía */
      var x = c0.x, y = c0.y, k = 1, sx = 1, sy = 1, rot = 0;
      if (t < tAg) { var a = t / tAg; sx = 1 + .18 * a; sy = 1 - .22 * a; y += t1 * .11 * a; }
      else {
        var u = Math.min(1, (t - tAg) / tVu), p = dest ? COMPA.punto(dest) : P1, D = p.y - c0.y;
        x = c0.x + (p.x - c0.x) * u; y = c0.y + D * u - 4 * H0 * u + 4 * H0 * u * u;
        k = 1 + (p.t / t1 - 1) * e3(u);
        var vy = D - 4 * H0 + 8 * H0 * u, st = Math.min(.2, Math.abs(vy) / 2600);
        sx = 1 - st * .7; sy = 1 + st; rot = (p.x - c0.x) * .05 * Math.sin(Math.PI * u);
        if (u >= 1) { sx = 1.18; sy = .8; }
      }
      vu.style.transform = "translate(" + (x - t1 / 2) + "px," + (y - t1 / 2) + "px) rotate(" + rot + "deg) scale(" + k * sx + "," + k * sy + ")";
      /* La apertura: un círculo de bordes suaves que crece desde donde estaba, con su luz en el borde */
      var v = Math.max(0, Math.min(1, (t - 90) / tAb)), r = diag * e3(v), bl = 70 + 60 * v;
      var m = "radial-gradient(circle at " + c0.x + "px " + c0.y + "px, transparent " + r + "px, #000 " + (r + bl) + "px)";
      ov.style.webkitMaskImage = m; ov.style.maskImage = m;
      aura.style.background = "radial-gradient(circle at " + c0.x + "px " + c0.y + "px, rgba(" + luz + ",0) " + Math.max(0, r - 40) + "px, rgba(" + luz + "," + (.5 * (1 - v)) + ") " + (r + bl * .45) + "px, rgba(" + luz + ",0) " + (r + bl + 40) + "px)";
      if (t < Math.max(tAg + tVu, tAb + 90)) return requestAnimationFrame(marco);
      ov.remove(); aura.remove(); INTRO = false;
      COMPA.llegar(dest);
      vu.remove();
      setTimeout(function () { app.classList.remove("aparece"); tabs.classList.remove("aparece"); app.style.transformOrigin = ""; }, 700);
    }
    requestAnimationFrame(marco);
  }
  ov.addEventListener("click", function () { FX.s("arranque"); saltar(); });
}

/* ---------- Arranque ---------- */
function iniciar() {
  cargar();
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-a],[data-tab],button,label,summary,a");
    if (!el || el.closest("head")) return;
    if (el.matches("label[data-h]")) el = el.parentElement.closest("[data-a],[data-tab],button,summary,a") || el;
    FX.vibra(8);
    if (!el.matches("label.sw, label:not([data-h])")) FX.toque();
    if (!el.dataset.a && !el.dataset.tab) return;
    if (el.dataset.tab && !el.dataset.a) {
      if (UI.tab !== el.dataset.tab) { UI.tab = el.dataset.tab; UI.plan = null; UI.sem = null; scrollTo(0, 0); FX.s("tab", TABS.indexOf(UI.tab)); render(true); }
      return;
    }
    var f = ACC[el.dataset.a]; if (!f) return;
    ev.stopPropagation();
    var r = f(el.dataset, el);
    if (r !== false) render(r === "entra");
  });
  document.addEventListener("input", function (ev) {
    if (ev.target.id === "rec-q") { UI.recQ = ev.target.value; filtrarRecetario(); }
    if (ev.target.id === "al-q") {
      var qa = normTxt(ev.target.value.trim()), hay = 0;
      document.querySelectorAll(".al-sec").forEach(function (sec) {
        var n = 0; sec.querySelectorAll(".al-it").forEach(function (it) { var si = !qa || it.dataset.txt.indexOf(qa) >= 0; it.style.display = si ? "" : "none"; if (si) n++; });
        sec.style.display = n ? "" : "none"; hay += n;
      });
      $("#al-nada").style.display = hay ? "none" : "";
    }
    if (ev.target.id === "fc-q") {
      var qf = normTxt(ev.target.value.trim());
      document.querySelectorAll(".fc-op").forEach(function (b) { b.style.display = (qf ? b.dataset.txt.indexOf(qf) >= 0 : !b.dataset.otra) ? "" : "none"; });
    }
    if (ev.target.id === "cm-q" && UI.comi) { UI.comi.q = ev.target.value; $("#cm-lista").innerHTML = listaComi(); }
    if (ev.target.classList && ev.target.classList.contains("cm-g") && UI.comi) { UI.comi.its[+ev.target.dataset.n][1] = Math.max(0, parseFloat(String(ev.target.value).replace(",", ".")) || 0); $("#cm-mac").innerHTML = macComi(); }
    if (ev.target.id === "pi-q" && UI.pico) { UI.pico.q = ev.target.value; $("#pi-lista").innerHTML = listaPico(); }
    if (ev.target.classList && ev.target.classList.contains("pf-g") && UI.pico && UI.pico.foto) { UI.pico.foto.items[+ev.target.dataset.n].gramos = parseFloat(String(ev.target.value).replace(",", ".")) || 0; $("#pf-mac").innerHTML = macFoto(); }
    if (ev.target.id === "pi-n" && UI.pico) { UI.pico.n = ev.target.value; $("#pi-mac").innerHTML = macPico(); }
    if (ev.target.id === "ot-q" && UI.otra) { UI.otra.q = ev.target.value; $("#ot-lista").innerHTML = listaOtra(); }
  });
  document.addEventListener("change", function (ev) {
    var el = ev.target;
    if (el.id === "pi-foto") {
      var fp = el.files[0]; if (!fp || !UI.pico) return;
      if (!IA.activa()) { toast("Conecta Gemini en Ajustes › La Brasa · IA"); return; }
      var nota = ($("#pi-nota") || {}).value || "", Pp = UI.pico;
      $("#pi-foto-t").textContent = "Mirando la foto…";
      prepararFoto(fp).then(function (f) {
        return IA.foto(f.b64, nota.trim()).then(function (o) {
          if (UI.pico !== Pp) return;
          Pp.foto = { url: f.url, nota: o.nota || "", items: (o.items || []).map(function (it) {
            return { nombre: String(it.nombre || "Picoteo").slice(0, 60), gramos: Math.max(0, +it.gramos || 0), kcal: Math.max(0, +it.kcal || 0), prot: Math.max(0, +it.prot || 0), hc: Math.max(0, +it.hc || 0), grasa: Math.max(0, +it.grasa || 0), etiqueta: !!it.etiqueta };
          }) };
          FX.s("tap"); hojaPico(Pp.l, Pp.i, true);
        });
      }).catch(function (e) {
        var t = $("#pi-foto-t"); if (t) t.textContent = "Hazle una foto (plato, bolsa o etiqueta)";
        toast(e.message === "tope" ? "Hoy ya has usado todas las consultas a Gemini" : e.message === "saturado" ? "Gemini está saturado: prueba en un rato o búscalo en la lista" : "No he podido leer la foto: " + e.message);
      });
      return;
    }
    if (el.id === "fu-foto") {
      var fl = el.files[0]; if (!fl) return;
      $("#fu-foto-t").textContent = "Preparando…";
      prepararFoto(fl).then(function (f) {
        UI.fuFoto = f.b64; UI.fuFotoUrl = f.url;
        $("#fu-foto-t").textContent = "Foto lista · cambiar";
        var old = document.querySelector(".fu-mini"); if (old) old.remove();
        el.closest(".fila").insertAdjacentHTML("beforeend", '<img class="fu-mini" src="' + f.url + '" alt="">');
      }, function (e) { $("#fu-foto-t").textContent = "Añadir foto"; toast(e.message); });
      return;
    }
    if (el.id === "fimp") {
      var file = el.files[0]; if (!file) return;
      file.text().then(function (t) {
        try { var d = JSON.parse(t); if (!d.cfg || !d.semanas) throw 0; localStorage.setItem(KEY, JSON.stringify(d)); cargar(); guardar(); render(true); toast("Datos importados"); }
        catch (x) { toast("Ese archivo no es una copia de Lar"); }
      });
      return;
    }
    if (el.dataset.hd) {
      var dd = S.semanas[el.dataset.l].dias[+el.dataset.i], q = el.dataset.hd;
      if (q === "gym") { dd.gym = el.checked; delete dd.gymH; delete dd.horas; }
      else if (q === "gymH") { if (el.value) dd.gymH = el.value; delete dd.horas; }
      else if (el.value) { dd.horas = dd.horas || {}; dd.horas[q.split(".")[1]] = el.value; }
      guardar(); FX.s("tap"); render(); hojaDia(el.dataset.l, +el.dataset.i, true);
      return;
    }
    if (!el.dataset.cfg) return;
    var v;
    if (el.dataset.tipo === "bool") v = el.checked;
    else if (el.dataset.tipo === "str") v = el.value;
    else if (el.dataset.tipo === "int") v = parseInt(el.value, 10);
    else v = el.value === "" ? null : Math.max(0, parseFloat(el.value));
    setCfg(el.dataset.cfg, v);
    /* Burritos: se ponen (o se quitan) en las semanas ya planificadas que aún no han empezado */
    if (el.dataset.cfg === "burritos" || el.dataset.cfg === "burritoK") {
      var lHoy = lunesDe(ahora());
      Object.keys(S.semanas).forEach(function (l) { if (l > lHoy) ponerBurritos(S.semanas[l], !!S.cfg.burritos); });
    }
    guardar(); FX.s("tap");
    render();
  });
  $("#velo").addEventListener("click", function () { cerrarHoja(); });
  /* La hoja se cierra arrastrándola hacia abajo, como en iOS.
     touchmove no es pasivo: cuando la hoja está arriba del todo y el dedo baja, se cancela el scroll nativo
     (si no, el rebote de iOS se come el gesto y la hoja no se mueve). Se cierra si baja 110 px o si el gesto es rápido */
  (function () {
    var hj = $("#hoja"), velo = $("#velo"), y0 = null, dy = 0, t0 = 0, arrastra = false;
    function soltar(cancelado) {
      if (y0 === null) return;
      var v = dy / Math.max(1, Date.now() - t0);
      hj.style.transition = ""; hj.style.transform = ""; velo.style.transition = ""; velo.style.opacity = "";
      $("#app").style.transition = ""; $("#app").style.transform = "";
      if (arrastra && !cancelado && (dy > 110 || (dy > 30 && v > 0.5))) { FX.vibra(10); cerrarHoja(); }
      y0 = null; dy = 0; arrastra = false;
    }
    hj.addEventListener("touchstart", function (ev) {
      if (ev.touches.length !== 1) return;
      y0 = ev.touches[0].clientY; t0 = Date.now(); dy = 0; arrastra = false;
    }, { passive: true });
    hj.addEventListener("touchmove", function (ev) {
      if (y0 === null) return;
      var d = ev.touches[0].clientY - y0;
      if (!arrastra) {
        /* Solo empieza a arrastrar si la hoja está arriba del todo y el dedo va hacia abajo */
        if (d > 4 && hj.scrollTop <= 0) { arrastra = true; y0 = ev.touches[0].clientY; t0 = Date.now(); d = 0; }
        else if (d < -4 || hj.scrollTop > 0) { y0 = null; return; }
        else return;
      }
      ev.preventDefault();
      dy = Math.max(0, d);
      hj.style.transition = "none"; velo.style.transition = "none";
      hj.style.transform = "translate(-50%," + dy + "px)";
      velo.style.opacity = String(Math.max(0, 1 - dy / 500));
      var ap = $("#app"), p = Math.min(1, dy / 400); ap.style.transition = "none"; ap.style.transform = "scale(" + (.94 + .06 * p) + ")";
    }, { passive: false });
    hj.addEventListener("touchend", function () { soltar(false); });
    hj.addEventListener("touchcancel", function () { soltar(true); });
  })();
  NUBE.iniciar(function (cambiaronDatos) {
    if (cambiaronDatos) render();
    else if (NUBE.repo()) {
      var b = $("#nube-blq"); if (b) b.innerHTML = bloqueNube();
      var pt = $("summary .nube-pt"); if (pt) pt.outerHTML = puntoNube();
    }
  }).then(function () { if (NUBE.repo()) { autoPlanificar(); render(); } vigilarFuera(); traerSueno(); });
  /* Sin GitHub se planifica ya; con GitHub, después de traer lo de otros dispositivos */
  if (!NUBE.repo()) autoPlanificar();
  render(true);
  intro();
  COMPA.iniciar();
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) return;
    render();
    /* Primero se trae lo de otros dispositivos; luego se planifica y se mira lo de fuera */
    NUBE.sync().then(function () { autoPlanificar(); render(); vigilarFuera(); traerSueno(); });
  });
  vigilarFuera();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    /* updateViaCache "none": el propio sw.js tampoco sale de la caché. Al abrir o volver a la app se busca versión nueva,
       y cuando la nueva toma el control se recarga una vez sola */
    var tenia = !!navigator.serviceWorker.controller, recargada = false;
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
      reg.update();
      document.addEventListener("visibilitychange", function () { if (!document.hidden) reg.update(); });
    }).catch(function () {});
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      /* Durante la intro no se recarga (la cortaría): la app ya se ha cargado de la red, así que es la versión nueva */
      if (tenia && !recargada && !INTRO) { recargada = true; try { sessionStorage.setItem("sofrito-sin-intro", "1"); } catch (e) {} location.reload(); }
    });
    navigator.serviceWorker.addEventListener("message", function (e) { if (e.data && e.data.tab && UI.tab !== e.data.tab) { UI.tab = e.data.tab; scrollTo(0, 0); render(true); } });
    navigator.serviceWorker.addEventListener("message", function (e) { if (e.data && e.data.version) { UI.version = e.data.version; var v = $("#version"); if (v) v.textContent = "Versión " + UI.version; } });
    navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage("version"); });
  }
}
document.addEventListener("DOMContentLoaded", iniciar);
