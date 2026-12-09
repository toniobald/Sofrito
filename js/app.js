/* Sofrito · interfaz */

var I = {
  hoy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  semana: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
  compra: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
  cocina: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 10h2M20 10h2M9 6c0-1 1-1.5 1-2.5M13 6c0-1 1-1.5 1-2.5"/></svg>',
  ajustes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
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
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  libro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21h15"/></svg>'
};

var UI = { tab: "hoy", sem: null, plan: null };
var $ = function (s) { return document.querySelector(s); };
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function attrs(o) { var s = ""; for (var k in o) s += " data-" + k + '="' + esc(o[k]) + '"'; return s; }

var COLORES_CAT = { ternera: "var(--tomate)", cerdo: "#C0567A", pollo: "var(--azafran)", pavo: "#B9852E", salmon: "#E07A5F", blanco: "var(--mar)", lata: "#4E7F8F", gambas: "#E58A5A", huevo: "#D8B13A", legumbre: "var(--oliva)", tofu: "#8A8F6A" };

/* ---------- Fecha "de hoy" (de madrugada sigue contando el día anterior) ---------- */
function ahora() { return new Date(); }
function diaActivo() {
  var d = ahora();
  if (d.getHours() < 6) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/* ---------- Render principal ---------- */
function render() {
  var v = "";
  if (UI.tab === "hoy") v = vHoy();
  else if (UI.tab === "semana") v = vSemana();
  else if (UI.tab === "compra") v = vCompra();
  else if (UI.tab === "cocina") v = vCocina();
  else v = vAjustes();
  /* Mantener abiertos los desplegables al repintar la misma pestaña */
  var abiertos = [];
  document.querySelectorAll("#view details").forEach(function (d) { abiertos.push(d.open); });
  var tabPrevio = render.tab; render.tab = UI.tab;
  $("#view").innerHTML = v;
  if (tabPrevio === UI.tab && abiertos.length) document.querySelectorAll("#view details").forEach(function (d, i) { if (i < abiertos.length) d.open = abiertos[i]; });
  var pend = proximaPendiente(ahora());
  document.querySelectorAll(".tabs button").forEach(function (b) {
    b.classList.toggle("on", b.dataset.tab === UI.tab);
    var pt = b.querySelector(".pt");
    if (pt) pt.style.display = (b.dataset.tab === "semana" && pend) ? "block" : "none";
  });
}

function cabecera(titulo, sub) {
  return '<div class="top"><div><div class="marca"><i></i>Sofrito</div><h1>' + titulo + '</h1>' + (sub ? '<div class="sub" style="margin-top:6px">' + sub + "</div>" : "") + "</div></div>";
}

/* ---------- HOY ---------- */
function vHoy() {
  var d = diaActivo(), L = lunesDe(d), i = idxDia(d), sem = S.semanas[L];
  var titulo = DIAS[i] + " " + d.getDate();
  var h = "";
  if (!sem) {
    h += cabecera(esc(titulo), MESES_L[d.getMonth()] + " · sin menú todavía");
    h += '<div class="card"><h2>Empezamos</h2><p class="sub">¿Qué turno tienes esta semana? Con eso te preparo el menú, la compra y la tanda de cocina. Luego puedes ajustar días libres y días de gym.</p>' + botonesTurno("gen", L) + "</div>";
    h += '<p class="nota">Las cantidades salen de tu objetivo (' + num(S.cfg.kcal) + " kcal, " + S.cfg.prot + " g de proteína, " + S.cfg.grasa + " g de grasa). Lo cambias en Ajustes.</p>";
    return h;
  }
  var cd = comidasDia(L, i), dia = cd.dia, T = TURNOS[dia.t];
  h += cabecera(esc(titulo), MESES_L[d.getMonth()] + (dia.t === "l" ? " · día libre" : " · turno de " + T.n.toLowerCase()));
  h += '<div class="fila" style="margin:-6px 4px 16px">' +
    '<button class="chip ' + (dia.gym ? "oliva" : "") + '"' + attrs({ a: "gym", l: L, i: i }) + ">" + I.gym + (dia.gym ? "Entreno " + esc(cd.gymHora) : "Sin gym hoy") + "</button>" +
    (T.trabajo ? '<span class="chip mar">' + I.taper + "Táper: " + (T.trabajo === "comida" ? "comida" : "cena") + "</span>" : "") + "</div>";

  h += avisosHoy(d);

  /* Macros */
  var hc = carbsObjetivo(), t = cd.tot;
  h += '<div class="card"><div class="macros">' +
    mac("k", "kcal", t.k, S.cfg.kcal, "var(--ink)") +
    mac("p", "Prot", t.p, S.cfg.prot, "var(--p)") +
    mac("c", "HC", t.c, hc, "var(--c)") +
    mac("f", "Grasa", t.f, S.cfg.grasa, "var(--g)") + "</div>" +
    (cd.pendiente ? '<p class="peq mut" style="margin:10px 0 0">Hay una comida fuera: sus macros quedan pendientes.</p>' : "") + "</div>";

  /* Línea del día */
  h += '<div class="seccion-t"><h2>El día</h2><span class="peq mut">' + (T.nota ? "" : "") + "</span></div>";
  h += '<div class="linea">';
  var gymPuesto = !dia.gym;
  var gm = minutos(cd.gymHora); if (gm < 360) gm += 1440;
  cd.lista.forEach(function (x) {
    var xm = minutos(x.hora); if (xm < 360) xm += 1440;
    if (!gymPuesto && gm <= xm) { h += hitoGym(cd.gymHora); gymPuesto = true; }
    h += tarjetaComida(L, i, x, dia);
  });
  if (!gymPuesto) h += hitoGym(cd.gymHora);
  h += "</div>";
  if (T.nota) h += '<p class="nota">' + esc(T.nota) + "</p>";
  h += '<p class="nota">≈ Macros calculados con valores de referencia. Cuando tengas las etiquetas, cámbialos en Ajustes › Alimentos.</p>';
  return h;
}

function hitoGym(hora) { return '<div class="hito gym"><span class="hora">' + esc(hora) + "</span>" + I.gym + "Gimnasio</div>"; }

function mac(cls, label, v, obj, color) {
  var pct = obj ? Math.min(100, v / obj * 100) : 0;
  return '<div class="mac ' + cls + '"><div class="l"><i style="background:' + color + '"></i>' + label + '</div><div class="v">' + num(v) +
    (obj ? " <small>/ " + num(obj) + "</small>" : ' <small title="Sin kcal objetivo">pend.</small>') + '</div><div class="barra"><b style="width:' + pct + "%;background:" + color + '"></b></div></div>';
}

function etiquetaComida(x, dia) {
  if (x.key === "desayuno") {
    var antes = dia.gym && minutos(x.hora) < minutos(horario(dia.t).gym);
    return ["Desayuno", antes ? "antes de entrenar" : ""];
  }
  if (x.key === "post") return dia.gym ? ["Post-entreno", ""] : ["Merienda", ""];
  if (x.key === "comida") return ["Comida", ""];
  return ["Merienda-cena", ""];
}

function tarjetaComida(L, i, x, dia) {
  var et = etiquetaComida(x, dia), p = x.ref;
  var esPlato = x.tipo === "plato";
  var h = '<div class="hito"><span class="hora">' + esc(x.hora) + '</span><div class="card comida' + (x.hecho ? " hecho" : "") + '">';
  h += '<div class="c-cab"><div><div class="c-tipo">' + et[0] + (et[1] ? '<span class="t2">· ' + et[1] + "</span>" : "") +
    (x.trabajo ? '<span class="chip mar" style="height:22px;padding:0 8px;font-size:11px;letter-spacing:0;text-transform:none">' + I.taper + "trabajo</span>" : "") + "</div>" +
    '<div class="c-plato">' + esc(p.n) + "</div></div>" +
    '<button class="check' + (x.hecho ? " on" : "") + '"' + attrs({ a: "hecho", l: L, i: i, k: x.key }) + ' aria-label="Hecho">' + I.check + "</button></div>";
  if (x.fuera) {
    h += '<p class="fuera-msg">Comes fuera. ' + (p.batch ? "Si el táper ya estaba hecho, queda guardado para otro día." : "Este plato no cuenta en la compra.") + "</p>";
  } else {
    h += '<div class="ings">' + x.items.map(function (it) {
      var a = alimento(it[0]);
      return '<span class="ing' + (it[2] === "c" ? " c" : "") + '"><b>' + esc(cantidad(it[0], it[1])) + "</b>" + (a.cn !== undefined ? (a.cn ? " " + esc(a.cn) : "") : " " + esc(nombreCorto(a.n))) + "</span>";
    }).join("") + "</div>";
  }
  h += '<div class="c-pie"><div class="c-mac">' + (x.fuera ? "<span>macros pendientes</span>" : "<span><b>" + num(x.mac.k) + "</b> kcal</span><span>P <b>" + num(x.mac.p) + "</b></span><span>HC <b>" + num(x.mac.c) + "</b></span>") + "</div>";
  h += '<div class="c-acc">';
  h += '<button class="ibtn"' + attrs({ a: "receta", l: L, i: i, k: x.key }) + ' aria-label="Receta">' + I.libro + "</button>";
  if (esPlato) {
    h += '<button class="ibtn' + (x.fuera ? " on" : "") + '"' + attrs({ a: "fuera", l: L, i: i, k: x.key }) + ' aria-label="Como fuera">' + I.fuera + "</button>";
  }
  h += '<button class="ibtn"' + attrs({ a: "cambiar", l: L, i: i, k: x.key }) + ' aria-label="Cambiar">' + I.cambiar + "</button>";
  h += "</div></div></div></div>";
  return h;
}

function nombreCorto(n) {
  return n.replace(/ \(.*\)$/, "").replace("Arroz blanco ultracongelado", "arroz").replace("Lomos de ", "").replace(" sin espinas", "").toLowerCase();
}

function avisosHoy(d) {
  var h = "", L = lunesDe(d), sig = sumaDias(L, 7);
  var pend = proximaPendiente(ahora());
  if (pend) {
    h += '<div class="card aviso"><div class="aviso-t"><div class="ico">' + I.semana + '</div><div style="flex:1"><h3>Toca planificar la semana que viene</h3><p class="sub" style="margin:4px 0 12px">Semana del ' + fechaCorta(pend) + ". ¿Qué turno tienes?</p>" + botonesTurno("gen", pend) +
      '<button class="btn sec peq mt"' + attrs({ a: "ir-plan", l: pend }) + ">Ajustar días libres y gym</button></div></div></div>";
  }
  /* Compra y tanda de la semana que viene (se hacen esta semana) */
  [sig, L].forEach(function (w) {
    if (!S.semanas[w]) return;
    var info = infoCompra(w), hoyIso = iso(d);
    if (info.compra === hoyIso) {
      var lc = listaCompra(w), quedan = lc.filter(function (x) { return !x.desp && !x.ok && x.compra > 0; }).length;
      h += '<div class="card aviso oliva"><div class="aviso-t"><div class="ico">' + I.compra + '</div><div style="flex:1"><h3>Hoy toca compra · ' + esc(info.compraHora) + '</h3><p class="sub" style="margin:4px 0 10px">' + (quedan ? quedan + " cosas en la lista." : "Lista completa.") + '</p><button class="btn peq"' + attrs({ a: "ir", tab: "compra", l: w }) + ">Abrir la lista</button></div></div></div>";
    }
    if (info.prep === hoyIso) {
      var t = tandaSemana(w);
      if (t.lotes.length) h += '<div class="card aviso azafran"><div class="aviso-t"><div class="ico">' + I.cocina + '</div><div style="flex:1"><h3>Hoy toca tanda de cocina · ' + esc(info.prepHora) + '</h3><p class="sub" style="margin:4px 0 10px">' + t.lotes.map(function (l) { return esc(l.p.n); }).join(" · ") + '</p><button class="btn peq"' + attrs({ a: "ir", tab: "cocina", l: w }) + ">Ver qué cocinar</button></div></div></div>";
    }
  });
  var sacar = sacarCongelador(d);
  if (sacar.length) {
    h += '<div class="card aviso mar"><div class="aviso-t"><div class="ico">' + I.copo + '</div><div><h3>Esta noche, saca del congelador</h3><p class="sub" style="margin:4px 0 0">' + sacar.map(function (s) { return esc(s.p.n) + " (mañana, " + (s.comida === "comida" ? "comida" : "cena") + ")"; }).join("<br>") + "</p></div></div></div>";
  }
  return h;
}

function botonesTurno(accion, L) {
  return '<div class="turnos">' + ["m", "t", "n"].map(function (t) {
    return '<button class="turno-b"' + attrs({ a: accion, l: L, t: t }) + ">" + TURNOS[t].n + "<small>" + horaTurno(t) + "</small></button>";
  }).join("") + "</div>";
}
function horaTurno(t) { return { m: "07–15 h", t: "15–23 h", n: "23–07 h" }[t] || ""; }

/* ---------- SEMANA ---------- */
function semanaElegida() {
  var L = lunesDe(diaActivo()), sig = sumaDias(L, 7);
  if (UI.sem === "sig") return sig;
  if (UI.sem === "act") return L;
  return L;
}
function selectorSemana() {
  var L = lunesDe(diaActivo()), sig = sumaDias(L, 7), w = semanaElegida();
  return '<div class="seg"><button class="' + (w === L ? "on" : "") + '"' + attrs({ a: "sem", s: "act" }) + ">Esta semana<small>" + fechaCorta(L) + " – " + fechaCorta(sumaDias(L, 6)) + "</small></button>" +
    '<button class="' + (w === sig ? "on" : "") + '"' + attrs({ a: "sem", s: "sig" }) + ">La que viene<small>" + fechaCorta(sig) + " – " + fechaCorta(sumaDias(sig, 6)) + "</small></button></div>";
}

function vSemana() {
  var w = semanaElegida(), sem = S.semanas[w];
  var h = cabecera("Semana", "Menú rotativo · comida y merienda-cena");
  h += selectorSemana();
  if (!sem || (UI.plan && UI.plan.l === w)) return h + planificador(w);
  var hoyIso = iso(diaActivo());
  var tp = turnoPrincipal(sem);
  h += '<div class="entre" style="margin:0 4px 12px"><div class="fila">' + (tp ? '<span class="chip on">Turno de ' + TURNOS[tp].n.toLowerCase() + "</span>" : "") +
    '<span class="chip oliva">' + I.gym + sem.dias.filter(function (d) { return d.gym; }).length + " días</span></div>" +
    '<div class="fila"><button class="ibtn"' + attrs({ a: "editar-plan", l: w }) + ' aria-label="Cambiar turnos">' + I.semana + '</button><button class="ibtn"' + attrs({ a: "rehacer", l: w }) + ' aria-label="Rehacer menú">' + I.cambiar + "</button></div></div>";

  sem.dias.forEach(function (d, i) {
    var f = sumaDias(w, i), cd = comidasDia(w, i);
    var porKey = {}; cd.lista.forEach(function (x) { porKey[x.key] = x; });
    h += '<div class="card dia' + (f === hoyIso ? " hoy" : "") + '"><div class="dia-cab"><h3>' + DIAS[i] + '<span class="fecha">' + fechaCorta(f) + "</span></h3>" +
      '<div class="fila"><span class="chip t-' + d.t + '" style="height:24px">' + TURNOS[d.t].n + "</span>" + (d.gym ? '<span class="mini tanda" style="background:var(--oliva-s);color:var(--oliva)">' + I.gym + "</span>" : "") + "</div></div>";
    ["comida", "cena"].forEach(function (k) {
      var x = porKey[k], p = x.ref;
      h += '<button class="slot"' + attrs({ a: "receta", l: w, i: i, k: k }) + '><span class="k">' + (k === "comida" ? "Comida" : "Cena") + '</span><span class="cat-dot" style="background:' + COLORES_CAT[p.cat] + '"></span><span class="n">' + esc(p.n) + '</span><span class="b">' +
        (x.fuera ? '<span class="mini fuera">' + I.fuera + "</span>" : "") +
        (p.batch ? '<span class="mini tanda" title="De la tanda">' + I.tanda + "</span>" : "") +
        (x.trabajo ? '<span class="mini taper" title="Táper al trabajo">' + I.taper + "</span>" : "") + "</span></button>";
    });
    h += '<div class="peq mut" style="margin-top:6px">' + esc(desayuno(d.des).n) + " · " + esc(post(d.post).n) + "</div>";
    h += "</div>";
  });

  /* Resumen de proteínas */
  var cuenta = {};
  sem.dias.forEach(function (d) { [d.comida, d.cena].forEach(function (id) { var c = plato(id).cat; cuenta[c] = (cuenta[c] || 0) + 1; }); });
  h += '<div class="seccion-t"><h2>Esta semana comes</h2></div><div class="card"><div class="resumen">';
  for (var c in cuenta) h += '<span class="chip"><span class="cat-dot" style="background:' + COLORES_CAT[c] + '"></span>' + esc(CATEGORIAS[c].n) + " <b class='mono'>" + cuenta[c] + "</b></span>";
  h += '</div><p class="peq mut" style="margin:12px 0 0"><span class="mini tanda" style="display:inline-grid;vertical-align:middle">' + I.tanda + '</span> de la tanda &nbsp; <span class="mini taper" style="display:inline-grid;vertical-align:middle">' + I.taper + "</span> táper al trabajo</p></div>";
  return h;
}

function planificador(w) {
  var sem = S.semanas[w];
  if (!UI.plan || UI.plan.l !== w) {
    var t0 = S.cal[w] || turnoPrincipal(sem) || "m";
    UI.plan = { l: w, t: t0, dias: sem ? sem.dias.map(function (d) { return { t: d.t, gym: d.gym }; }) : diasPorDefecto(t0), editando: !!sem };
  }
  var P = UI.plan;
  var h = '<div class="card"><h2>' + (P.editando ? "Cambiar turnos" : "Planificar la semana") + '</h2><p class="sub">Elige el turno de la semana. Luego toca cada día para cambiarlo (M, T, N o L de libre) y marca los días de gym.</p>';
  h += '<div class="turnos">' + ["m", "t", "n"].map(function (t) {
    return '<button class="turno-b' + (P.t === t ? " on" : "") + '"' + attrs({ a: "plan-turno", t: t }) + ">" + TURNOS[t].n + "<small>" + horaTurno(t) + "</small></button>";
  }).join("") + "</div>";
  h += '<div class="plan-dias">' + P.dias.map(function (d, i) {
    return '<div class="pd"><span class="dn">' + DIAS_C[i] + '</span><button class="t-' + d.t + '"' + attrs({ a: "plan-dia", i: i }) + ">" + TURNOS[d.t].corto + '</button><button class="g' + (d.gym ? " on" : "") + '"' + attrs({ a: "plan-gym", i: i }) + ">gym</button></div>";
  }).join("") + "</div>";
  h += '<button class="btn tomate ancho"' + attrs({ a: "plan-ok" }) + ">" + (P.editando ? "Guardar turnos" : "Generar menú y compra") + "</button>";
  if (P.editando) h += '<p class="peq mut" style="margin:10px 2px 0">Se mantienen los platos y se recolocan los tápers según los turnos nuevos.</p><button class="btn sec ancho mt"' + attrs({ a: "plan-cancel" }) + ">Cancelar</button>";
  h += "</div>";
  return h;
}

/* ---------- COMPRA ---------- */
function semanaCompra() {
  if (UI.sem) return semanaElegida();
  var L = lunesDe(diaActivo()), sig = sumaDias(L, 7);
  return S.semanas[sig] ? sig : L;
}

function vCompra() {
  var w = semanaCompra();
  if (!UI.sem) UI.sem = w === lunesDe(diaActivo()) ? "act" : "sig";
  var h = cabecera("Compra", "");
  h += selectorSemana();
  if (!S.semanas[w]) return h + '<div class="card vacio"><div class="big">—</div><p class="sub">Esta semana aún no tiene menú.</p><button class="btn"' + attrs({ a: "ir", tab: "semana", l: w }) + ">Planificarla</button></div>";
  var info = infoCompra(w), lista = listaCompra(w);
  var compra = lista.filter(function (x) { return !x.desp; }), desp = lista.filter(function (x) { return x.desp; });
  var tot = compra.filter(function (x) { return x.compra > 0; }).length, ok = compra.filter(function (x) { return x.ok && x.compra > 0; }).length;
  var dc = deIso(info.compra);
  h += '<div class="card"><div class="entre"><div><h3>' + DIAS[idxDia(dc)] + " " + dc.getDate() + " " + MESES[dc.getMonth()] + " · " + esc(info.compraHora) + '</h3><div class="peq mut">Para el menú del ' + fechaCorta(w) + " al " + fechaCorta(sumaDias(w, 6)) + '</div></div><span class="num" style="font-size:20px;font-weight:600">' + ok + "/" + tot + '</span></div><div class="progreso"><b style="width:' + (tot ? ok / tot * 100 : 0) + '%"></b></div>' +
    '<div class="fila mt"><button class="btn peq"' + attrs({ a: "compartir", l: w }) + ">" + I.share + 'Compartir</button><button class="btn sec peq"' + attrs({ a: "compra-reset", l: w }) + ">Desmarcar</button></div></div>";

  /* Agrupar por tienda y sección */
  var porTienda = {}, ordenT = [];
  compra.forEach(function (x) { if (!porTienda[x.tienda]) { porTienda[x.tienda] = []; ordenT.push(x.tienda); } porTienda[x.tienda].push(x); });
  ordenT.sort(function (a, b) { return TIENDAS.indexOf(a) - TIENDAS.indexOf(b); });
  ordenT.forEach(function (t) {
    var its = porTienda[t];
    h += '<div class="tienda-t">' + esc(t) + "<span>" + its.length + " cosas</span></div>";
    var sec = null, abierto = false;
    its.forEach(function (x) {
      if (x.a.sec !== sec) { if (abierto) h += "</div>"; sec = x.a.sec; h += '<div class="sec-t">' + SECCIONES[sec].n + '</div><div class="lista">'; abierto = true; }
      h += itemCompra(w, x);
    });
    if (abierto) h += "</div>";
  });

  if (desp.length) {
    h += '<details class="desp"><summary><div class="tienda-t">Despensa<span>solo si te falta · ' + desp.length + "</span></div></summary>";
    h += '<div class="lista">' + desp.map(function (x) { return itemCompra(w, x); }).join("") + "</div></details>";
  }
  h += '<p class="nota">Las cantidades ya incluyen las raciones ajustadas a tu objetivo. Los pesos de carne, pescado, patata y verdura son en crudo; las latas, escurridas. Toca «tengo» para descontar lo que ya hay en casa.</p>';
  return h;
}

function itemCompra(w, x) {
  var qty, det = "";
  if (x.falta <= 0) qty = "ya lo tienes";
  else if (x.packs) { var pk = x.a.pack.pk || ["envase", "envases"]; qty = x.packs + " " + pk[x.packs > 1 ? 1 : 0]; det = x.a.pack.n + " · usas " + cantidad(x.id, x.falta) + (x.sobra > 0.001 ? " · sobran " + cantidad(x.id, x.sobra) : ""); }
  else { qty = cantidad(x.id, x.compra); }
  var sub = x.desp ? "Esta semana usas " + cantidad(x.id, x.usa) : (x.a.est === "crudo" ? "peso en crudo" : x.a.est === "escurrido" ? "peso escurrido" : "");
  return '<div class="item' + (x.ok ? " ok" : "") + (x.falta <= 0 ? " cero" : "") + '"><button class="check' + (x.ok ? " on" : "") + '"' + attrs({ a: "compra-ok", l: w, id: x.id }) + ' aria-label="Marcar">' + I.check + "</button>" +
    '<div class="txt"' + attrs({ a: "compra-ok", l: w, id: x.id }) + '><div class="nm">' + esc(x.a.n) + "</div>" + (sub ? '<div class="dt">' + sub + "</div>" : "") +
    '<button class="tengo"' + attrs({ a: "tengo", l: w, id: x.id }) + ">" + (x.tengo ? "tengo " + cantidad(x.id, x.tengo) + " · cambiar" : "tengo en casa…") + "</button></div>" +
    '<div class="qty">' + esc(qty) + (det ? "<small>" + esc(det) + "</small>" : "") + "</div></div>";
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
  var w = semanaCompra();
  if (!UI.sem) UI.sem = w === lunesDe(diaActivo()) ? "act" : "sig";
  var h = cabecera("Cocina", "Tanda de la semana y tápers");
  h += selectorSemana();
  if (!S.semanas[w]) return h + '<div class="card vacio"><div class="big">—</div><p class="sub">Esta semana aún no tiene menú.</p><button class="btn"' + attrs({ a: "ir", tab: "semana", l: w }) + ">Planificarla</button></div>";
  var t = tandaSemana(w), dp = deIso(t.info.prep), st = S.tanda[w] || {};
  h += '<div class="card"><h3>Tanda: ' + DIAS[idxDia(dp)].toLowerCase() + " " + dp.getDate() + " " + MESES[dp.getMonth()] + " · " + esc(t.info.prepHora) + '</h3><p class="sub" style="margin:6px 0 0">' +
    (t.lotes.length ? "Cocina " + t.lotes.length + (t.lotes.length === 1 ? " plato" : " platos") + ". Lo de los 3 primeros días va a la nevera; el resto, al congelador en tápers etiquetados." : "Esta semana no hay platos de tanda: todo se hace al momento.") + "</p></div>";

  t.lotes.forEach(function (l) {
    var hecho = !!st[l.p.id];
    h += '<div class="card lote"><div class="entre"><h3>' + esc(l.p.n) + '</h3><button class="check' + (hecho ? " on" : "") + '"' + attrs({ a: "tanda-ok", l: w, id: l.p.id }) + ">" + I.check + "</button></div>";
    h += '<div class="raciones">' + l.raciones.map(function (r) {
      return '<span class="chip ' + (r.donde === "nevera" ? "oliva" : "mar") + '">' + (r.donde === "congelador" ? I.copo : "") + DIAS[r.d].slice(0, 3) + " " + (r.comida === "comida" ? "comida" : "cena") + " · " + r.donde + "</span>";
    }).join("") + "</div>";
    h += '<div class="tabla-ing">' + Object.keys(l.items).map(function (id) {
      return "<div><span>" + esc(alimento(id).n) + "</span><b>" + esc(cantidad(id, l.items[id])) + "</b></div>";
    }).join("") + "</div>";
    h += '<button class="btn sec peq"' + attrs({ a: "receta-id", id: l.p.id }) + ">" + I.libro + "Pasos</button></div>";
  });

  /* Al momento */
  var momento = {};
  S.semanas[w].dias.forEach(function (d, i) { [["comida", d.comida], ["cena", d.cena]].forEach(function (x) { var p = plato(x[1]); if (!p.batch && !d.fuera[x[0]]) (momento[p.id] = momento[p.id] || { p: p, dias: [] }).dias.push(DIAS[i].slice(0, 3)); }); });
  var mm = Object.keys(momento);
  if (mm.length) {
    h += '<div class="seccion-t"><h2>Al momento</h2><span class="peq mut">rápidos, sin tanda</span></div><div class="lista">';
    mm.forEach(function (id) {
      var x = momento[id];
      h += '<button class="item" style="width:100%;text-align:left"' + attrs({ a: "receta-id", id: id }) + '><div class="txt"><div class="nm">' + esc(x.p.n) + '</div><div class="dt">' + x.dias.join(", ") + '</div></div><div class="qty">' + x.p.min + " min</div></button>";
    });
    h += "</div>";
  }

  /* Tápers guardados */
  h += '<div class="seccion-t"><h2>Tápers guardados</h2></div>';
  if (!S.tapers.length) h += '<p class="nota" style="margin-top:0">Si un día comes fuera y el táper ya estaba hecho, aparece aquí para usarlo otro día.</p>';
  else {
    h += '<div class="lista">' + S.tapers.map(function (tp, n) {
      return '<div class="item"><div class="txt"><div class="nm">' + esc(plato(tp.rec).n) + '</div><div class="dt">guardado el ' + fechaCorta(tp.fecha) + '</div></div><button class="btn sec peq"' + attrs({ a: "taper-quitar", n: n }) + ">Ya no está</button></div>";
    }).join("") + "</div>";
  }
  h += '<p class="nota">Mitad de semana: repón patata, verdura o fruta si se ha acabado. Arroz al micro cuando toque; latas y botes son tu comodín.</p>';
  return h;
}

/* ---------- AJUSTES ---------- */
function campoNum(label, sub, path, val, unidad) {
  return '<div class="campo"><label>' + label + (sub ? "<small>" + sub + "</small>" : "") + '</label><div class="fila"><input class="inp" inputmode="numeric" type="number" value="' + (val == null ? "" : val) + '"' + attrs({ cfg: path }) + ">" + (unidad ? '<span class="peq mut">' + unidad + "</span>" : "") + "</div></div>";
}
function campoSw(label, sub, path, val) {
  return '<div class="campo"><label>' + label + (sub ? "<small>" + sub + "</small>" : "") + '</label><label class="sw"><input type="checkbox"' + (val ? " checked" : "") + attrs({ cfg: path, tipo: "bool" }) + "><span></span></label></div>";
}
function selDia(path, val) {
  return '<select class="sel"' + attrs({ cfg: path, tipo: "int" }) + ">" + DIAS.map(function (d, i) { return '<option value="' + i + '"' + (i === val ? " selected" : "") + ">" + d + "</option>"; }).join("") + "</select>";
}
function inHora(path, val) { return '<input class="inp time" type="time" value="' + esc(val) + '"' + attrs({ cfg: path, tipo: "str" }) + ">"; }

function vAjustes() {
  var c = S.cfg, hc = carbsObjetivo();
  var h = cabecera("Ajustes", "Todo se guarda en este móvil");

  h += '<details class="aj" open><summary>Objetivo</summary><div class="in">';
  h += campoNum("Calorías", "Vacío = hidratos pendientes", "kcal", c.kcal || "", "kcal");
  h += campoNum("Proteína", "Rango práctico 175-215 g", "prot", c.prot, "g");
  h += campoNum("Grasa", "Orientativo 70-90 g", "grasa", c.grasa, "g");
  h += '<div class="campo"><label>Hidratos<small>(kcal − 4×prot − 9×grasa) ÷ 4</small></label><b class="num">' + (hc == null ? "pendiente" : hc + " g") + "</b></div>";
  h += campoSw("Ajustar raciones de hidratos", "Arroz, pasta, patata… para cuadrar las kcal", "ajusteHC", c.ajusteHC);
  h += campoSw("Skyr de postre en la cena", "Si lo quitas, baja la proteína ~16 g", "postre", c.postre);
  h += '<p class="peq mut" style="margin:8px 0 0">Caseína: opcional, mezclada con el yogur o como toma aparte. No se suma a los macros.</p>';
  h += "</div></details>";

  /* Calendario de turnos */
  h += '<details class="aj"><summary>Calendario de turnos</summary><div class="in"><p class="peq mut" style="margin:0 0 6px">Si ya sabes los turnos, ponlos aquí: la semana se generará sola el ' + DIAS[c.planDia].toLowerCase() + " a las " + c.planHora + ".</p>";
  var L = lunesDe(diaActivo());
  for (var k = 0; k < 8; k++) {
    var w = sumaDias(L, 7 * k), cur = S.cal[w] || (S.semanas[w] ? turnoPrincipal(S.semanas[w]) : "");
    h += '<div class="campo"><label>' + fechaCorta(w) + " – " + fechaCorta(sumaDias(w, 6)) + (k === 0 ? "<small>esta semana</small>" : k === 1 ? "<small>la que viene</small>" : "") + '</label><div class="fila" style="gap:4px">' +
      ["m", "t", "n"].map(function (t) { return '<button class="chip ' + (cur === t ? "on" : "") + '"' + attrs({ a: "cal", l: w, t: t }) + ">" + TURNOS[t].corto + "</button>"; }).join("") + "</div></div>";
  }
  h += "</div></details>";

  /* Horarios */
  h += '<details class="aj"><summary>Horarios por turno</summary><div class="in">';
  ["m", "t", "n", "l"].forEach(function (t) {
    h += '<div class="subgrupo">' + TURNOS[t].n + (t !== "l" ? " · " + horaTurno(t) : "") + "</div>";
    [["desayuno", "Desayuno"], ["gym", "Gimnasio"], ["post", "Post-entreno"], ["comida", "Comida"], ["cena", "Merienda-cena"]].forEach(function (x) {
      h += '<div class="campo"><label>' + x[1] + (TURNOS[t].trabajo === x[0] ? "<small>táper al trabajo</small>" : "") + "</label>" + inHora("turnos." + t + "." + x[0], horario(t)[x[0]]) + "</div>";
    });
  });
  h += "</div></details>";

  /* Compra y tanda */
  h += '<details class="aj"><summary>Compra y tanda de cocina</summary><div class="in"><p class="peq mut" style="margin:0 0 4px">Según el turno que tengas la semana en la que compras.</p>';
  ["m", "t", "n"].forEach(function (t) {
    var cf = c.compra[t];
    h += '<div class="subgrupo">' + TURNOS[t].n + "</div>";
    h += '<div class="campo"><label>Compra</label><div class="fila">' + selDia("compra." + t + ".compraDia", cf.compraDia) + inHora("compra." + t + ".compraHora", cf.compraHora) + "</div></div>";
    h += '<div class="campo"><label>Tanda</label><div class="fila">' + selDia("compra." + t + ".prepDia", cf.prepDia) + inHora("compra." + t + ".prepHora", cf.prepHora) + "</div></div>";
  });
  h += '<div class="subgrupo">Planificar la semana siguiente</div><div class="campo"><label>A partir de</label><div class="fila">' + selDia("planDia", c.planDia) + inHora("planHora", c.planHora) + "</div></div>";
  h += "</div></details>";

  /* Días habituales */
  h += '<details class="aj"><summary>Días habituales</summary><div class="in">';
  h += '<div class="subgrupo">Días libres</div><div class="fila" style="margin:8px 0">' + DIAS_C.map(function (d, i) { return '<button class="chip ' + (c.libres.indexOf(i) >= 0 ? "on" : "") + '"' + attrs({ a: "lista-dia", k: "libres", i: i }) + ">" + d + "</button>"; }).join("") + "</div>";
  h += '<div class="subgrupo">Días de gym</div><div class="fila" style="margin:8px 0">' + DIAS_C.map(function (d, i) { return '<button class="chip ' + (c.gymDias.indexOf(i) >= 0 ? "oliva" : "") + '"' + attrs({ a: "lista-dia", k: "gymDias", i: i }) + ">" + d + "</button>"; }).join("") + "</div>";
  h += '<p class="peq mut">Es lo que sale por defecto al planificar. Cada semana lo puedes cambiar.</p></div></details>';

  /* Platos por semana */
  var tot = 0; for (var q in c.cuotas) tot += c.cuotas[q];
  h += '<details class="aj"><summary>Platos por semana <span class="num peq ' + (tot === 14 ? "mut" : "") + '" style="margin-left:auto;margin-right:12px;' + (tot !== 14 ? "color:var(--tomate)" : "") + '">' + tot + "/14</span></summary><div class=\"in\">";
  for (var cat in CATEGORIAS) {
    h += '<div class="campo"><label><span class="cat-dot" style="display:inline-block;margin-right:8px;background:' + COLORES_CAT[cat] + '"></span>' + CATEGORIAS[cat].n + '</label><div class="stepper"><button' + attrs({ a: "cuota", c: cat, d: -1 }) + ">−</button><b>" + c.cuotas[cat] + "</b><button" + attrs({ a: "cuota", c: cat, d: 1 }) + ">+</button></div></div>";
  }
  h += campoSw("Platos de tanda, por parejas", "Un plato de tanda sale 2 veces en la semana", "tandaDoble", c.tandaDoble);
  h += '<p class="peq mut">14 = comida y merienda-cena de 7 días. Si sobran o faltan, se ajusta solo. Los cambios se aplican al generar o rehacer una semana.</p></div></details>';

  /* Tiendas */
  h += '<details class="aj"><summary>Dónde compras cada cosa</summary><div class="in">';
  SECCION_ORDEN.forEach(function (s) {
    h += '<div class="campo"><label>' + SECCIONES[s].n + '</label><select class="sel"' + attrs({ cfg: "tiendas." + s, tipo: "str" }) + ">" + TIENDAS.map(function (t) { return "<option" + (c.tiendas[s] === t ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></div>";
  });
  h += "</div></details>";

  /* Alimentos */
  h += '<details class="aj"><summary>Alimentos y etiquetas</summary><div class="in"><p class="peq mut" style="margin:0 0 6px">Valores de referencia de tablas genéricas. Cuando compres, edita con la etiqueta real.</p>';
  Object.keys(ALIMENTOS).sort(function (a, b) { return ALIMENTOS[a].n.localeCompare(ALIMENTOS[b].n, "es"); }).forEach(function (id) {
    var a = alimento(id);
    h += '<button class="opcion"' + attrs({ a: "alimento", id: id }) + '><span class="n">' + esc(a.n) + "<small>" + num(a.m.k) + " kcal · P " + num(a.m.p, 1) + " · HC " + num(a.m.c, 1) + " · G " + num(a.m.f, 1) + (a.u === "ud" ? " por " + (a.ul ? a.ul[0] : "ud") : " por 100 g") + "</small></span>" +
      (a.src === "etiqueta" ? '<span class="chip oliva" style="height:24px">etiqueta</span>' : '<span class="chip" style="height:24px">ref.</span>') + "</button>";
  });
  h += "</div></details>";

  /* Platos vetados y favoritos */
  h += '<details class="aj"><summary>Platos favoritos y vetados</summary><div class="in">';
  if (!S.fav.length && !S.veto.length) h += '<p class="peq mut" style="margin:0">Desde cualquier receta puedes marcarla como favorita (sale más) o vetarla (no vuelve a salir).</p>';
  S.fav.forEach(function (id) { h += '<div class="campo"><label>' + esc(plato(id).n) + '<small>favorito</small></label><button class="btn sec peq"' + attrs({ a: "fav", id: id }) + ">Quitar</button></div>"; });
  S.veto.forEach(function (id) { h += '<div class="campo"><label>' + esc(plato(id).n) + '<small>vetado</small></label><button class="btn sec peq"' + attrs({ a: "veto", id: id }) + ">Recuperar</button></div>"; });
  h += "</div></details>";

  /* Datos */
  h += '<details class="aj"><summary>Copia de seguridad</summary><div class="in"><p class="peq mut" style="margin:0 0 10px">Tus datos viven solo en este móvil. Exporta de vez en cuando.</p><div class="fila"><button class="btn sec peq"' + attrs({ a: "exportar" }) + '>Exportar</button><button class="btn sec peq"' + attrs({ a: "importar" }) + '>Importar</button><button class="btn sec peq" style="color:var(--tomate)"' + attrs({ a: "borrar" }) + '>Borrar todo</button></div><input type="file" id="fimp" accept="application/json" hidden></div></details>';
  h += '<p class="nota">Proteína 190 g · grasa 75 g · hidratos = el resto. Revisa peso medio, cintura y rendimiento cada 2-3 semanas: si la cintura baja y mantienes cargas, no recortes más.</p>';
  return h;
}

/* ---------- Hojas ---------- */
function abrirHoja(html) {
  $("#hoja").innerHTML = '<div class="asa"></div>' + html;
  $("#hoja").scrollTop = 0;
  $("#velo").classList.add("on"); $("#hoja").classList.add("on");
}
function cerrarHoja() { $("#velo").classList.remove("on"); $("#hoja").classList.remove("on"); }

function hojaReceta(ref, items, ctx) {
  var esPlato = !!ref.cat;
  var h = '<div class="fila" style="margin-bottom:8px">' + (esPlato ? '<span class="chip"><span class="cat-dot" style="background:' + COLORES_CAT[ref.cat] + '"></span>' + CATEGORIAS[ref.cat].n + "</span>" : "") +
    (ref.min ? '<span class="chip">' + I.reloj + ref.min + " min</span>" : "") +
    (ref.batch ? '<span class="chip azafran">' + I.tanda + "Tanda · congela</span>" : esPlato ? '<span class="chip">Al momento</span>' : "") +
    (esPlato && ref.taper ? '<span class="chip mar">' + I.taper + "Táper ok</span>" : "") + "</div>";
  h += "<h2>" + esc(ref.n) + "</h2>";
  var its = items || ref.ing;
  var m = sumaMacros(its);
  h += '<div class="tabla-ing">' + its.map(function (it) {
    return "<div><span>" + esc(alimento(it[0]).n) + (it[3] === "postre" ? ' <span class="mut">(postre)</span>' : "") + "</span><b>" + esc(cantidad(it[0], it[1])) + "</b></div>";
  }).join("") + "</div>";
  h += '<div class="c-mac" style="margin-bottom:6px"><span><b>' + num(m.k) + "</b> kcal</span><span>P <b>" + num(m.p) + "</b></span><span>HC <b>" + num(m.c) + "</b></span><span>G <b>" + num(m.f) + "</b></span></div>";
  h += '<div class="sep"></div><ol class="pasos">' + ref.pasos.map(function (p) {
    if (typeof p === "string") return "<li>" + esc(p) + "</li>";
    return "<li>" + esc(p.t) + '<div class="coccion"><div class="af"><b>Air fryer</b>' + esc(p.af) + '</div><div class="ho"><b>Horno</b>' + esc(p.ho) + "</div></div></li>";
  }).join("") + "</ol>";
  if (ctx) h += '<button class="btn ancho"' + attrs({ a: "cambiar", l: ctx.l, i: ctx.i, k: ctx.k }) + ">" + I.cambiar + "Cambiar este plato</button>";
  if (esPlato) {
    var fav = S.fav.indexOf(ref.id) >= 0, veto = S.veto.indexOf(ref.id) >= 0;
    h += '<div class="fila mt"><button class="btn sec peq"' + attrs({ a: "fav", id: ref.id }) + ' style="' + (fav ? "color:var(--azafran)" : "") + '">' + I.star + (fav ? "Favorito" : "Hacer favorito") + '</button><button class="btn sec peq"' + attrs({ a: "veto", id: ref.id }) + ' style="' + (veto ? "color:var(--tomate)" : "") + '">' + I.ban + (veto ? "Vetado" : "No me lo pongas") + "</button></div>";
  }
  abrirHoja(h);
}

function hojaCambiar(l, i, k) {
  var dia = S.semanas[l].dias[i], h = "";
  if (k === "desayuno" || k === "post") {
    var lista = k === "desayuno" ? DESAYUNOS : POSTS, actual = k === "desayuno" ? dia.des : dia.post;
    h += "<h2>Cambiar " + (k === "desayuno" ? "desayuno" : dia.gym ? "post-entreno" : "merienda") + "</h2>";
    lista.forEach(function (x) {
      var m = sumaMacros(x.ing);
      h += '<button class="opcion"' + attrs({ a: "elegir", l: l, i: i, k: k, id: x.id }) + '><span class="n">' + esc(x.n) + "<small>≈ " + num(m.k) + " kcal · P " + num(m.p) + "</small></span>" + (x.id === actual ? '<span class="chip on">ahora</span>' : "") + "</button>";
    });
    abrirHoja(h); return;
  }
  var actual2 = plato(dia[k]), trabajo = comeEnTrabajo(dia.t, k);
  h += "<h2>Cambiar " + (k === "comida" ? "comida" : "merienda-cena") + "</h2><p class='sub'>" + DIAS[i] + (trabajo ? " · va en táper al trabajo" : "") + "</p>";
  if (S.tapers.length) {
    h += '<div class="subgrupo">Tápers guardados</div>';
    S.tapers.forEach(function (tp, n) { h += '<button class="opcion"' + attrs({ a: "usar-taper", l: l, i: i, k: k, n: n }) + '><span class="cat-dot" style="background:' + COLORES_CAT[plato(tp.rec).cat] + '"></span><span class="n">' + esc(plato(tp.rec).n) + "<small>guardado el " + fechaCorta(tp.fecha) + "</small></span></button>"; });
  }
  function op(p) {
    return '<button class="opcion"' + attrs({ a: "elegir", l: l, i: i, k: k, id: p.id }) + '><span class="cat-dot" style="background:' + COLORES_CAT[p.cat] + '"></span><span class="n">' + esc(p.n) + "<small>" + p.min + " min" + (p.batch ? " · tanda" : "") + (trabajo && !p.taper ? " · mejor recién hecho, no de táper" : "") + "</small></span>" + (p.id === actual2.id ? '<span class="chip on">ahora</span>' : "") + "</button>";
  }
  var veto = {}; S.veto.forEach(function (v) { veto[v] = 1; });
  var misma = PLATOS.filter(function (p) { return p.cat === actual2.cat && !veto[p.id]; });
  var otras = PLATOS.filter(function (p) { return p.cat !== actual2.cat && !veto[p.id]; });
  h += '<div class="subgrupo">Misma proteína</div>' + misma.map(op).join("");
  h += '<div class="subgrupo">Otras</div>' + otras.map(op).join("");
  abrirHoja(h);
}

function hojaAlimento(id) {
  var a = alimento(id), base = a.u === "ud" ? "por " + (a.ul ? a.ul[0] : "unidad") : "por 100 g";
  var h = "<h2>" + esc(a.n) + "</h2><p class='sub'>Valores " + base + ". " + esc(a.nota || "") + "</p>";
  [["k", "Calorías", "kcal"], ["p", "Proteína", "g"], ["c", "Hidratos", "g"], ["f", "Grasa", "g"]].forEach(function (x) {
    h += '<div class="campo"><label>' + x[1] + '</label><div class="fila"><input class="inp" id="al-' + x[0] + '" type="number" step="0.1" inputmode="decimal" value="' + a.m[x[0]] + '"><span class="peq mut">' + x[2] + "</span></div></div>";
  });
  h += '<div class="campo"><label>Envase<small>' + (a.pack ? esc(a.pack.n) : "Opcional: cuánto trae cada envase") + '</small></label><div class="fila"><input class="inp" id="al-pack" type="number" inputmode="decimal" value="' + (a.pack ? a.pack.q : "") + '"><span class="peq mut">' + (a.u === "ud" ? (a.ul ? a.ul[1] : "uds") : "g") + "</span></div></div>";
  h += '<div class="campo"><label>Datos de la etiqueta<small>Márcalo cuando los copies del envase</small></label><label class="sw"><input type="checkbox" id="al-src"' + (a.src === "etiqueta" ? " checked" : "") + "><span></span></label></div>";
  h += '<button class="btn ancho mt"' + attrs({ a: "alimento-ok", id: id }) + '>Guardar</button><button class="btn sec ancho mt"' + attrs({ a: "alimento-reset", id: id }) + ">Volver a los valores de referencia</button>";
  abrirHoja(h);
}

function hojaTengo(l, id) {
  var a = alimento(id), st = S.compra[l] || { tengo: {} };
  var unidad = a.u === "ud" ? (a.ul ? a.ul[1] : "uds") : "g";
  var h = "<h2>¿Cuánto tienes en casa?</h2><p class='sub'>" + esc(a.n) + "</p>";
  h += '<div class="campo"><label>En casa</label><div class="fila"><input class="inp" id="tengo-q" type="number" inputmode="decimal" value="' + (st.tengo[id] || "") + '"><span class="peq mut">' + unidad + "</span></div></div>";
  h += '<button class="btn ancho mt"' + attrs({ a: "tengo-ok", l: l, id: id }) + ">Guardar</button>";
  abrirHoja(h);
  setTimeout(function () { var x = $("#tengo-q"); if (x) x.focus(); }, 300);
}

/* ---------- Acciones ---------- */
function toast(t) { var x = $("#toast"); x.textContent = t; x.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { x.classList.remove("on"); }, 2200); }

function crearSemana(l, t, dias) {
  S.cal[l] = t;
  S.semanas[l] = generarSemana(l, dias || diasPorDefecto(t), 0);
  guardar();
}

function recolocarTrabajo(sem) {
  /* Tras cambiar turnos: intercambia comida/cena si el plato del táper no aguanta táper */
  sem.dias.forEach(function (d) {
    var k = TURNOS[d.t].trabajo; if (!k) return;
    var otro = k === "comida" ? "cena" : "comida";
    if (!plato(d[k]).taper && plato(d[otro]).taper) { var x = d[k]; d[k] = d[otro]; d[otro] = x; }
  });
}

var ACC = {
  tab: function (e) { UI.tab = e.tab; UI.plan = null; if (e.tab !== "compra" && e.tab !== "cocina" && e.tab !== "semana") UI.sem = null; scrollTo(0, 0); },
  ir: function (e) { UI.tab = e.tab; UI.sem = e.l === lunesDe(diaActivo()) ? "act" : "sig"; scrollTo(0, 0); },
  "ir-plan": function (e) { UI.tab = "semana"; UI.sem = e.l === lunesDe(diaActivo()) ? "act" : "sig"; UI.plan = null; scrollTo(0, 0); },
  sem: function (e) { UI.sem = e.s; UI.plan = null; },
  gen: function (e) { crearSemana(e.l, e.t); toast("Menú y compra listos"); },
  gym: function (e) { var d = S.semanas[e.l].dias[+e.i]; d.gym = !d.gym; guardar(); },
  hecho: function (e) { var d = S.semanas[e.l].dias[+e.i]; d.hecho[e.k] = !d.hecho[e.k]; guardar(); },
  fuera: function (e) {
    var d = S.semanas[e.l].dias[+e.i], p = plato(d[e.k]);
    d.fuera[e.k] = !d.fuera[e.k];
    if (p.batch && (S.tanda[e.l] || {})[p.id]) {
      if (d.fuera[e.k]) { S.tapers.push({ rec: p.id, fecha: iso(diaActivo()) }); toast("Táper guardado para otro día"); }
      else { for (var n = S.tapers.length - 1; n >= 0; n--) if (S.tapers[n].rec === p.id) { S.tapers.splice(n, 1); break; } }
    }
    guardar();
  },
  receta: function (e) {
    var cd = comidasDia(e.l, +e.i), x = null;
    cd.lista.forEach(function (y) { if (y.key === e.k) x = y; });
    hojaReceta(x.ref, x.items, { l: e.l, i: +e.i, k: e.k });
    return false;
  },
  "receta-id": function (e) { hojaReceta(plato(e.id), null, null); return false; },
  cambiar: function (e) { hojaCambiar(e.l, +e.i, e.k); return false; },
  elegir: function (e) {
    var d = S.semanas[e.l].dias[+e.i];
    if (e.k === "desayuno") d.des = e.id; else if (e.k === "post") d.post = e.id; else d[e.k] = e.id;
    guardar(); cerrarHoja(); toast("Cambiado");
  },
  "usar-taper": function (e) {
    var tp = S.tapers.splice(+e.n, 1)[0];
    S.semanas[e.l].dias[+e.i][e.k] = tp.rec; guardar(); cerrarHoja(); toast("Usas el táper guardado");
  },
  "taper-quitar": function (e) { S.tapers.splice(+e.n, 1); guardar(); },
  rehacer: function (e) {
    if (!confirm("¿Rehacer el menú de esta semana? Se pierden los cambios hechos a mano.")) return false;
    var sem = S.semanas[e.l];
    var nuevo = generarSemana(e.l, sem.dias.map(function (d) { return { t: d.t, gym: d.gym }; }), (sem.seed || 0) + 1);
    S.semanas[e.l] = nuevo; guardar(); toast("Menú nuevo");
  },
  "editar-plan": function (e) { UI.plan = null; var sem = S.semanas[e.l]; UI.plan = { l: e.l, t: S.cal[e.l] || turnoPrincipal(sem) || "m", dias: sem.dias.map(function (d) { return { t: d.t, gym: d.gym }; }), editando: true }; },
  "plan-turno": function (e) {
    var P = UI.plan; P.t = e.t;
    P.dias.forEach(function (d, i) { if (d.t !== "l") d.t = e.t; });
  },
  "plan-dia": function (e) { var d = UI.plan.dias[+e.i], ord = ["m", "t", "n", "l"]; d.t = ord[(ord.indexOf(d.t) + 1) % 4]; },
  "plan-gym": function (e) { var d = UI.plan.dias[+e.i]; d.gym = !d.gym; },
  "plan-cancel": function () { UI.plan = null; },
  "plan-ok": function () {
    var P = UI.plan;
    if (P.editando) {
      var sem = S.semanas[P.l];
      sem.dias.forEach(function (d, i) { d.t = P.dias[i].t; d.gym = P.dias[i].gym; });
      recolocarTrabajo(sem);
      S.cal[P.l] = P.t; guardar(); toast("Turnos guardados");
    } else { crearSemana(P.l, P.t, P.dias); toast("Menú y compra listos"); }
    UI.plan = null; scrollTo(0, 0);
  },
  "compra-ok": function (e) {
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} };
    st.ok[e.id] = !st.ok[e.id]; guardar();
  },
  "compra-reset": function (e) { if (S.compra[e.l]) S.compra[e.l].ok = {}; guardar(); },
  tengo: function (e) { hojaTengo(e.l, e.id); return false; },
  "tengo-ok": function (e) {
    var st = S.compra[e.l] = S.compra[e.l] || { ok: {}, tengo: {} };
    var v = parseFloat(($("#tengo-q").value || "").replace(",", "."));
    if (v > 0) st.tengo[e.id] = v; else delete st.tengo[e.id];
    guardar(); cerrarHoja();
  },
  compartir: function (e) {
    var t = textoCompra(e.l);
    if (navigator.share) navigator.share({ text: t }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast("Lista copiada"); });
    return false;
  },
  "tanda-ok": function (e) { var st = S.tanda[e.l] = S.tanda[e.l] || {}; st[e.id] = !st[e.id]; guardar(); },
  fav: function (e) { alternar(S.fav, e.id); quitar(S.veto, e.id); guardar(); refrescarHojaReceta(e.id); },
  veto: function (e) { alternar(S.veto, e.id); quitar(S.fav, e.id); guardar(); refrescarHojaReceta(e.id); },
  cal: function (e) { S.cal[e.l] = S.cal[e.l] === e.t ? undefined : e.t; if (!S.cal[e.l]) delete S.cal[e.l]; guardar(); autoPlanificar(); },
  "lista-dia": function (e) { var arr = S.cfg[e.k], i = +e.i; var p = arr.indexOf(i); if (p >= 0) arr.splice(p, 1); else arr.push(i); arr.sort(); guardar(); },
  cuota: function (e) { var c = S.cfg.cuotas; c[e.c] = Math.max(0, Math.min(7, c[e.c] + (+e.d))); guardar(); },
  alimento: function (e) { hojaAlimento(e.id); return false; },
  "alimento-ok": function (e) {
    var g = function (k) { return parseFloat(($("#al-" + k).value || "0").replace(",", ".")) || 0; };
    var o = { m: { k: g("k"), p: g("p"), c: g("c"), f: g("f") }, src: $("#al-src").checked ? "etiqueta" : "ref" };
    var pq = g("pack"); if (pq > 0) o.packQ = pq;
    S.cfg.alimentos[e.id] = o; guardar(); cerrarHoja(); toast("Guardado");
  },
  "alimento-reset": function (e) { delete S.cfg.alimentos[e.id]; guardar(); cerrarHoja(); },
  exportar: function () {
    var b = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sofrito-" + iso(new Date()) + ".json"; a.click();
    return false;
  },
  importar: function () { $("#fimp").click(); return false; },
  borrar: function () {
    if (!confirm("¿Borrar todos los datos de Sofrito en este móvil?")) return false;
    localStorage.removeItem(KEY); cargar(); UI.tab = "hoy";
  }
};
function alternar(arr, id) { var p = arr.indexOf(id); if (p >= 0) arr.splice(p, 1); else arr.push(id); }
function quitar(arr, id) { var p = arr.indexOf(id); if (p >= 0) arr.splice(p, 1); }
function refrescarHojaReceta(id) {
  if ($("#hoja").classList.contains("on")) { toast(S.veto.indexOf(id) >= 0 ? "No volverá a salir al generar" : S.fav.indexOf(id) >= 0 ? "Saldrá más a menudo" : "Hecho"); cerrarHoja(); }
}

function setCfg(path, val) {
  var p = path.split("."), o = S.cfg;
  for (var i = 0; i < p.length - 1; i++) o = o[p[i]] = o[p[i]] || {};
  o[p[p.length - 1]] = val;
}

/* Si la semana siguiente ya tiene turno en el calendario y ha llegado el momento, se genera sola */
function autoPlanificar() {
  var pend = proximaPendiente(ahora());
  if (pend && S.cal[pend]) { crearSemana(pend, S.cal[pend]); toast("Semana del " + fechaCorta(pend) + " planificada"); }
}

/* ---------- Arranque ---------- */
function iniciar() {
  cargar();
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-a],[data-tab]");
    if (!el) return;
    if (el.dataset.tab && !el.dataset.a) { ACC.tab({ tab: el.dataset.tab }); render(); return; }
    var f = ACC[el.dataset.a]; if (!f) return;
    ev.stopPropagation();
    var r = f(el.dataset);
    if (r !== false) render();
  });
  document.addEventListener("change", function (ev) {
    var el = ev.target;
    if (el.id === "fimp") {
      var file = el.files[0]; if (!file) return;
      file.text().then(function (t) {
        try { var d = JSON.parse(t); if (!d.cfg || !d.semanas) throw 0; localStorage.setItem(KEY, JSON.stringify(d)); cargar(); render(); toast("Datos importados"); }
        catch (x) { toast("Ese archivo no es una copia de Sofrito"); }
      });
      return;
    }
    if (!el.dataset.cfg) return;
    var v;
    if (el.dataset.tipo === "bool") v = el.checked;
    else if (el.dataset.tipo === "str") v = el.value;
    else if (el.dataset.tipo === "int") v = parseInt(el.value, 10);
    else v = el.value === "" ? null : Math.max(0, parseFloat(el.value));
    setCfg(el.dataset.cfg, v); guardar();
    if (UI.tab === "ajustes") render();
  });
  $("#velo").addEventListener("click", cerrarHoja);
  autoPlanificar();
  render();
  document.addEventListener("visibilitychange", function () { if (!document.hidden) { autoPlanificar(); render(); } });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(function () {});
}
document.addEventListener("DOMContentLoaded", iniciar);
