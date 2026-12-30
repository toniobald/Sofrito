/* Sofrito · motor: estado, fechas, rotación semanal, ajuste de raciones, compra y tanda. */

var KEY = "sofrito-cocina-v1";

/* ---------- Estado ---------- */
function estadoInicial() {
  return {
    v: 1,
    cfg: {
      kcal: 2700, prot: 190, grasa: 75,
      ajusteHC: true, postre: true, tandaDoble: true, maxMin: 30, caprichos: true, sonido: true, vibra: true,
      cuotas: clone(CUOTAS_DEF), cuotasV: 2,
      tiendas: clone(TIENDA_POR_SECCION),
      turnos: { m: clone(TURNOS.m.h), t: clone(TURNOS.t.h), n: clone(TURNOS.n.h), l: clone(TURNOS.l.h) },
      sinGym: { m: hSinGym("m"), t: hSinGym("t"), n: hSinGym("n"), l: hSinGym("l") },
      compra: clone(COMPRA_DEF),
      planDia: 4, planHora: "18:00", sencillo: true, pan: "pan", rebanada: 30, peso: null, talla: null, edad: null, sexo: "h", actividad: 1.55, meta: null,
      libres: [5, 6], gymDias: [0, 1, 3, 4],
      alimentos: {},
      avisos: { comidas: true, manana: true, compra: true, planificar: true }
    },
    semanas: {}, cal: {}, compra: {}, tanda: {}, tapers: [], fav: [], veto: [], push: { subs: {} }
  };
}
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function hSinGym(t) { var x = SIN_GYM[t]; return { desayuno: x.desayuno, comida: x.comida, cena: x.cena }; }

var S;
function cargar() {
  var base = estadoInicial();
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var d = JSON.parse(raw);
      for (var k in d) base[k] = d[k];
      var cfg0 = estadoInicial().cfg;
      for (var c in cfg0) if (base.cfg[c] === undefined) base.cfg[c] = cfg0[c];
      for (var q in CUOTAS_DEF) if (base.cfg.cuotas[q] === undefined) base.cfg.cuotas[q] = 0;
      /* v2 de cuotas: menos cerdo, un huevo. Solo si nunca las has tocado. */
      if (!base.cfg.cuotasV) {
        var viejas = { ternera: 2, cerdo: 2, pollo: 3, pavo: 1, salmon: 2, blanco: 1, lata: 1, gambas: 1, legumbre: 1, huevo: 0, tofu: 0 }, igual = true;
        for (var v in viejas) if ((base.cfg.cuotas[v] || 0) !== viejas[v]) igual = false;
        if (igual) base.cfg.cuotas = clone(CUOTAS_DEF);
        base.cfg.cuotasV = 2;
      }
      /* Tarde con gym: desayuno a las 9 y gym a las 10 (antes 8 y 9). Solo si nunca lo has tocado */
      var tt = base.cfg.turnos && base.cfg.turnos.t;
      if (!base.cfg.horV && tt && tt.desayuno === "08:00" && tt.gym === "09:00" && tt.post === "10:45" && tt.comida === "13:30") {
        base.cfg.turnos.t = clone(TURNOS.t.h);
      }
      base.cfg.horV = 2;
    }
  } catch (e) {}
  S = base;
  return S;
}
function guardar() {
  S.actualizado = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (typeof NUBE !== "undefined") NUBE.marcar();
}

/* ---------- Fechas (siempre locales) ---------- */
function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function pad(n) { return (n < 10 ? "0" : "") + n; }
function deIso(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function sumaDias(s, n) { var d = deIso(s); d.setDate(d.getDate() + n); return iso(d); }
function lunesDe(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); return iso(x); }
function idxDia(d) { return (d.getDay() + 6) % 7; }
function minutos(h) { var p = (h || "00:00").split(":"); return (+p[0]) * 60 + (+p[1]); }
var MESES_L = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
function fechaCorta(s) { var d = deIso(s); return d.getDate() + " " + MESES[d.getMonth()]; }

/* ---------- Alimentos (con lo que haya editado el usuario) ---------- */
function alimento(id) {
  /* Los «propios» son alimentos que no trae la app (los añade la Brasa con IA o tú): mismo formato */
  var a = ALIMENTOS[id] || (S.cfg.propios || {})[id] || { n: id, sec: "propio", u: "g", m: { k: 0, p: 0, c: 0, f: 0 } }, o = S.cfg.alimentos[id];
  if (!o) return a;
  var r = {}; for (var k in a) r[k] = a[k];
  if (o.m) r.m = o.m;
  if (o.packQ) r.pack = { q: o.packQ, n: (a.pack && a.pack.q === o.packQ) ? a.pack.n : "envase de " + o.packQ + (a.u === "ud" ? " " + (a.ul ? a.ul[1] : "uds") : " g"), pk: (a.pack && a.pack.pk) || ["envase", "envases"] };
  if (o.src) r.src = o.src;
  return r;
}
function kcalUnidad(id) { var a = alimento(id); return a.u === "ud" ? a.m.k : a.m.k / 100; }
function macros(id, q) {
  var a = alimento(id), f = a.u === "ud" ? q : q / 100;
  return { k: a.m.k * f, p: a.m.p * f, c: a.m.c * f, f: a.m.f * f };
}
function sumaMacros(items) {
  var t = { k: 0, p: 0, c: 0, f: 0 };
  items.forEach(function (it) { var m = macros(it[0], it[1]); t.k += m.k; t.p += m.p; t.c += m.c; t.f += m.f; });
  return t;
}
function carbsObjetivo() {
  var c = S.cfg;
  if (!c.kcal) return null;
  return Math.max(0, Math.round((c.kcal - 4 * c.prot - 9 * c.grasa) / 4));
}

/* ---------- Azar con semilla ---------- */
function rng(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function barajar(arr, r) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
function elegirPeso(lista, pesoFn, r) {
  var tot = 0; lista.forEach(function (x) { tot += pesoFn(x); });
  var u = r() * tot;
  for (var i = 0; i < lista.length; i++) { u -= pesoFn(lista[i]); if (u <= 0) return lista[i]; }
  return lista[lista.length - 1];
}

function plato(id) { for (var i = 0; i < PLATOS.length; i++) if (PLATOS[i].id === id) return PLATOS[i]; return PLATOS[0]; }
function desayuno(id) { for (var i = 0; i < DESAYUNOS.length; i++) if (DESAYUNOS[i].id === id) return DESAYUNOS[i]; return DESAYUNOS[0]; }
function post(id) { for (var i = 0; i < POSTS.length; i++) if (POSTS[i].id === id) return POSTS[i]; return POSTS[0]; }

/* ---------- Turnos y horario ---------- */
function horario(t) { return S.cfg.turnos[t] || TURNOS[t].h; }
/* Tipo de horario de un día: el libre que sigue a una noche usa el horario «pn» */
function tipoHorario(lunes, i) {
  var sem = S.semanas[lunes], dia = sem.dias[i];
  if (dia.t !== "l") return dia.t;
  var ant = i > 0 ? sem.dias[i - 1] : (S.semanas[sumaDias(lunes, -7)] || { dias: [] }).dias[6];
  return ant && ant.t === "n" ? "pn" : "l";
}
function comeEnTrabajo(t, comida, gym) {
  if (gym === false && SIN_GYM[t] && SIN_GYM[t].trabajo) return SIN_GYM[t].trabajo === comida;
  return !!TURNOS[t] && TURNOS[t].trabajo === comida;
}
/* Minutos del día con la madrugada al final (las 03:00 cuentan como 27:00) */
function minD(h) { var m = minutos(h); return m < 360 ? m + 1440 : m; }
function hhmm(m) { m = ((Math.round(m / 5) * 5) % 1440 + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); }
/* Horario real de un día:
   - sin gym: tres comidas con el horario «sin gym» del turno, sin post-entreno;
   - con gym: el del turno; si ese día has movido la hora del gym, las comidas se recolocan alrededor
     (desayuno antes, post-entreno al volver) y si la comida cae justo después del gym, la comida hace de post-entreno;
   - encima, las horas que hayas cambiado a mano ese día. */
function planDia(lunes, i) {
  var sem = S.semanas[lunes], dia = sem.dias[i], ht = tipoHorario(lunes, i), base = horario(ht), h = {}, keys, junta = false;
  if (!dia.gym) {
    var sg = (S.cfg.sinGym || {})[ht] || SIN_GYM[ht] || SIN_GYM.l;
    h = { desayuno: sg.desayuno, comida: sg.comida, cena: sg.cena, gym: base.gym };
    keys = ["desayuno", "comida", "cena"];
  } else {
    for (var k in base) h[k] = base[k];
    keys = ["desayuno", "post", "comida", "cena"];
    if (dia.gymH && dia.gymH !== base.gym) {
      var G = minD(dia.gymH), d = minD(base.desayuno), c = minD(base.comida), vuelta = G + 105;
      h.gym = dia.gymH;
      /* Gym más tarde: el desayuno se acerca al gym (si la comida no va antes); más temprano: el desayuno se adelanta */
      if (G < minD(base.gym)) h.desayuno = hhmm(Math.min(d, G - 60));
      else if (c > G - 90) h.desayuno = hhmm(Math.max(d, G - 150));
      h.post = hhmm(vuelta);
      /* La comida cae entre el gym y hasta ~2 h después de volver: la comida es el post-entreno */
      var cn = minD(base.cena);
      if (c > G - 90 && c < vuelta + 120) { junta = "comida"; h.comida = h.post; }
      /* Gym por la tarde-noche: si la merienda-cena cae al volver (y no es la del táper), ella es el post-entreno */
      else if (cn > G - 90 && cn < vuelta + 120 && !comeEnTrabajo(dia.t, "cena", true)) { junta = "cena"; h.cena = h.post; }
    }
  }
  if (junta) keys = ["desayuno", "comida", "cena"];
  if (dia.horas) for (var kh in dia.horas) if (keys.indexOf(kh) >= 0 || kh === "gym") h[kh] = dia.horas[kh];
  /* La merienda-cena, al menos 2 h 30 después de la comida anterior */
  if (dia.gym && junta !== "cena") {
    var prev = 0; keys.forEach(function (x) { if (x !== "cena") prev = Math.max(prev, minD(h[x])); });
    if (minD(h.cena) < prev + 150 && !(dia.horas && dia.horas.cena) && !comeEnTrabajo(dia.t, "cena", true)) h.cena = hhmm(prev + 150);
  }
  keys.sort(function (a, b) { return minD(h[a]) - minD(h[b]); });
  return { h: h, keys: keys, ht: ht, junta: junta };
}
function clavesDia(lunes, i) { return S.semanas[lunes] ? planDia(lunes, i).keys : ["desayuno", "post", "comida", "cena"]; }
function ordenComidas(t, gym, h) {
  h = h || horario(t);
  var lista = ["desayuno", "post", "comida", "cena"];
  /* Las horas de madrugada (antes de las 6) van al final del día */
  function k(x) { var m = minutos(h[x]); return m < 360 ? m + 1440 : m; }
  return lista.sort(function (a, b) { return k(a) - k(b); });
}

/* ---------- Generar semana ---------- */
function platosSemanaAnterior(lunes) {
  var prev = S.semanas[sumaDias(lunes, -7)], usados = {};
  if (prev) prev.dias.forEach(function (d) { usados[d.comida] = 1; usados[d.cena] = 1; });
  return usados;
}

/* Por defecto el menú solo usa las recetas sencillas (nivel 1). Las elaboradas, si se activan en Ajustes */
function enMenu(p) { return p.nivel === 1 || !!(S.cfg && S.cfg.elaboradas); }
function generarSemana(lunes, dias, extraSeed) {
  var seed = hash(lunes + ":" + (extraSeed || 0));
  var r = rng(seed);
  var cfg = S.cfg, usados = platosSemanaAnterior(lunes);
  var veto = {}; S.veto.forEach(function (v) { veto[v] = 1; });
  var fav = {}; S.fav.forEach(function (v) { fav[v] = 1; });

  /* 1. Categorías de la semana según cuotas (14 platos) */
  var cats = [];
  for (var c in cfg.cuotas) for (var i = 0; i < cfg.cuotas[c]; i++) cats.push(c);
  barajar(cats, r);
  if (cats.length > 14) cats = cats.slice(0, 14);
  var relleno = ["pollo", "pavo", "ternera", "cerdo", "salmon", "blanco"];
  var ri = 0;
  while (cats.length < 14) { cats.push(relleno[ri % relleno.length]); ri++; }

  var cuenta = {}; cats.forEach(function (x) { cuenta[x] = (cuenta[x] || 0) + 1; });

  /* 2. Platos por categoría: las tandas cuentan doble */
  function peso(p) { return (fav[p.id] ? 3 : 1) * (usados[p.id] ? 0.25 : 1); }
  var raciones = [];
  for (var cat in cuenta) {
    var n = cuenta[cat];
    var tope = cfg.maxMin || 30;
    var cand = PLATOS.filter(function (p) { return p.cat === cat && !veto[p.id] && !p.burrito && enMenu(p) && p.min <= tope && (cfg.caprichos !== false || !p.fake); });
    if (!cand.length) cand = PLATOS.filter(function (p) { return p.cat === cat && !veto[p.id] && !p.burrito && enMenu(p); });
    if (!cand.length) cand = PLATOS.filter(function (p) { return p.cat === cat && !veto[p.id] && !p.burrito; });
    if (!cand.length) cand = PLATOS.filter(function (p) { return p.cat === "pollo" && !veto[p.id] && !p.burrito; });
    if (!cand.length) cand = PLATOS.slice();
    var puestos = {};
    while (n > 0) {
      var libres = cand.filter(function (p) { return !puestos[p.id]; });
      if (!libres.length) { puestos = {}; libres = cand.slice(); }
      var lotes = libres.filter(function (p) { return p.batch; });
      var p;
      if (cfg.tandaDoble && n >= 2 && lotes.length && r() < 0.6) {
        p = elegirPeso(lotes, peso, r);
        raciones.push({ id: p.id, lote: true }, { id: p.id, lote: true });
        n -= 2;
      } else {
        p = elegirPeso(libres, peso, r);
        raciones.push({ id: p.id, lote: false });
        n -= 1;
      }
      puestos[p.id] = 1;
    }
  }

  /* 3. Repartir en huecos (7 días × comida/cena) minimizando penalizaciones */
  var huecos = [];
  for (var d = 0; d < 7; d++) { huecos.push({ d: d, c: "comida" }); huecos.push({ d: d, c: "cena" }); }
  function coste(orden) {
    var s = 0;
    for (var h = 0; h < 14; h++) {
      var p = plato(orden[h].id), hu = huecos[h], t = dias[hu.d].t;
      if (comeEnTrabajo(t, hu.c) && !p.taper) s += 100;
      if (hu.c === "comida") {
        var q = plato(orden[h + 1].id);
        if (q.id === p.id) s += 50;
        if (q.cat === p.cat) s += 8;
        if (CATEGORIAS[q.cat].roja && CATEGORIAS[p.cat].roja) s += 6;
      }
      if (h + 1 < 14 && hu.c === "cena") {
        var sig = plato(orden[h + 1].id);
        if (sig.cat === p.cat) s += 2;
      }
    }
    /* Las dos raciones de una tanda, separadas al menos 2 días */
    var pos = {};
    orden.forEach(function (x, h) { if (x.lote) (pos[x.id] = pos[x.id] || []).push(huecos[h].d); });
    for (var id in pos) { var a = pos[id]; if (a.length > 1 && Math.abs(a[0] - a[1]) < 2) s += 6; }
    return s;
  }
  var mejor = barajar(raciones.slice(), r), mc = coste(mejor);
  for (var it = 0; it < 3000 && mc > 0; it++) {
    var o = mejor.slice(), x = Math.floor(r() * 14), y = Math.floor(r() * 14);
    var tmp = o[x]; o[x] = o[y]; o[y] = tmp;
    var cc = coste(o);
    if (cc <= mc) { mejor = o; mc = cc; }
  }

  /* 4. Desayunos y post-entrenos */
  var desIdx = [];
  DESAYUNOS.forEach(function (x) { if (enMenu(x)) for (var i = 0; i < x.peso; i++) desIdx.push(x.id); });
  barajar(desIdx, r);
  var postIdx = [];
  POSTS.forEach(function (x) { if (enMenu(x)) for (var i = 0; i < x.peso; i++) postIdx.push(x.id); });
  barajar(postIdx, r);

  var semana = { id: lunes, seed: extraSeed || 0, creada: Date.now(), dias: [] };
  for (var dd = 0; dd < 7; dd++) {
    semana.dias.push({
      t: dias[dd].t, gym: dias[dd].gym,
      comida: mejor[dd * 2].id, cena: mejor[dd * 2 + 1].id,
      des: desIdx[dd % desIdx.length], post: postIdx[dd % postIdx.length],
      hecho: {}, fuera: {}
    });
  }
  if (cfg.burritos) ponerBurritos(semana, true);
  return semana;
}

/* Burritos de la semana: uno al día en la comida que elijas, de la tanda; el relleno rota cada semana */
function burritoDeSemana(lunes) {
  var n = Math.round(deIso(lunes).getTime() / 6048e5);
  return BURRITOS[((n % BURRITOS.length) + BURRITOS.length) % BURRITOS.length];
}
function ponerBurritos(sem, on) {
  var k = S.cfg.burritoK === "cena" ? "cena" : "comida", id = burritoDeSemana(sem.id);
  sem.dias.forEach(function (d, i) {
    /* Primero se quita lo que hubiera (con lo que había antes), salvo lo ya comido */
    var b = d.burrito;
    if (b && !(d.hecho && d.hecho[b.k])) {
      if (d[b.k] === b.id) d[b.k] = b.antes;
      if (d.receta) { if (b.rec) d.receta[b.k] = true; else delete d.receta[b.k]; }
      delete d.burrito;
    }
    if (!on || i < desdeDia(sem) || (d.hecho && d.hecho[k]) || (d.fuera && d.fuera[k])) return;
    d.burrito = { k: k, id: id, antes: d[k], rec: !!(d.receta && d.receta[k]) };
    d[k] = id; d.receta = d.receta || {}; d.receta[k] = true;
  });
}

function diasPorDefecto(turnoSemana) {
  var cfg = S.cfg, r = [];
  for (var d = 0; d < 7; d++) {
    var libre = cfg.libres.indexOf(d) >= 0;
    r.push({ t: libre ? "l" : turnoSemana, gym: cfg.gymDias.indexOf(d) >= 0 });
  }
  return r;
}

/* ---------- Comidas de un día, con raciones ajustadas ---------- */
function comidasDia(lunes, i) {
  var sem = S.semanas[lunes]; if (!sem) return null;
  var dia = sem.dias[i], P = planDia(lunes, i), ht = P.ht, h = P.h;
  var des = desayuno(dia.des), po = post(dia.post), pc = plato(dia.comida), pn = plato(dia.cena);
  var m = {
    desayuno: { key: "desayuno", ref: des, tipo: "des", items: des.ing.map(clone) },
    post: { key: "post", ref: po, tipo: "post", items: po.ing.map(clone) },
    comida: { key: "comida", ref: pc, tipo: "plato", items: pc.ing.map(clone) },
    cena: { key: "cena", ref: pn, tipo: "plato", items: pn.ing.map(clone) }
  };
  /* «Me hago otra cosa»: lo que has elegido tú, con sus gramos ya calculados (no se reajusta: el resto del día compensa) */
  var otra = dia.otra || {};
  for (var ko in otra) if (m[ko] && otra[ko] && otra[ko].items) {
    m[ko].ref = { id: "otra", n: otra[ko].n, otra: true, ing: otra[ko].items, pasos: ["Lo has elegido tú: cocínalo a tu manera. Las cantidades están calculadas para que esta comida siga dando lo que tocaba."] };
    m[ko].items = otra[ko].items.map(function (it) { return [it[0], it[1], "x"]; });
  }
  /* Lo que compraste de verdad: «cogí pavo en vez de pollo» cambia el ingrediente con los gramos equivalentes;
     «no lo cogí» lo quita si es secundario y marca el plato si era lo principal */
  var cambio = (S.compra[lunes] || {}).cambio;
  if (cambio) for (var kc in m) if (!otra[kc]) {
    var subs = aplicarCambios(m[kc], cambio);
    /* El nombre del plato dice con qué lo haces ahora */
    if (subs.length) { var r0 = m[kc].ref; m[kc].ref = Object.create(r0); m[kc].ref.n = r0.n + " · con " + subs.map(function (x) { return alimento(x).n.replace(/\s*\(.*?\)/g, "").toLowerCase(); }).join(" y "); }
  }
  if (!otra.comida) m.comida.items.push(["fruta", 1, "x", "postre"]);
  /* Si lo que te hiciste daba menos proteína que el plan (p. ej. pre-entreno ligero), la diferencia va a la comida siguiente */
  for (var km in otra) { var mv = otra[km] && otra[km].mover; if (mv && m[mv.a] && !dia.hecho[mv.a]) sumarProteina(m[mv.a], mv.p); }
  if (S.cfg.postre && !otra.cena) m.cena.items.push(["skyr", 150, "x", "postre"]);
  /* Postre que has decidido tú (la tarta de queso…): se suma a esa comida y el resto del día se ajusta */
  var tusPost = dia.postres || {};
  for (var kpo in tusPost) if (m[kpo] && !dia.hecho[kpo] && !dia.fuera[kpo] && tusPost[kpo]) m[kpo].items.push([tusPost[kpo].id, tusPost[kpo].q, "x", "postre"]);
  /* Tres comidas: fuera el post-entreno, y su proteína se reparte en las demás */
  if (P.keys.indexOf("post") < 0) {
    var pPost = sumaMacros(m.post.items).p;
    delete m.post;
    /* Solo lo que falte para llegar a tu objetivo de proteína, no el post entero: si no, los platos crecen sin necesidad */
    var pResto = 0; for (var kr in m) pResto += sumaMacros(m[kr].items).p;
    var aPoner = Math.min(pPost, (S.cfg.prot || 0) - pResto);
    if (aPoner > 5) reponerProteina(m, aPoner, P.junta);
  }

  /* Si los platos dan bastante más proteína que tu objetivo, se recorta la carne o el pescado de comida y cena
     (hasta un 25 %): comer más proteína de la que pides solo hace los platos más grandes */
  if (S.cfg.prot) {
    var pDia = 0; for (var kp in m) pDia += sumaMacros(m[kp].items).p;
    var sobraP = pDia - S.cfg.prot;
    ["comida", "cena"].forEach(function (k) {
      if (sobraP <= 8 || !m[k] || otra[k] || dia.hecho[k]) return;
      m[k].items.forEach(function (it) {
        if (sobraP <= 8 || it[2] !== "p" || alimento(it[0]).u !== "g") return;
        var pp = macros(it[0], 1).p; if (!pp) return;
        var nq = Math.max(Math.round(it[1] * 0.75 / 10) * 10, Math.round((it[1] - (sobraP / 2) / pp) / 10) * 10);
        if (nq < it[1]) { sobraP -= (it[1] - nq) * pp; it[1] = nq; }
      });
    });
  }
  JUNTA = P.junta; ajustarHidratos(m, dia); JUNTA = false;

  /* Comidas que no has cocinado tú, ya estimadas: la diferencia con lo previsto
     se compensa con el hidrato de las comidas que aún no has hecho */
  var ext = dia.ext || {}, delta = 0, real = dia.real || {};
  for (var kk in m) {
    /* Lo ya marcado se queda con las cantidades que tenía al marcarlo */
    if (dia.hecho[kk] && real[kk]) { delta += sumaMacros(real[kk]).k - sumaMacros(m[kk].items).k; m[kk].items = real[kk].map(clone); }
    else if (dia.fuera[kk] && ext[kk] && ext[kk].mac) delta += ext[kk].mac.k - sumaMacros(m[kk].items).k;
  }
  if (delta && S.cfg.ajusteHC && S.cfg.kcal) compensar(m, dia, delta);
  /* Si lo que apuntaste no es el plato previsto (otra proteína u otro hidrato), el nombre sale de lo que comiste */
  for (var kr in m) if (dia.hecho[kr] && real[kr] && m[kr].ref) {
    var base = function (its) { return its.filter(function (it) { return !it[3] && (it[2] === "p" || it[2] === "c"); }).map(function (it) { return alimento(it[0]).sec === "pan" ? "pan" : it[0]; }).sort().join(","); };
    if (base(real[kr]) === base(m[kr].ref.ing || [])) continue;
    var r0 = m[kr].ref; m[kr].ref = Object.create(r0);
    m[kr].ref.n = nombreDeLoComido(real[kr]); m[kr].ref.pasos = ["Apuntado tal y como lo comiste."]; m[kr].ref.real = true;
    delete m[kr].ref.truco; delete m[kr].ref.prev;
    /* Ya no es un plato de la tanda ni de táper: no cuenta para cocinar ni para la compra */
    m[kr].ref.batch = false; m[kr].ref.taper = false;
  }
  /* Menú sencillo: comida y cena = proteína + hidrato + verdura de lo que tienes, con los gramos que tocaban */
  if (S.cfg.sencillo) ["comida", "cena"].forEach(function (k) {
    if (m[k] && !otra[k] && !dia.hecho[k] && !dia.fuera[k] && !(dia.receta && dia.receta[k])) platoSencillo(m[k], lunes, i, k, dia, h);
  });

  /* La toma de madrugada (el tupper de las 03:00) es lo más simple que hay: una tarrina de skyr y fruta, nada
     que cocinar. Solo sacia; lo gordo va al post-entreno y a la comida de casa, que recogen lo que aquí no se come */
  if (S.cfg.sencillo) for (var kn in m) {
    if (!m[kn] || otra[kn] || dia.hecho[kn] || dia.fuera[kn] || (dia.receta && dia.receta[kn]) || !h[kn] || minD(h[kn]) < 1440) continue;
    if (!P.keys.some(function (o) { return o !== kn && m[o] && !dia.fuera[o] && minD(h[o] || "00:00") < minD(h[kn]); })) continue;
    /* El postre que llevara (el skyr) se queda en la comida de casa, junto al resto de lo gordo */
    var dest = ["comida", "post", "desayuno"].filter(function (o) { return o !== kn && m[o] && !dia.hecho[o] && !dia.fuera[o] && !otra[o]; })[0];
    if (dest) m[kn].items.forEach(function (it) {
      if (it[3] !== "postre") return;
      var ya = m[dest].items.filter(function (x) { return x[0] === it[0] && x[3] === "postre"; })[0];
      if (ya) ya[1] = Math.min(TOPE_SENCILLO[it[0]] || Infinity, ya[1] + it[1]); else m[dest].items.push(it);
    });
    var tn = tentempieNoche(lunes, i);
    m[kn].items = tn.its;
    m[kn].ref = { id: "tentempie", n: tn.n, ing: m[kn].items, taper: true, min: 0, tentempie: true,
      pasos: /huevos cocidos/.test(tn.n) ? ["Huevos cocidos: al agua ya hirviendo, 10 min; a agua fría y pélalos. Puedes dejarlos hechos el día antes en la nevera.", "Al táper con lo demás, tal cual."] : ["Nada que cocinar: al táper tal cual."] };
  }

  /* Tu pan: las recetas cuentan en rebanadas de 30 g de pan integral; se pasan a las tuyas (mismo número de rebanadas) */
  for (var kp in m) if (!dia.hecho[kp] && !otra[kp]) panDeCasa(m[kp].items);

  /* La fruta que compraste: plátano antes y después del gym (hidrato rápido); el resto se va turnando */
  frutaDeCasa(m, lunes, i, dia, h, otra, P);

  /* El día cierra en tus objetivos: kcal, proteína y grasa (lo que aún no has comido se ajusta) */
  CIERRE.huevosDia = huevosDelDia(sumaDias(lunes, i)); CIERRE.clarasDia = clarasDelDia(sumaDias(lunes, i));
  CIERRE.T = null; cerrarDia(m, dia, ext, otra, P.keys, h, lunes); var objDia = CIERRE.T && (CIERRE.T.al || CIERRE.T.sobraF || CIERRE.T.ajusteF) ? CIERRE.T : null;
  /* Lo que se moja sigue a lo que se moja: si el cierre sube la avena, la leche sube con ella (receta con «liq»).
     La avena baja lo justo para que el plato tenga las mismas kcal que dio el cierre */
  for (var kl in m) {
    var rl = m[kl].ref; if (!rl || !rl.liq || dia.hecho[kl]) continue;
    var av = null, le = null;
    m[kl].items.forEach(function (it) { if (it[0] === rl.liq.con && !av) av = it; if (it[0] === rl.liq.id && !le) le = it; });
    if (!av || !le) continue;
    var kTot = macros(av[0], av[1]).k + macros(le[0], le[1]).k, kAv = macros(av[0], 1).k, kLe = macros(le[0], 1).k;
    av[1] = Math.max(minHidrato(av[0]), Math.round(kTot / (kAv + rl.liq.r * kLe) / 5) * 5);
    le[1] = Math.round(av[1] * rl.liq.r / 10) * 10;
  }
  /* El pan, en rebanadas enteras de tu pan (Ajustes): 150 g no se cortan, 3 rebanadas sí */
  for (var kpn in m) if (!dia.hecho[kpn] && !(dia.fuera && dia.fuera[kpn]) && !otra[kpn]) m[kpn].items.forEach(function (it) {
    var ap = alimento(it[0]); if (ap.sec !== "pan" || ap.u !== "g" || /tortitas|biscotes|pan_burger|pita|tortilla/.test(it[0])) return;
    var rb = it[0] === (S.cfg.pan || "pan") ? +S.cfg.rebanada || 30 : 30;
    it[1] = Math.max(rb, Math.round(it[1] / rb) * rb);
  });
  /* El tupper de madrugada se llama por lo que lleva de verdad tras el cierre (si quita la fruta, el título no la nombra) */
  for (var kt in m) if (m[kt].ref && m[kt].ref.tentempie && !dia.hecho[kt]) { m[kt].ref.n = nombreTentempie(m[kt].items); m[kt].ref.ing = m[kt].items; }
  /* El nombre dice los huevos que lleva de verdad: si el cierre ha cambiado claras por huevos, el título cambia con él */
  for (var kh in m) if (m[kh].ref && m[kh].ref.id !== "tentempie" && !dia.hecho[kh] && !(dia.fuera && dia.fuera[kh]) && /huevo|claras|whey|skyr|pavo/i.test(m[kh].ref.n || "")) {
    var ih = m[kh].items, nh = 0, cl = 0;
    ih.forEach(function (it) { if (it[3]) return; if (it[0] === "huevo") nh += it[1]; if (it[0] === "claras") cl += it[1]; });
    var n0 = m[kh].ref.n, n1 = n0;
    if (nh) n1 = n1.replace(/\b\d+ huevos?\b/, nh === 1 ? "1 huevo" : num(nh) + " huevos");
    else n1 = n1.replace(/(,| y)? \d+ huevos?\b/, "").replace(/\b\d+ huevos?( y|,)? /, "");
    if (!cl) n1 = n1.replace(/^Claras,?\s*/i, "").replace(/\bde claras y /i, "de ").replace(/(,| y)? claras\b/i, "");
    n1 = sinLoQueFalta(n1, ih);
    n1 = n1.replace(/^\s*y\s+/, "").replace(/\s*,\s*,/g, ",").replace(/\bde y\b/, "de").replace(/\s+/g, " ").trim();
    n1 = n1.charAt(0).toUpperCase() + n1.slice(1);
    if (n1 && n1 !== n0) { m[kh].ref = Object.create(m[kh].ref); m[kh].ref.n = n1; }
  }
  /* Los pasos del plato sencillo hablan del aceite que de verdad lleva tras el cierre */
  /* y si el cierre ha quitado el hidrato (ya lo habías comido), el nombre y los pasos dejan de nombrarlo */
  for (var ks in m) if (m[ks].ref && m[ks].ref.sencillo && !dia.hecho[ks]) {
    var rf = m[ks].ref, its = m[ks].items, lleva = function (id) { return id && its.some(function (it) { return it[0] === id && !it[3]; }); };
    var el2 = { p: lleva(rf.el.p) ? rf.el.p : null, c: lleva(rf.el.c) ? rf.el.c : null, v: lleva(rf.el.v) ? rf.el.v : null };
    if (el2.p) rf.n = nombreSencillo(el2);
    rf.pasos = pasosSencillos(el2.p ? el2 : rf.el, its.filter(function (it) { return !it[3]; }));
    rf.ing = its;
  }

  var lista = P.keys.map(function (k) {
    var x = m[k];
    x.hora = h[k]; x.gymHora = h.gym;
    x.trabajo = comeEnTrabajo(dia.t, k, !!dia.gym);
    x.postGym = P.junta === k;
    /* Minutos que faltan para el gym si esta comida va antes (pre-entreno) */
    var gap = dia.gym ? minD(h.gym) - minD(h[k]) : -1;
    x.preGym = gap > 0 && gap <= 180 ? gap : 0;
    x.fuera = !!dia.fuera[k];
    x.hecho = !!dia.hecho[k];
    x.falta = x.falta || null;
    x.ext = x.fuera ? ext[k] || null : null;
    x.mac = x.ext && x.ext.mac ? x.ext.mac : sumaMacros(x.items);
    return x;
  });
  var tot = { k: 0, p: 0, c: 0, f: 0 }, pendiente = false;
  lista.forEach(function (x) {
    if (x.fuera && !(x.ext && x.ext.mac)) { pendiente = true; return; }
    tot.k += x.mac.k; tot.p += x.mac.p; tot.c += x.mac.c; tot.f += x.mac.f;
  });
  var com = { k: 0, p: 0, c: 0, f: 0 };
  lista.forEach(function (x) { if (x.hecho && (!x.fuera || (x.ext && x.ext.mac))) { com.k += x.mac.k; com.p += x.mac.p; com.c += x.mac.c; com.f += x.mac.f; } });
  /* El picoteo cuenta como comido y en el total del día */
  var pic = picoteoDe(dia);
  if (pic.k) ["k", "p", "c", "f"].forEach(function (z) { tot[z] += pic[z]; com[z] += pic[z]; });
  /* El objetivo del día que se enseña es el del día entero: lo del picoteo vuelve a sumarse */
  if (objDia && objDia.pic) { objDia = Object.assign({}, objDia); objDia.c += objDia.pic.c; objDia.f += objDia.pic.f; objDia.p += objDia.pic.p; }
  return { dia: dia, lista: lista, tot: tot, com: com, pendiente: pendiente, gymHora: h.gym, ht: ht, junta: P.junta, objDia: objDia, pico: dia.pico || [], picMac: pic };
}

/* Sin post-entreno, su proteína pasa a la proteína de las otras comidas (piezas en gramos, de 10 en 10, hasta +40 %).
   Si la comida hace de post-entreno, ella se lleva la mayor parte. Lo que no quepa, un skyr de postre en la comida. */
/* ---------- Me hago otra cosa ---------- */
/* Lo que tenía que dar esta comida según el plan (sin tu cambio) */
/* Pre-entreno (comida a 2 h 30 o menos del gym): proteína como mucho 0,4 g/kg (tope de la dosis por toma de la ISSN, 2017)
   y grasa baja (las guías piden comida previa baja en grasa y fibra; el tope de 15 g es nuestra forma de concretarlo).
   La proteína que no entra aquí pasa a la comida siguiente. */
var PRE = { min: 150, pKg: 0.25, pSinPeso: 25, grasa: 8, kcal1h: 300, kcal: 400 };
/* Estimación de calorías. Gasto en reposo: Mifflin-St Jeor (1990), la ecuación que más veces acierta
   dentro de un ±10 % (Frankenfield 2005). Por un factor de actividad. Objetivo: ritmo de cambio de peso por
   semana; para perder grasa conservando músculo, 0,5–1 % del peso a la semana (Helms 2014). ~7.700 kcal por kg.
   Es una estimación: lo que manda es cómo se mueve tu peso en 2–3 semanas. */
var METAS = {
  perder: { n: "Perder grasa", r: -0.0075, pKg: 2.2 },
  recomp: { n: "Recomposición", r: -0.005, pKg: 1.85 },
  mantener: { n: "Mantener", r: 0, pKg: 1.8 },
  ganar: { n: "Ganar músculo", r: 0.0025, pKg: 1.8 }
};
var ACTIVIDAD = [[1.375, "Ligera: 1–3 días de ejercicio"], [1.55, "Moderada: 3–5 días"], [1.725, "Alta: 6–7 días"]];
function estimacion() {
  var c = S.cfg, me = METAS[c.meta];
  if (!c.peso || !c.talla || !c.edad || !me) return null;
  var tmb = 10 * c.peso + 6.25 * c.talla - 5 * c.edad + (c.sexo === "m" ? -161 : 5);
  var mant = tmb * (c.actividad || 1.55), aj = c.peso * me.r * 7700 / 7;
  return { tmb: Math.round(tmb), mant: Math.round(mant / 50) * 50, ajuste: Math.round(aj), kcal: Math.round((mant + aj) / 50) * 50, prot: Math.round(me.pKg * c.peso / 5) * 5, pKg: me.pKg, meta: me };
}
function topeProtPre() { return S.cfg.peso ? Math.round(PRE.pKg * S.cfg.peso) : PRE.pSinPeso; }
function objetivoComida(lunes, i, k) {
  var dia = S.semanas[lunes].dias[i], guarda = dia.otra, x = null, cd;
  dia.otra = null;
  try { cd = comidasDia(lunes, i); cd.lista.forEach(function (y) { if (y.key === k) x = y; }); } finally { dia.otra = guarda; }
  if (!x) return null;
  var o = { k: x.mac.k, p: x.mac.p, c: x.mac.c, f: x.mac.f, n: x.ref.n, pre: x.preGym && x.preGym <= PRE.min ? x.preGym : 0 };
  if (o.pre) {
    o.pPlan = o.p; o.p = Math.min(o.p, topeProtPre()); o.f = Math.min(o.f, PRE.grasa);
    var idx = cd.lista.indexOf(x), sig = cd.lista[idx + 1];
    o.sig = sig ? sig.key : null;
  }
  o.diaP = cd.tot.p;
  return o;
}
/* Cuánta proteína hay que pasar a la comida siguiente si el pre-entreno da menos: solo la necesaria para que el día
   no baje de 1,6 g/kg (Morton 2018: por encima de ~1,6 g/kg no se vio más ganancia de masa magra de media) */
function proteinaAMover(obj, pReal) {
  if (!obj || !obj.pre || !obj.sig) return 0;
  var falta = obj.pPlan - pReal; if (falta <= 5) return 0;
  var minimo = S.cfg.peso ? 1.6 * S.cfg.peso : S.cfg.prot, queda = obj.diaP - falta;
  return Math.max(0, Math.round(Math.min(falta, minimo - queda)));
}
/* Proteína magra: menos de 0,5 g de grasa por gramo de proteína. Subir una picada al 20 % para
   llegar a la proteína metería grasa de sobra: en ese caso se añade skyr. */
function magra(id) { var mm = alimento(id).m; return mm.p > 0 && mm.f / mm.p <= 0.5; }
function sumarProteina(meal, falta) {
  var its = meal.items.filter(function (it) { return it[2] === "p" && alimento(it[0]).u === "g" && magra(it[0]); }), pTot = 0;
  its.forEach(function (it) { pTot += macros(it[0], it[1]).p; });
  if (pTot) { var f = Math.min(1.5, 1 + falta / pTot); its.forEach(function (it) { it[1] = Math.round(it[1] * f / 10) * 10; }); }
  else meal.items.push(["skyr", Math.min(150, Math.round(falta / 11 * 10) * 10), "x", "extra"]);
}
/* Cuánto pesa ya hecho lo que se pesa en seco (aproximado: depende del agua y del punto) */
var COCIDO = { cuscus: 2.2, arroz_seco: 2.8, arroz_integral: 2.6, arroz_basmati: 2.8, pasta: 2.2, pasta_integral: 2.2, pasta_legumbre: 2.2, quinoa: 2.7, fideos_arroz: 2.5, lentejas_secas: 2.5, garbanzos_secos: 2.2, avena: 0 };
function enCocido(id, q) { var f = COCIDO[id]; return f ? Math.round(q * f / 10) * 10 : 0; }
/* Gramos de cada ingrediente para acercarse a la proteína y el hidrato del objetivo (y algo a la grasa).
   Mínimos cuadrados con cantidades no negativas; la verdura va fija (100 g) y lo que va por unidades se redondea. */
function calcularOtra(ids, obj, fijosQ) {
  var fijos = [], vars = [];
  fijosQ = fijosQ || {};
  ids.forEach(function (id) {
    var a = alimento(id);
    var verdura = a.sec === "verdura" && !a.sc && a.m.k < 60;
    if (fijosQ[id]) fijos.push([id, fijosQ[id]]);
    else if (id === "aceite") fijos.push([id, 5]);
    else if (verdura) fijos.push([id, 100]);
    else vars.push({ id: id, u: a.u, m: macros(id, 1) });
  });
  var base = { p: 0, c: 0, f: 0 }; fijos.forEach(function (x) { var m = macros(x[0], x[1]); base.p += m.p; base.c += m.c; base.f += m.f; });
  var W = [1, 1, obj.pre ? 1.5 : 0.35], T = [obj.p - base.p, obj.c - base.c, obj.f - base.f];
  function err(q) {
    var e = 0;
    ["p", "c", "f"].forEach(function (mk, j) { var v = 0; vars.forEach(function (x, n) { v += x.m[mk] * q[n]; }); e += W[j] * Math.pow(v - T[j], 2); });
    return e;
  }
  /* Descenso por coordenadas con proyección a >= 0: con 1-4 ingredientes converge enseguida */
  var q = vars.map(function () { return 0; });
  for (var it = 0; it < 400; it++) {
    vars.forEach(function (x, n) {
      var num = 0, den = 0;
      ["p", "c", "f"].forEach(function (mk, j) {
        var resto = T[j]; vars.forEach(function (y, o) { if (o !== n) resto -= y.m[mk] * q[o]; });
        num += W[j] * x.m[mk] * resto; den += W[j] * x.m[mk] * x.m[mk];
      });
      q[n] = den ? Math.max(0, num / den) : 0;
    });
  }
  var items = fijos.map(function (x) { return [x[0], x[1], "x"]; });
  vars.forEach(function (x, n) {
    var sc = alimento(x.id).sc, paso = x.u === "g" && sc && sc.step >= 5 ? sc.step : 5;
    var v = x.u === "ud" ? Math.max(1, Math.round(q[n])) : Math.max(paso, Math.round(q[n] / paso) * paso);
    items.push([x.id, v, "x"]);
  });
  items.sort(function (a, b) { return ids.indexOf(a[0]) - ids.indexOf(b[0]); });
  return { items: items, mac: sumaMacros(items), err: err(q) };
}

/* Qué alimentos nombras en una frase («cuscús con carne picada», «2 huevos y pan»), sin IA.
   Devuelve { ids, fijos } (fijos: cantidades que tú dices: «2 huevos», «100 g de atún») */
var SINONIMOS = {
  pollo: ["pechuga de pollo", "pollo", "pechuga"], contramuslo: ["contramuslo", "contramuslos"], pavo: ["pechuga de pavo", "pavo"], pavo_pic: ["pavo picado"],
  ternera: ["filete de ternera", "filete", "ternera"], ternera_pic: ["carne picada", "picada", "picadillo", "carne de hamburguesa"], lomo: ["lomo"], solomillo: ["solomillo"],
  salmon: ["salmon"], merluza: ["merluza"], bacalao: ["bacalao"], gambas: ["gambas", "langostinos"], atun: ["atun"], caballa: ["caballa"], sardinas: ["sardinas"],
  huevo: ["tortilla francesa", "huevos", "huevo"], claras: ["claras"], mozzarella: ["mozzarella", "queso rallado"], skyr: ["skyr"], batido: ["queso batido", "queso fresco batido"],
  yogur: ["yogur", "yogures"], arroz: ["bolsita de arroz", "bolsitas de arroz", "arroz de bolsita"], arroz_seco: ["arroz"], pasta: ["pasta", "macarrones", "espaguetis", "espagueti", "fideos", "tallarines", "spaghetti"], cuscus: ["cuscus", "couscous", "cous cous"],
  patata: ["patatas", "patata"], batata: ["batata", "boniato"], pan: ["tostadas", "tostada", "pan"], tortilla: ["tortilla de trigo", "tortillas de trigo", "wrap", "wraps"],
  pita: ["pita"], pan_burger: ["pan de hamburguesa"], cornflakes: ["cornflakes", "copos de maiz", "cereales"], avena: ["avena"], crema_arroz: ["crema de arroz"],
  lentejas: ["lentejas"], garbanzos: ["garbanzos"], alubias: ["alubias", "judias rojas"], tofu: ["tofu"], brocoli: ["brocoli"], espinacas: ["espinacas"], ensalada: ["ensalada", "lechuga"],
  cherry: ["cherrys", "cherry", "cherries"], tomate: ["tomate"], champi: ["champinones"], pimiento: ["pimiento"], cebolla: ["cebolla"], calabacin: ["calabacin"], verdura_cong: ["verduras congeladas", "verdura congelada", "salteado de verduras"],
  pavo_lonchas: ["pavo en lonchas", "fiambre de pavo", "lonchas de pavo"], fruta: ["fruta", "pieza de fruta"],
  whey: ["proteina en polvo", "batido de proteina", "whey"], cacahuete: ["crema de cacahuete", "mantequilla de cacahuete"], miel: ["miel"], maiz: ["maiz"], aceite: ["aceite"]
};
function normTxt(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
function alimentosEn(texto) {
  var q = " " + normTxt(texto).replace(/[^a-z0-9ñ ]/g, " ").replace(/\s+/g, " ") + " ", pares = [];
  for (var id in SINONIMOS) SINONIMOS[id].forEach(function (s) { pares.push([s, id]); });
  for (var ia in ALIMENTOS) if (ALIMENTOS[ia].syn) ALIMENTOS[ia].syn.forEach(function (s) { pares.push([s, ia]); });
  /* Tus alimentos: por su nombre entero, sin lo de entre paréntesis y por la marca («alpro»); a igual largo, ganan los tuyos */
  var propios = S.cfg.propios || {}, pal = {};
  for (var pid in propios) {
    var nn = normTxt(propios[pid].n).replace(/[^a-z0-9ñ ()]/g, " ").replace(/\s+/g, " ").trim(), base = nn.replace(/\s*\(.*$/, "").trim();
    pares.push([nn.replace(/[()]/g, ""), pid, 1]); if (base && base !== nn) pares.push([base, pid, 1]);
    var w = base.split(" ")[0]; if (w && w.length >= 4) (pal[w] = pal[w] || []).push(pid);
  }
  for (var w2 in pal) if (pal[w2].length === 1 && !pares.some(function (pr) { return pr[0] === w2; })) pares.push([w2, pal[w2][0], 1]);
  pares.sort(function (a, b) { return b[0].length - a[0].length || (b[2] || 0) - (a[2] || 0); });
  var ids = [], pos = {}, fijos = {}, NUM = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4 };
  /* «2 tostadas (de pan de molde)», «3 rebanadas»: cada una ~30 g del pan que digas */
  var mt = q.match(/(\d+|una|dos|tres|cuatro) (?:tostadas?|rebanadas?)(?: de (pan de molde|pan de centeno|pan blanco|pan integral|pan))?/);
  if (mt) {
    var pid = { "pan de molde": "pan_molde", "pan de centeno": "pan_centeno", "pan blanco": "pan_barra" }[mt[2]] || "pan";
    ids.push(pid); pos[pid] = mt.index; fijos[pid] = (NUM[mt[1]] || parseInt(mt[1], 10)) * 30;
    q = q.slice(0, mt.index) + new Array(mt[0].length + 1).join(" ") + q.slice(mt.index + mt[0].length);
  }
  /* «un scoop / dos cacitos de proteína»: 30 g de whey cada uno */
  var ms = q.match(/(\d+|un|una|uno|dos|tres|cuatro|medio) (?:scoops?|cacitos?|cazos?|cacillos?)(?: de (?:proteina|whey|batido))?/);
  if (ms) {
    ids.push("whey"); pos.whey = ms.index; fijos.whey = (ms[1] === "medio" ? 0.5 : NUM[ms[1]] || parseInt(ms[1], 10)) * 30;
    q = q.slice(0, ms.index) + new Array(ms[0].length + 1).join(" ") + q.slice(ms.index + ms[0].length);
  }
  pares.forEach(function (pr) {
    var re = new RegExp("(?:(\\d+(?:[.,]\\d+)?|un|una|uno|dos|tres|cuatro) ?(g|gr|grs|gramos|kg)? (?:de )?)?\\b" + pr[0] + "\\b");
    var m = q.match(re);
    if (!m) return;
    q = q.slice(0, m.index) + new Array(m[0].length + 1).join(" ") + q.slice(m.index + m[0].length);
    if (ids.indexOf(pr[1]) < 0) { ids.push(pr[1]); pos[pr[1]] = m.index; }
    /* «una bolsa de patatas de 40 g»: los gramos también pueden ir detrás */
    var tras = (!m[1] || (NUM[m[1]] && !m[2])) && q.slice(m.index + m[0].length).match(/^\s*(?:de\s+)?(\d+(?:[.,]\d+)?) ?(g|gr|grs|gramos|kg)\b/);
    if (tras && alimento(pr[1]).u !== "ud") {
      var nt = parseFloat(tras[1].replace(",", ".")); if (tras[2] === "kg") nt *= 1000;
      fijos[pr[1]] = nt; var it0 = m.index + m[0].length;
      q = q.slice(0, it0) + new Array(tras[0].length + 1).join(" ") + q.slice(it0 + tras[0].length);
      return;
    }
    if (m[1]) {
      var esUd = alimento(pr[1]).u === "ud", n = NUM[m[1]] || parseFloat(m[1].replace(",", "."));
      if (m[2] === "kg") n *= 1000;
      /* «un/dos» solo cuenta para lo que va por unidades (2 huevos); «una pechuga» no fija gramos */
      if ((NUM[m[1]] && !esUd) || (m[2] && esUd)) return;
      fijos[pr[1]] = esUd ? Math.round(n) : n;
    }
  });
  ids.sort(function (a, b) { return pos[a] - pos[b]; });
  return { ids: ids, fijos: fijos };
}

var JUNTA = false; /* qué comida hace de post-entreno mientras se ajustan las raciones */
function reponerProteina(m, falta, junta) {
  var reparto = junta === "comida" ? { comida: 0.45, cena: 0.4, desayuno: 0.15 } : junta === "cena" ? { cena: 0.45, comida: 0.4, desayuno: 0.15 } : { comida: 0.4, cena: 0.4, desayuno: 0.2 };
  for (var k in reparto) {
    if (!m[k]) continue;
    var objetivo = falta * reparto[k], its = m[k].items.filter(function (it) { return it[2] === "p" && alimento(it[0]).u === "g" && magra(it[0]); });
    var pTot = 0; its.forEach(function (it) { pTot += macros(it[0], it[1]).p; });
    if (!pTot) continue;
    var f = Math.min(1.4, 1 + objetivo / pTot), puesto = 0;
    its.forEach(function (it) {
      var nq = Math.round(it[1] * f / 10) * 10, antes = macros(it[0], it[1]).p;
      it[1] = nq; puesto += macros(it[0], nq).p - antes;
    });
    falta -= puesto;
  }
  /* Como mucho un skyr normal (150 g): más es comer por comer */
  if (falta > 12 && m.comida) m.comida.items.push(["skyr", Math.min(150, Math.round(falta / 11 * 10) * 10), "x", "postre"]);
}

function ajustarHidratos(m, dia) {
  var cfg = S.cfg;
  if (!cfg.ajusteHC || !cfg.kcal) return;
  /* Turno de noche: la comida de las 20:00 es la fuerte y la cena de las 03:00 la ligera */
  var pesos = dia.t === "n" ? { desayuno: 0.15, post: 0.25, comida: 0.42, cena: 0.18 } : { desayuno: 0.15, post: 0.25, comida: 0.3, cena: 0.3 };
  /* Sin gimnasio, la merienda no necesita tanto hidrato: pasa a comida y cena */
  if (!dia.gym) { var sobra = pesos.post - 0.1; pesos.post = 0.1; pesos.comida += sobra / 2; pesos.cena += sobra / 2; }
  /* Sin post-entreno: su parte va a la comida si ella hace de post; si no, se reparte */
  if (!m.post) {
    var pp = pesos.post; delete pesos.post;
    /* El momento del hidrato después de entrenar apenas importa si no vuelves a entrenar en menos de 4 h
       (ACSM/AND/DC 2016): se reparte entre comida y cena en vez de cargarlo todo en una */
    if (dia.gym) { pesos.comida += pp / 2; pesos.cena += pp / 2; } else { pesos.desayuno += pp * 0.3; pesos.comida += pp * 0.35; pesos.cena += pp * 0.35; }
  }
  function total() { var t = 0; for (var k in m) t += sumaMacros(m[k].items).k; return t; }
  function itemHC(k) {
    if (!m[k]) return null;
    var its = m[k].items;
    for (var i = 0; i < its.length; i++) if (its[i][2] === "c" && alimento(its[i][0]).sc) return its[i];
    return null;
  }
  function fijar(it, q) {
    var sc = alimento(it[0]).sc;
    q = Math.round(q / sc.step) * sc.step;
    it[1] = Math.max(sc.min, Math.min(sc.max, +q.toFixed(2)));
  }
  /* Primero la grasa: si el día se queda corto (proteínas magras), sube el aceite de oliva
     de comida y cena de 5 en 5 g, hasta 20 g por plato. */
  function grasa() { var t = 0; for (var k in m) t += sumaMacros(m[k].items).f; return t; }
  function aceite(k) {
    var its = m[k].items;
    for (var i = 0; i < its.length; i++) if (its[i][0] === "aceite") return its[i];
    var nuevo = ["aceite", 0, "x"]; its.push(nuevo); return nuevo;
  }
  if (cfg.grasa && !SOLO_SPRAY) {
    var ac = aceite("comida"), an = aceite("cena");
    /* Los caprichos ya llevan su grasa: como mucho 10 g de aceite añadido */
    var noche = dia.t === "n";
    /* Noche: la cena de las 03:00 es la ligera, el aceite va a la comida de las 20:00 */
    var topeC = m.comida.ref.fake ? 10 : noche ? 30 : 20, topeN = m.cena.ref.fake || noche ? 10 : 20;
    /* Los platos sin aceite (burritos…) no reciben ni una gota */
    if (m.comida.ref.sinAceite) topeC = 0;
    if (m.cena.ref.sinAceite) topeN = 0;
    for (var g = 0; g < 8 && grasa() < cfg.grasa - 4; g++) {
      var sig = noche ? (ac[1] < topeC ? ac : an) : sumaMacros(m.comida.items).f <= sumaMacros(m.cena.items).f ? ac : an;
      function tope(x) { return x === ac ? topeC : topeN; }
      if (sig[1] >= tope(sig)) sig = sig === ac ? an : ac;
      if (sig[1] >= tope(sig)) break;
      sig[1] += 5;
    }
    ["comida", "cena"].forEach(function (k) { m[k].items = m[k].items.filter(function (it) { return it[1] > 0; }); });
  }
  var diff = cfg.kcal - total();
  var sumW = 0; for (var k in pesos) if (itemHC(k)) sumW += pesos[k];
  if (!sumW) return;
  for (var k2 in pesos) {
    var it = itemHC(k2); if (!it) continue;
    fijar(it, it[1] + (diff * pesos[k2] / sumW) / kcalUnidad(it[0]));
  }
  /* Afinado: paso a paso en comida y cena hasta quedar cerca */
  for (var n = 0; n < 8; n++) {
    diff = cfg.kcal - total();
    var mejorIt = null, mejorErr = Math.abs(diff);
    ["comida", "cena", "post"].forEach(function (k) {
      var it2 = itemHC(k); if (!it2) return;
      var sc = alimento(it2[0]).sc, paso = diff > 0 ? sc.step : -sc.step;
      var nq = it2[1] + paso;
      if (nq < sc.min || nq > sc.max) return;
      var err = Math.abs(diff - paso * kcalUnidad(it2[0]));
      if (err < mejorErr) { mejorErr = err; mejorIt = [it2, nq]; }
    });
    if (!mejorIt) break;
    mejorIt[0][1] = +mejorIt[1].toFixed(2);
  }
  /* Noche: pasa hidrato de la cena (03:00) a la comida (20:00) hasta que la cena quede
     claramente más ligera, sin mover el total del día */
  if (dia.t === "n") {
    var hn = itemHC("cena"), hc = itemHC("comida");
    for (var z = 0, bal = 0; hn && hc && z < 20; z++) {
      if (sumaMacros(m.cena.items).k <= 0.65 * sumaMacros(m.comida.items).k) break;
      var sn = alimento(hn[0]).sc, sc2 = alimento(hc[0]).sc;
      if (hn[1] - sn.step < sn.min) break;
      /* bal = kcal quitadas a la cena aún sin devolver a la comida */
      var kin = sc2.step * kcalUnidad(hc[0]), kq = sn.step * kcalUnidad(hn[0]), pasos = Math.max(0, Math.round((bal + kq) / kin));
      if (hc[1] + pasos * sc2.step > sc2.max) break;
      hn[1] = +(hn[1] - sn.step).toFixed(2); hc[1] = +(hc[1] + pasos * sc2.step).toFixed(2); bal += kq - pasos * kin;
    }
  }
  topeComidas(m, dia, itemHC);
}

/* Ningún plato por encima del ~38 % de las kcal del día (45 % la comida fuerte del turno de noche).
   Lo que sobra pasa a la comida más ligera que tenga hidrato ajustable (nunca al desayuno, que puede
   ser el pre-entreno). Si nadie puede recibirlo, el día se queda algo por debajo: mejor eso que un
   plato de 1.400 kcal. Criterio de la app, no cifra de una guía. */
var TOPE_COMIDA = 0.38, TOPE_NOCHE = 0.45;
function topeComidas(m, dia, itemHC) {
  var tope = S.cfg.kcal * (dia.t === "n" ? TOPE_NOCHE : TOPE_COMIDA);
  function kc(k) { return sumaMacros(m[k].items).k; }
  for (var z = 0; z < 40; z++) {
    var big = null, bk = 0;
    ["post", "comida", "cena"].forEach(function (k) { if (m[k] && itemHC(k) && kc(k) > bk) { bk = kc(k); big = k; } });
    if (!big || bk <= tope) break;
    var hb = itemHC(big), sb = alimento(hb[0]).sc;
    if (hb[1] - sb.step < sb.min) break;
    hb[1] = +(hb[1] - sb.step).toFixed(2);
    var kq = sb.step * kcalUnidad(hb[0]), small = null, sk = Infinity;
    ["post", "comida", "cena"].forEach(function (k) {
      if (k === big || !m[k]) return;
      var h = itemHC(k); if (!h) return;
      var s = alimento(h[0]).sc, kk = kc(k);
      if (kk < sk && kk + kq <= tope && h[1] + s.step <= s.max) { sk = kk; small = k; }
    });
    if (small) {
      var hs = itemHC(small), ss = alimento(hs[0]).sc, uno = ss.step * kcalUnidad(hs[0]);
      var n = Math.min(Math.max(1, Math.round(kq / uno)), Math.floor((ss.max - hs[1]) / ss.step + 1e-9));
      if (n > 0) hs[1] = +(hs[1] + n * ss.step).toFixed(2);
    }
  }
}

function compensar(m, dia, delta) {
  /* Si te has pasado, primero fuera el aceite añadido por el ajuste de grasa */
  if (delta > 0) {
    ["cena", "comida"].forEach(function (k) {
      if (delta <= 0 || dia.hecho[k] || dia.fuera[k]) return;
      m[k].items.forEach(function (it) {
        if (it[0] !== "aceite" || it[2] !== "x" || delta <= 0) return;
        var quita = Math.max(0, Math.min(it[1] - 5, Math.ceil(delta / kcalUnidad("aceite") / 5) * 5));
        it[1] -= quita; delta -= quita * kcalUnidad("aceite");
      });
      m[k].items = m[k].items.filter(function (it) { return it[1] > 0; });
    });
    if (delta <= 0) return;
  }
  var pesos = { desayuno: 0.15, post: 0.25, comida: 0.3, cena: 0.3 }, sumW = 0, cand = [];
  for (var k in pesos) {
    if (!m[k] || dia.hecho[k] || dia.fuera[k]) continue;
    var its = m[k].items, it = null;
    for (var i = 0; i < its.length; i++) if (its[i][2] === "c" && alimento(its[i][0]).sc) { it = its[i]; break; }
    if (it) { cand.push([it, pesos[k]]); sumW += pesos[k]; }
  }
  cand.forEach(function (c) {
    var it = c[0], sc = alimento(it[0]).sc;
    var q = it[1] - (delta * c[1] / sumW) / kcalUnidad(it[0]);
    q = Math.round(q / sc.step) * sc.step;
    it[1] = Math.max(sc.min, Math.min(sc.max, +q.toFixed(2)));
  });
}

/* ---------- Lista de la compra ---------- */
function necesidadesSemana(lunes) {
  var tot = {}, sem = S.semanas[lunes];
  for (var i = desdeDia(sem); i < 7; i++) {
    var cd = comidasDia(lunes, i); if (!cd) return null;
    cd.lista.forEach(function (x) {
      if (x.fuera || x.ref.otra) return;
      x.items.forEach(function (it) { tot[it[0]] = (tot[it[0]] || 0) + it[1]; });
    });
  }
  return tot;
}

function redondeoCompra(id, q) {
  var a = alimento(id);
  if (a.u === "ud") return Math.ceil(q - 1e-9);
  if (q <= 0) return 0;
  var paso = q >= 1000 ? 100 : 50;
  return Math.ceil(q / paso - 1e-9) * paso;
}

function listaCompra(lunes) {
  var nec = necesidadesSemana(lunes); if (!nec) return null;
  var st = S.compra[lunes] || { ok: {}, tengo: {} };
  var items = [];
  for (var id in nec) {
    var a = alimento(id), q = nec[id], tengo = +st.tengo[id] || 0;
    var falta = Math.max(0, q - tengo);
    var it = { id: id, a: a, usa: q, tengo: tengo, falta: falta, ok: !!st.ok[id], desp: !!a.desp, tienda: S.cfg.tiendas[a.sec] || "Otro" };
    if (a.pack && falta > 0) {
      it.packs = Math.ceil(falta / a.pack.q - 1e-9);
      it.sobra = it.packs * a.pack.q - falta;
    }
    it.compra = a.pack ? (it.packs || 0) * a.pack.q : redondeoCompra(id, falta);
    /* Ya comprado: lo que compraste, no lo que pida ahora el plan (que no puede pasarse de eso) */
    if (it.ok && st.q && st.q[id] >= 0) it.compra = st.q[id];
    items.push(it);
  }
  items.sort(function (x, y) {
    var s = SECCION_ORDEN.indexOf(x.a.sec) - SECCION_ORDEN.indexOf(y.a.sec);
    return s || x.a.n.localeCompare(y.a.n, "es");
  });
  return items;
}

/* ---------- Menú sencillo ---------- */
/* Qué papel hace cada alimento en un plato sencillo: proteína, hidrato o verdura (o ninguno) */
var NO_SENCILLO = /miel|azucar|mermel|choco|cacao|sirope|galleta|cereal|crema_|whey|caseina|tortitas|pan_burger|tortilla|nachos|aceite|cebolla|ajo|limon|tomate_tr|salsa/;
function tipoSencillo(id) {
  var a = alimento(id), m = a.m;
  if (!m || !m.k || NO_SENCILLO.test(id) || a.sec === "fruta" || a.desp) return null;
  if (id === "huevo") return "p";
  var rp = m.p * 4 / m.k, rc = m.c * 4 / m.k;
  if ((a.sec === "carne" || a.sec === "pescado") && rp >= 0.25) return "p";
  if (/latas|cong/.test(a.sec) && rp >= 0.45 || id === "pavo_lonchas") return "p";
  if (a.sec === "huevos") return null;
  /* Sin pan en los platos: el pan es para el desayuno */
  if (rc >= 0.45 && m.k >= 60 && /desp|verdura|cong|latas/.test(a.sec)) return "c";
  if ((a.sec === "verdura" || a.sec === "cong") && m.k < 60) return "v";
  return null;
}
/* Lo que hay para elegir: lo que marcaste en la compra; si aún no has comprado, lo del menú de la semana */
function alimentosSencillos(lunes) {
  /* Con compra marcada, lo comprado. La semana en curso sin compra propia (se compró el finde para la
     siguiente): lo comprado para la siguiente más lo del menú. Semanas futuras: lo del menú, para la lista. */
  function deDisp(d) { return Object.keys(d).filter(function (x) { return x.indexOf("e:") !== 0; }); }
  function delMenu() {
    var sem = S.semanas[lunes], cb = (S.compra[lunes] || {}).cambio || {}, r = [];
    if (sem) sem.dias.forEach(function (d) { [d.comida, d.cena].forEach(function (pid) { var pl = plato(pid); if (pl && pl.ing) pl.ing.forEach(function (it) { var c = cb[it[0]]; if (c === "-") return; var id = c || it[0]; if (r.indexOf(id) < 0) r.push(id); }); }); });
    return r;
  }
  var ids = deDisp(disponibles(lunes));
  /* Con la compra hecha, lo mismo que pedía la lista (los platos del menú, con tus cambios) y en el mismo orden:
     si no, al marcar la compra el plan cambia (el pavo del desayuno pasa a la comida…) y gasta lo que no compraste.
     Lo que has dicho que tienes en casa también entra */
  if (ids.length >= 4) {
    /* Solo lo que has comprado: nada de calabacín si no lo marcaste */
    var tg = (S.compra[lunes] || {}).tengo || {}, menu = delMenu(), solo = menu.filter(function (x) { return ids.indexOf(x) >= 0; });
    ids.forEach(function (x) { if (tg[x] > 0 && solo.indexOf(x) < 0) solo.push(x); });
    var ts = solo.map(tipoSencillo);
    if (ts.indexOf("p") >= 0 && ts.indexOf("c") >= 0) ids = solo;
  }
  if (ids.length < 4) {
    ids = lunes === lunesDe(new Date()) ? deDisp(disponibles(sumaDias(lunes, 7))) : [];
    /* Si ya compraste (para la siguiente), solo eso: nada de proponer lo que no tienes */
    if (ids.length < 4) delMenu().forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
  }
  var r = { p: [], c: [], v: [] };
  ids.forEach(function (id) { var t = tipoSencillo(id); if (t) r[t].push(id); });
  return r;
}
function eleccionSencilla(lunes, i, k) {
  var dia = S.semanas[lunes].dias[i], g = (dia.simple || {})[k] || {}, A = alimentosSencillos(lunes);
  var n = i * 2 + (k === "cena" ? 1 : 0);
  function de(l, x) { return l.length ? l[x % l.length] : null; }
  var lp = A.p.filter(function (x) { return x !== "huevo" || A.p.length < 3; }), p = g.p || de(lp, n) || "pollo";
  /* Una sola proteína grasa al día (salmón, picada…): si la comida ya lo es, la cena va magra, para que la grasa del día cuadre */
  if (!g.p && k === "cena" && !magra(p)) {
    var pc = eleccionSencilla(lunes, i, "comida").p, magras = lp.filter(magra);
    if (!magra(pc) && magras.length) p = de(magras, n);
  }
  return {
    p: p,
    c: g.c || de(A.c, n + 1 + Math.floor(n / Math.max(1, A.p.length))) || "arroz", autoC: !g.c, A: A,
    v: g.v !== undefined ? g.v : de(A.v, n * 3)
  };
}
/* Cómo se cocina cada cosa, en una línea */
/* Cómo se cocina cada cosa, explicado para no tener que preguntar: técnica, tiempo y cómo saber que está */
var COCCION = {
  lomo: "Lomo de cerdo: sécalo con papel y ponle sal y ajo en polvo. Sartén muy caliente con unas gotas del aceite: 2 min por lado si son finos, 3 si son gruesos. Está cuando por dentro ya no es rosa intenso.",
  pollo: "Pollo: en filetes finos, con sal, pimienta y ajo en polvo. Sartén bien caliente con unas gotas del aceite, 3–4 min por lado sin moverlo. Está cuando por dentro es blanco del todo.",
  pavo: "Pechuga de pavo: en filetes finos, con sal y orégano. Sartén bien caliente con unas gotas del aceite, 3 min por lado. Está cuando por dentro es blanca del todo.",
  contramuslo: "Contramuslos: con sal y pimentón, en la air fryer a 200 °C 18–20 min (o sartén tapada 6 min por lado).",
  ternera: "Ternera: sécala con papel y ponle sal. Sartén muy caliente, 1½–2 min por lado. Déjala 2 min en el plato antes de cortar para que no suelte el jugo.",
  solomillo: "Solomillo: en medallones de 2 cm con sal. Sartén muy caliente, 3 min por lado.",
  ternera_pic: "Carne picada: sartén caliente con sal, pimentón y comino. No la toques los 2 primeros minutos para que se dore; luego deshazla con la cuchara 6 min más, hasta que no quede nada rosa.",
  picada_mixta: "Carne picada: sartén caliente con sal, pimentón y comino. No la toques los 2 primeros minutos para que se dore; luego deshazla con la cuchara 6 min más, hasta que no quede nada rosa.",
  pavo_pic: "Pavo picado: sartén caliente con unas gotas del aceite, sal y pimentón. Deshazlo con la cuchara 6–7 min, hasta que esté blanco.",
  salmon: "Salmón: con sal, con la piel hacia abajo en la sartén caliente sin aceite, 4 min; dale la vuelta y 2 min más. (O air fryer a 200 °C, 10–12 min.) Unas gotas de limón al final.",
  merluza: "Merluza: si es congelada, pásala la noche antes a la nevera. Sécala con papel, sal, y a la plancha con unas gotas del aceite 3 min por lado. Ajo en polvo y limón por encima.",
  bacalao: "Bacalao: descongelado la noche antes en la nevera. Sécalo, sal, y a la plancha con unas gotas del aceite 3–4 min por lado.",
  gambas: "Gambas: descongeladas. Sartén con el aceite, sal y ajo en polvo, 3 min hasta que estén rosas. No más, que se quedan duras.",
  huevo: "Huevos: revueltos a fuego medio-bajo, removiendo despacio 2–3 min, y fuera cuando aún brillen. O a la plancha 3 min, tapando la sartén el último minuto para que cuaje la clara.",
  atun: "Atún: escurrido y por encima del plato. No se cocina.",
  atun_aceite: "Atún en aceite: escúrrelo a conciencia, apretando la tapa contra el atún, y tira el aceite (así ahorras ~150 kcal por lata). Por encima del plato.",
  caballa: "Caballa: escurrida y por encima del plato. No se cocina.",
  pavo_lonchas: "Pavo en lonchas: tal cual, en tiras por encima. Si lo quieres caliente, 1 min por lado en la sartén.",
  arroz: "Arroz: la bolsita entera al micro 2 min sin abrirla (o lo que diga el envase). Ábrela con cuidado, que sale vapor.",
  arroz_vasito: "Arroz: el vasito, con la tapa entreabierta, 1 min al micro. Suéltalo con un tenedor.",
  patata: "Patata: en dados de 2 cm (con piel, bien lavada, o pelada), en un bol con un chorrito de agua y sal, tapada con un plato: 8–10 min al micro, hasta que se pinche fácil. Si quieres que se dore, después 8 min en la air fryer a 200 °C.",
  batata: "Batata: entera, pinchada con un tenedor por varios sitios, 7–9 min al micro dándole la vuelta a mitad. Ábrela por la mitad, sal y un poco de pimentón o canela.",
  cuscus: "Cuscús: en un bol con el mismo peso de agua hirviendo y una pizca de sal, tapado 5 min. Suéltalo con un tenedor.",
  brocoli: "Brócoli: en ramitos, en un bol con 2 cucharadas de agua, tapado: 4 min al micro. Sal.",
  judias: "Judías verdes: en un bol con 2 cucharadas de agua, tapadas: 5 min al micro. Sal.",
  verdura_cong: "Verdura congelada: directa del congelador a la sartén caliente, 5–6 min removiendo (o al micro, lo que diga la bolsa). Sal.",
  zanahoria: "Zanahoria: rallada en crudo, o en rodajas en un bol tapado con un poco de agua, 4 min al micro.",
  ensalada: "Ensalada: de bolsa, tal cual, con sal, el aceite y un chorrito de vinagre o limón.",
  tomate: "Tomate: en rodajas o gajos, con sal, orégano y el aceite.",
  cherry: "Cherries: partidos por la mitad, con sal y el aceite.",
  pepino: "Pepino: en rodajas, con sal, el aceite y unas gotas de limón o vinagre."
};
function coccion(id) {
  if (COCCION[id]) return COCCION[id];
  var a = alimento(id), n = nombreSimple(id);
  if (/pic|hamburg|albond/.test(id)) return n + ": sartén caliente con sal. No la toques 2 min para que se dore y luego deshazla con la cuchara 6 min más, hasta que no quede rosa.";
  if (/sardin|lonchas|jamon/.test(id) || a.sec === "latas" && tipoSencillo(id) === "p") return n + ": escurrido y por encima del plato. No se cocina.";
  if (a.sec === "pescado" || /langost|calamar|sepia/.test(id)) return n + ": seco con papel y con sal, a la plancha con unas gotas del aceite 3–4 min por lado (o al horno a 200 °C 12–15 min). Limón al final.";
  if (a.sec === "carne" || a.sec === "cong" && tipoSencillo(id) === "p") return n + ": seco con papel y con sal. Sartén muy caliente con unas gotas del aceite, 3–5 min por lado según grosor, sin moverlo.";
  if (/arroz|quinoa/.test(id)) return n + ": en agua abundante con sal, 15–18 min, y escurrido. El peso es en seco.";
  if (/pasta|espagu|macarr|fideo/.test(id)) return n + ": en agua abundante con sal; cuando hierva, el tiempo del paquete (9–11 min) y escúrrela. El peso es en seco.";
  if (/lentej|garban|alubia/.test(id)) return n + ": del bote, enjuagadas en un colador. 2–3 min en la sartén con sal, pimentón y comino (o frías, en ensalada).";
  if (a.sec === "pan") return n + ": tostado, con tomate frotado si quieres.";
  if (/lechuga|canonig|rucula/.test(id)) return n + ": en crudo, con sal, el aceite y un chorrito de vinagre.";
  if (tipoSencillo(id) === "v") return n + ": en tiras o rodajas, a la sartén caliente con unas gotas del aceite 5 min (o al micro, tapado con un poco de agua, 3–4 min). Sal.";
  return null;
}
/* Cuánto tarda cada cosa, para decir por dónde empezar */
function minutosCoccion(id) {
  if (/patata|batata|boniato/.test(id)) return 10;
  if (/pasta|espagu|macarr|fideo|quinoa/.test(id) || /arroz/.test(id) && id !== "arroz") return 12;
  if (id === "contramuslo") return 20;
  if (id === "arroz" || /atun|caballa|lonchas|ensalada|tomate|cherry|pepino|lentej|garban|alubia/.test(id)) return 1;
  return 6;
}
/* ---------- Tu fruta ----------
   En la compra marcas qué fruta has cogido (plátanos, kakis…). La «fruta» de las recetas pasa a ser esa:
   el plátano va pegado al entreno (antes o después), que es donde mejor viene su hidrato; las demás se turnan */
var FRUTAS = ["platano", "kaki", "manzana", "naranja", "pera", "kiwi"];
function frutasCompradas(lunes) {
  var st = S.compra[lunes] || {}, r = (st.frutas || []).filter(function (x) { return ALIMENTOS[x]; });
  var c = (st.cambio || {}).fruta;
  if (!r.length && c && c !== "-" && alimento(c).sec === "fruta") r = [c];
  return r;
}
function frutaDeCasa(m, lunes, i, dia, h, otra, P) {
  var fr = frutasCompradas(lunes); if (!fr.length) return;
  var gym = function (k) {
    if (!dia.gym) return false;
    if (k === "post" || P.junta === k) return true;
    var gap = minD(h.gym) - minD(h[k]); return gap > 0 && gap <= 180;
  };
  var resto = fr.filter(function (x) { return x !== "platano"; }), n = i;
  P.keys.forEach(function (k) {
    if (!m[k] || dia.hecho[k] || otra[k]) return;
    m[k].items.forEach(function (it) {
      if (it[0] !== "fruta") return;
      it[0] = fr.indexOf("platano") >= 0 && (gym(k) || !resto.length) ? "platano" : resto[n++ % resto.length];
    });
  });
}
/* ---------- Cierre del día: kcal, proteína y grasa en tu objetivo ----------
   Con lo que ya has comido fijo (hecho o de fuera), lo pendiente se ajusta con tres mandos:
   proteína (la carne o el pescado del plato y, si no llega, un batido de whey), grasa (el aceite)
   y kcal (el hidrato). Se repite hasta que los tres cuadran; todo redondeado a lo que se puede pesar. */
/* El aceite es el del spray: ~2 g por plato cocinado, contado tal cual. No se usa para cuadrar la grasa */
var SOLO_SPRAY = true;
/* Despensa: los huevos que te quedan hasta la próxima compra. Repartidos entre los días que faltan (el de la compra
   cuenta), el cuadre no pone más huevos por día de los que salen; el resto de la proteína, con lo demás */
function siguienteCompra(fecha) {
  var L = lunesDe(deIso(fecha));
  for (var w = 0; w < 3; w++) { var Lw = sumaDias(L, 7 * (w + 1)); if (S.semanas[Lw] || w === 0) { var c = infoCompra(Lw).compra; if (c >= fecha) return c; } }
  return sumaDias(fecha, 7);
}
function porDiaDespensa(id, fecha, sin) {
  var d = S.despensa && S.despensa[id];
  if (!d || !(d.n >= 0) || fecha < d.fecha || fecha > (d.hasta || siguienteCompra(d.fecha))) return delaCompra(id, fecha, sin);
  var hasta = d.hasta || siguienteCompra(d.fecha);
  var dias = Math.round((deIso(hasta) - deIso(d.fecha)) / 86400000) + 1;
  return { n: d.n, dias: Math.max(1, dias), d: Math.round((deIso(fecha) - deIso(d.fecha)) / 86400000) };
}
/* Lo que compraste para esa semana (se apunta al marcarlo en la lista) es lo que hay: el plan no gasta más */
function delaCompra(id, fecha, sin) {
  var L = lunesDe(deIso(fecha)), st = S.compra[L], sem = S.semanas[L];
  if (!st || !st.q || !(st.q[id] >= 0) || !st.ok[id] || !sem) return sin;
  var d0 = sumaDias(L, desdeDia(sem)); if (d0 > fecha) return sin;
  var i = Math.round((deIso(fecha) - deIso(L)) / 86400000);
  if (st.dia && st.dia[id]) return { fijo: st.dia[id][i] || 0 };
  return { n: st.q[id] + (+(st.tengo || {})[id] || 0), dias: 7 - desdeDia(sem), d: Math.round((deIso(fecha) - deIso(d0)) / 86400000) };
}
/* Al marcar algo como comprado se guarda cuánto pedía la lista: eso es lo que hay en casa para la semana */
/* «antes»: la lista tal como la veías al marcar (marcar cambia lo que hay en casa y con ello el plan) */
function fijarComprado(lunes, antes) {
  var st = S.compra[lunes]; if (!st) return;
  st.q = st.q || {};
  Object.keys(st.q).forEach(function (id) { if (!st.ok[id]) delete st.q[id]; });
  var c = {}; (antes || []).forEach(function (x) { c[x.id] = x.compra; });
  var nuevos = Object.keys(st.ok).filter(function (id) { return st.ok[id] && !(id in st.q) && id in c; });
  /* Huevos y claras: lo que el plan gasta cada día, tal cual salió en la lista (el cierre no pasa de ahí) */
  var porDia = nuevos.filter(function (id) { return id === "huevo" || id === "claras"; }), sem = S.semanas[lunes];
  if (porDia.length && sem) {
    st.dia = st.dia || {};
    var u = {}; porDia.forEach(function (id) { u[id] = [0, 0, 0, 0, 0, 0, 0]; });
    for (var i = desdeDia(sem); i < 7; i++) {
      var cd = comidasDia(lunes, i); if (!cd) break;
      cd.lista.forEach(function (x) { if (x.fuera || x.ref.otra) return; x.items.forEach(function (it) { if (u[it[0]]) u[it[0]][i] += it[1]; }); });
    }
    porDia.forEach(function (id) { st.dia[id] = u[id]; });
  }
  nuevos.forEach(function (id) { st.q[id] = c[id]; });
  if (st.dia) Object.keys(st.dia).forEach(function (id) { if (!(id in st.q)) delete st.dia[id]; });
}
/* Reparto entero por días: con 12 huevos para 7 días salen 1,2,1,2,2,2,2 (los 12), no 1 al día */
function repartoDia(n, dias, d, paso) {
  var u = Math.floor(n / paso + 1e-9);
  return (Math.floor(u * (d + 1) / dias + 1e-9) - Math.floor(u * d / dias + 1e-9)) * paso;
}
function huevosDelDia(fecha) { var x = porDiaDespensa("huevo", fecha, null); return !x ? 4 : x.fijo != null ? Math.min(4, Math.round(x.fijo)) : Math.min(4, repartoDia(x.n, x.dias, x.d, 1)); }
/* Claras: gramos al día que salen de lo que queda (de 25 en 25); null = sin límite */
function clarasDelDia(fecha) { var x = porDiaDespensa("claras", fecha, null); return !x ? null : x.fijo != null ? x.fijo : repartoDia(x.n, x.dias, x.d, 25); }
/* Tentempié de madrugada: algo sin cocinar con lo que tienes en casa, distinto cada día.
   Solo sacia y termina de rellenar; lo gordo va en el post-entreno y en la comida de casa */
/* Lo más que lleva el tentempié de cada cosa: un tentempié, no un plato */
var TOPE_NOCHE = { jamon_serrano: 60, jamon_york: 120, pavo_lonchas: 150, atun: 120, atun_aceite: 120, skyr: 250, yogur_prot: 250, kefir: 500, whey: 45, pan: 90, pan_centeno: 90 };
var TENTEMPIES = [
  { n: "Pan con pavo en lonchas", its: [["pan", 60, "c"], ["pavo_lonchas", 100, "p"]] },
  { n: "Skyr con fruta", its: [["skyr", 150, "p"], ["fruta", 1, "x", "noche"]] },
  { n: "Batido de whey y una pieza de fruta", its: [["whey", 30, "p"], ["fruta", 1, "x", "noche"]] },
  { n: "Pavo en lonchas y fruta", its: [["pavo_lonchas", 120, "p"], ["fruta", 1, "x", "noche"]] },
  { n: "Pan con atún", its: [["pan", 60, "c"], ["atun", 80, "p"]] },
  { n: "Yogur de proteína con fruta", its: [["yogur_prot", 250, "p"], ["fruta", 1, "x", "noche"]] },
  { n: "Kéfir con fruta", its: [["kefir", 250, "p"], ["fruta", 1, "x", "noche"]] },
  { n: "2 huevos cocidos con jamón", its: [["huevo", 2, "x", "noche"], ["jamon_serrano", 40, "p"]] },
  { n: "2 huevos cocidos con jamón york", its: [["huevo", 2, "x", "noche"], ["jamon_york", 80, "p"]] }
];
var CORTO_TENT = { skyr: "skyr", pavo_lonchas: "pavo en lonchas", pan: "pan", pan_centeno: "pan de centeno", atun: "atún", atun_aceite: "atún",
  yogur_prot: "yogur de proteína", kefir: "kéfir", jamon_serrano: "jamón", jamon_york: "jamón york", whey: "batido de whey", miel: "miel" };
function nombreTentempie(its) {
  var partes = [];
  its.forEach(function (it) {
    if (!(it[1] > 0) || it[0] === "spray") return;
    var a = alimento(it[0]), base = (a.n || it[0]).replace(/\s*\(.*?\)/g, "").toLowerCase(), t;
    if (it[0] === "huevo") t = it[1] === 1 ? "1 huevo cocido" : num(it[1]) + " huevos cocidos";
    else if (a.sec === "fruta") t = it[1] > 1 ? num(it[1]) + " " + (a.ul && a.ul[1] ? a.ul[1] : base + "s") : (a.ul && a.ul[0] ? a.ul[0] : base);
    else t = CORTO_TENT[it[0]] || base;
    if (partes.indexOf(t) < 0) partes.push(t);
  });
  if (!partes.length) return "Tentempié";
  var n = partes.length > 1 ? partes.slice(0, -1).join(", ") + " y " + partes[partes.length - 1] : partes[0];
  return n.charAt(0).toUpperCase() + n.slice(1);
}
/* Picoteo del día: lo apuntado fuera de las comidas ({n, mac, id, q, h, t}) */
function picoteoDe(dia) {
  var t = { k: 0, p: 0, c: 0, f: 0, al: 0 };
  ((dia && dia.pico) || []).forEach(function (x) {
    var m = x.mac || {}; t.k += +m.k || 0; t.p += +m.p || 0; t.c += +m.c || 0; t.f += +m.f || 0;
    if (x.id && ALIMENTOS[x.id]) t.al += (alimento(x.id).al || 0) * (+x.q || 0) * 7;
  });
  return t;
}
function tentempieNoche(lunes, i) {
  var d = disponibles(lunes), fr = frutasCompradas(lunes).length > 0;
  /* El atún: el que tengas (natural o en aceite); el pan, cualquiera */
  var tiene = function (id) {
    if (id === "fruta") return fr || d.fruta;
    if (id === "pan") return Object.keys(d).some(function (x) { return alimento(x).sec === "pan" && /^pan/.test(x) && x !== "pan_burger"; });
    if (id === "atun") return d.atun || d.atun_aceite;
    return !!d[id];
  };
  var ok = TENTEMPIES.filter(function (t) { return t.its.every(function (it) { return tiene(it[0]); }); });
  if (!ok.length) ok = [TENTEMPIES[1]];
  var t = ok[i % ok.length];
  return { n: t.n, its: t.its.map(function (it) { var id = it[0] === "atun" && !d.atun && d.atun_aceite ? "atun_aceite" : it[0]; return [id, it[1], it[2], it[3]]; }) };
}
/* Si el cierre ha quitado el whey, el skyr o el pavo, el nombre deja de nombrarlos */
function sinLoQueFalta(n, items) {
  function hay(ids) { return items.some(function (it) { return ids.indexOf(it[0]) >= 0 && it[1] > 0 && !it[3]; }); }
  [["whey", ["whey"]], ["skyr", ["skyr"]], ["pavo", ["pavo_lonchas", "pavo", "pavo_pic"]]].forEach(function (w) {
    if (hay(w[1])) return;
    var re = w[0];
    n = n.replace(new RegExp(",\\s*" + re + " y ", "i"), " y ").replace(new RegExp("\\b(de|con) " + re + ",\\s*", "i"), "$1 ").replace(new RegExp("\\b(de|con) " + re + " y ", "i"), "$1 ").replace(new RegExp("\\b" + re + " y ", "i"), "")
      .replace(new RegExp(" y " + re + "\\b", "i"), "").replace(new RegExp(",\\s*" + re + "\\b", "i"), "").replace(new RegExp("\\b(de|con) " + re + "\\b\\s*", "i"), "");
  });
  return n.replace(/\s+\+/, " +").replace(/\s+/g, " ").replace(/\s+,/g, ",").trim();
}
/* Ración mínima con sentido de lo que se suele quedar en migajas al cuadrar */
var MINIMO = { claras: 75, whey: 15, skyr: 100, pavo_lonchas: 40, yogur: 100, kefir: 100 };
var CIERRE = { huevosDia: 4, clarasDia: null, tolK: 20, tolC: 3, tolP: 3, tolF: 3, whey: "whey", wheyMax: 90, aceiteMax: 30, secos: "almendras", secosMax: 40, platoMax: 560, protMin: 100, protMax: 250 };
function esExtra(it) { return !!it[3]; }
/* Media ración de hidrato (≈ 23 g): ½ bolsita o vasito, ~35 g de pasta o arroz en seco, ~100 g de patata */
function minHidrato(id) {
  var a = alimento(id);
  if (a.u === "ud") return 0.5;
  return Math.max(25, Math.round(RACION_C / 2 / (a.m.c / 100 || 1) / 5) * 5);
}
/* De madrugada (00:00–05:59) el cuerpo tolera peor el hidrato y la grasa (Morris 2015, Scheer 2009) y una comida
   pequeña rinde y sienta mejor que una grande en el turno (Gupta 2019): poca cantidad de hidrato y casi sin aceite;
   lo demás va a la comida de antes del turno */
var NOCHE = { hc: 35, aceite: 5, prot: 40 };
function cerrarDia(m, dia, ext, otra, orden, h, lunes) {
  var deMadrugada = function (k) { return !!(h && h[k] && minD(h[k]) >= 1440); }, libreNoche = false;
  /* Tus tres números son fijos: proteína, grasa e hidrato (el que sale de tus kcal). Las kcal salen solas */
  var T = { k: +S.cfg.kcal || 0, p: +S.cfg.prot || 0, f: +S.cfg.grasa || 0 };
  if (!T.k || S.cfg.ajusteHC === false) return null;
  /* Platos de tanda con ración fija (burritos…): todos salen iguales, se comen tal cual y el resto del día se ajusta alrededor */
  var racion = function (k) { return !!(m[k] && m[k].ref && m[k].ref.racion && !dia.hecho[k] && !dia.fuera[k] && !(otra && otra[k])); };
  Object.keys(m).forEach(function (k) {
    if (!racion(k)) return;
    m[k].items = m[k].ref.ing.map(function (it) { return it.slice(); }).concat(m[k].items.filter(function (it) { return it[3]; }));
  });
  T.c = Math.max(0, Math.round((T.k - 4 * T.p - 9 * T.f) / 4));
  /* El alcohol (cerveza…) son kcal que no son ni proteína, ni hidrato, ni grasa (7 kcal/g):
     salen del hidrato y de la grasa que quedan, a partes según su peso en tus kcal; la proteína no se toca */
  var alK = 0;
  Object.keys(m).forEach(function (k) { if (m[k] && !(dia.fuera[k] && ext[k] && ext[k].mac)) m[k].items.forEach(function (it) { alK += (alimento(it[0]).al || 0) * it[1] * 7; }); });
  var PIC = picoteoDe(dia); alK += PIC.al;
  if (alK) {
    var kc = T.c * 4, kf = T.f * 9, sh = kc / (kc + kf || 1);
    T.c = Math.max(0, Math.round(T.c - alK * sh / 4)); T.f = Math.max(0, Math.round(T.f - alK * (1 - sh) / 9));
  }
  /* El picoteo (lo de entre horas) ya está comido: sale de lo que les toca a las comidas que quedan.
     Si trae más grasa o proteína de la que queda, lo que sobra sale del hidrato */
  if (PIC.k) {
    var exF = Math.max(0, PIC.f - T.f), exP = Math.max(0, PIC.p - T.p);
    T.p = Math.max(0, Math.round(T.p - PIC.p)); T.f = Math.max(0, Math.round(T.f - PIC.f));
    T.c = Math.max(0, Math.round(T.c - PIC.c - exF * 9 / 4 - exP)); T.pic = PIC;
  }
  /* Si lo ya comido (hecho o de fuera) se pasa de grasa, esa grasa ya no se puede quitar: sus kcal de más salen del hidrato
     que queda, para que el día no se dispare. La proteína sigue igual */
  var fijoF = 0;
  Object.keys(m).forEach(function (k) {
    if (!m[k] || !(dia.hecho[k] || dia.fuera[k] || (otra && otra[k]) || racion(k))) return;
    fijoF += (dia.fuera[k] && ext[k] && ext[k].mac ? ext[k].mac : sumaMacros(m[k].items)).f;
  });
  T.sobraF = 0;
  if (fijoF > T.f + CIERRE.tolF) { T.sobraF = Math.round(fijoF - T.f); T.c = Math.max(0, Math.round(T.c - T.sobraF * 9 / 4)); T.f = Math.round(fijoF); }
  T.al = alK; CIERRE.T = T;
  /* Batido: hasta 2 cacitos (60 g), y solo cuando con la comida no se llega: va el último.
     Lo que no llegue, el skyr del tupper de la noche (de tarrina en tarrina) */
  CIERRE.wheyMax = 60;
  var keys = (orden || Object.keys(m)).filter(function (k) { return m[k]; });
  var pend = keys.filter(function (k) { return !dia.hecho[k] && !dia.fuera[k] && !(otra && otra[k]) && !racion(k); });
  /* Aceite: solo el del spray, contado abajo; ni cucharadas ni chorros para cuadrar */
  if (SOLO_SPRAY) pend.forEach(function (k) {
    m[k].items = m[k].items.filter(function (it) { return (it[0] !== "aceite" && it[0] !== "spray") || it[3]; });
    /* El spray de la sartén sí cuenta, lo que es: ~2 g por plato cocinado. Fijo, no se usa para cuadrar */
    var ref = m[k].ref || {}, its = m[k].items, cocinado;
    if (k === "comida" || k === "cena") cocinado = !ref.sinAceite && its.some(function (it) { return it[2] === "p" && !it[3] && alimento(it[0]).est === "crudo"; });
    else cocinado = k === "desayuno" && its.some(function (it) { return it[0] === "huevo" || it[0] === "claras"; });
    if (cocinado) its.push(["spray", 2, "x"]);
  });
  if (!pend.length) return null;
  /* Pre-entreno ligero: con el gym a menos de 2 h y media, nada de grasas de relleno (crema de cacahuete, chocolate…)
     y como mucho ~350 kcal si falta 1 h o ~450 si faltan más. No crece al cuadrar: lo que no cabe va al resto del día */
  var preLig = {};
  pend.forEach(function (k) {
    if (!dia.gym || !h || !h.gym || !h[k] || deMadrugada(k)) return;
    var gap = minD(h.gym) - minD(h[k]); if (!(gap > 0 && gap <= PRE.min)) return;
    /* Lo que mejor funciona antes de pesas (ISSN 2017, ACSM 2016): hidrato fácil y algo de proteína, casi sin grasa
       ni fibra. Con 1 h: un plátano y un cacito de whey con agua (~210 kcal). Con más margen, además 2 tortitas de arroz con miel */
    var its = [["platano", 1, "c"], [CIERRE.whey, 25, "p"]];
    if (gap > 75) its.push(["tortitas_arroz", 20, "c"], ["miel", 10, "x"]);
    m[k].items = its;
    m[k].ref = Object.create(m[k].ref || {});
    m[k].ref.n = gap > 75 ? "Plátano, tortitas de arroz con miel y whey con agua" : "Plátano y batido de whey con agua";
    m[k].ref.ing = m[k].items; m[k].ref.pre = true; m[k].ref.sencillo = false; m[k].ref.racion = false;
    m[k].ref.pasos = ["Bate el cacito de whey con 250–300 ml de agua fría.", gap > 75 ? "Cómete el plátano y las tortitas con la miel, 1–2 h antes de entrenar." : "Cómete el plátano con el batido, una hora antes de entrenar."];
    preLig[k] = true;
  });
  var platos = pend.filter(function (k) { return k === "comida" || k === "cena"; }), platosTodos = platos;
  var esPre = function (k) { return !!(m[k].ref && m[k].ref.pre); };
  /* Suelo de hidrato: ningún plato pendiente con menos de media ración, venga de donde venga */
  pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[2] === "c" && !it[3] && it[1] < minHidrato(it[0])) it[1] = minHidrato(it[0]); }); });
  /* Y techo: nadie se come 600 g de patata en un plato, venga de la receta o del reparto */
  pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[2] === "c" && !it[3]) it[1] = Math.min(it[1], topeSencillo(it[0])); }); });
  /* …ni del tope de su receta (un bizcocho con 100 g de avena no hay quien se lo coma en un desayuno) */
  function topeReceta(k, id) { var r = m[k].ref; return r && r.max && r.max[id] != null ? r.max[id] : Infinity; }
  pend.forEach(function (k) { m[k].items.forEach(function (it) { it[1] = Math.min(it[1], topeReceta(k, it[0])); }); });
  /* Despensa: no más claras al día de las que te quedan (repartidas hasta la compra) */
  if (CIERRE.clarasDia != null) {
    var clRest = CIERRE.clarasDia;
    /* Lo que no hay de claras pasa a huevos en el mismo plato (lo mismo que haría el cuadre de la grasa), hasta los del día */
    var pCl = macros("claras", 1).p, pHu = macros("huevo", 1).p;
    pend.forEach(function (k) {
      var its = m[k].items, hv = null;
      its.forEach(function (it) { if (it[0] === "huevo" && !it[3]) hv = it; });
      its.forEach(function (it) {
        if (it[0] !== "claras" || it[3]) return;
        var quita = Math.max(0, it[1] - clRest); it[1] -= quita; clRest -= it[1];
        var n = Math.min(Math.round(quita * pCl / pHu), Math.min(4, CIERRE.huevosDia) - (hv ? hv[1] : 0));
        if (n > 0) { if (!hv) { hv = ["huevo", 0, "p"]; its.unshift(hv); } hv[1] += n; }
      });
    });
  }
  /* Madrugada (00:00–05:59): el tupper es la toma pequeña del día (NIOSH: comer poco de 00 a 06; Gupta 2019,
     Diabetologia 2024: comer de noche empeora la tolerancia a la glucosa). Proteína ~0,4 g/kg (≈40 g),
     media ración de hidrato como mucho, sin postre. Lo que sobra lo recoge el resto del día (la cena de las 20:00) */
  var capNoche = new Map(), libreProtNoche = false;
  /* …si queda otra comida que recoja lo que se le quita; si el tupper es lo único que queda, se come lo que haga falta */
  var otraAntes = pend.some(function (k) { return !deMadrugada(k) && (k === "comida" || k === "cena" || k === "post"); });
  if (otraAntes) pend.forEach(function (k) {
    if (!deMadrugada(k)) return;
    var its = m[k].items;
    var sk = its.filter(function (it) { return it[3] === "postre"; });
    if (sk.length) {
      m[k].items = its = its.filter(function (it) { return it[3] !== "postre"; });
      var dest = ["comida", "post", "desayuno"].filter(function (x) { return pend.indexOf(x) >= 0 && !deMadrugada(x); })[0];
      if (dest) sk.forEach(function (it) {
        var ya = m[dest].items.filter(function (x) { return x[0] === it[0] && x[3] === "postre"; })[0];
        if (ya) ya[1] = Math.min(TOPE_SENCILLO[it[0]] || Infinity, ya[1] + it[1]); else m[dest].items.push(it);
      });
    }
    its.forEach(function (it) {
      if (it[2] !== "c" || it[3]) return;
      var cg = macros(it[0], 1).c; if (!cg) return;
      it[1] = Math.min(it[1], Math.max(minHidrato(it[0]), alimento(it[0]).u === "ud" ? Math.round(NOCHE.hc / cg * 2) / 2 : Math.round(NOCHE.hc / cg / 5) * 5));
      capNoche.set(it, it[1]);
    });
    var ps = its.filter(function (it) { return it[2] === "p" && !it[3] && alimento(it[0]).u === "g"; });
    var pTot = 0; its.forEach(function (it) { pTot += macros(it[0], it[1]).p; });
    if (ps.length && pTot > NOCHE.prot) {
      var pPs = 0; ps.forEach(function (it) { pPs += macros(it[0], it[1]).p; });
      var f = Math.max(0, (pPs - (pTot - NOCHE.prot)) / pPs);
      ps.forEach(function (it) { it[1] = Math.max(80, Math.round(it[1] * f / 5) * 5); });
    }
    ps.forEach(function (it) { capNoche.set(it, it[1]); });
  });
  /* Si con lo ya comido más media ración por plato te pasas del hidrato del día, el suelo se quita */
  var fijoC = 0; keys.forEach(function (k) { if (pend.indexOf(k) < 0) fijoC += (dia.fuera[k] && ext[k] && ext[k].mac ? ext[k].mac : sumaMacros(m[k].items)).c; });
  var sueloC = 0; pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[2] === "c" && !it[3]) sueloC += macros(it[0], minHidrato(it[0])).c; }); });
  CIERRE.sinSuelo = fijoC + sueloC > T.c + CIERRE.tolC;
  /* Quien come más necesita platos más grandes: el tope de 450 g es para ~2.300 kcal */
  var maxPlato = Math.round(PLATO_MAX * Math.max(1, T.k / 2300));
  function tot() {
    var t = { k: 0, p: 0, c: 0, f: 0 };
    keys.forEach(function (k) {
      var mm = dia.fuera[k] && ext[k] && ext[k].mac ? ext[k].mac : sumaMacros(m[k].items);
      t.k += mm.k; t.p += mm.p; t.c += mm.c; t.f += mm.f;
    });
    return t;
  }
  function busca(ks, fn) { var r = []; ks.forEach(function (k) { m[k].items.forEach(function (it) { if (fn(it, k)) r.push({ it: it, k: k }); }); }); return r; }
  /* Hasta dónde puede crecer un alimento sin pasarse del plato ni de su tope */
  function maxDe(x) {
    if (x.it[0] === "claras" && CIERRE.clarasDia != null) return Math.min(x.it[1] > CIERRE.clarasDia ? x.it[1] : CIERRE.clarasDia, maxDe1(x));
    return maxDe1(x);
  }
  function maxDe1(x) {
    if (preLig[x.k]) return x.it[1];
    /* En el tentempié de madrugada la fruta puede ser doble: es lo que termina de rellenar el día */
    if (alimento(x.it[0]).sec === "fruta") return Math.max(x.it[1], Math.min(topeReceta(x.k, x.it[0]), deMadrugada(x.k) && !(m[x.k].ref && m[x.k].ref.tentempie) ? 1 : 2));
    /* Topes del tentempié, salvo que sea lo único que queda del día (comiste fuera): entonces llena lo que falte */
    if (deMadrugada(x.k) && otraAntes && TOPE_NOCHE[x.it[0]] && x.it[1] >= TOPE_NOCHE[x.it[0]]) return x.it[1];
    if (deMadrugada(x.k) && otraAntes && TOPE_NOCHE[x.it[0]]) return Math.min(TOPE_NOCHE[x.it[0]], maxDe0(x));
    if (capNoche.has(x.it) && !(x.it[2] === "p" ? libreProtNoche : libreNoche)) return Math.max(x.it[1], capNoche.get(x.it));
    if (deMadrugada(x.k) && !libreNoche && x.it[2] === "c" && !x.it[3]) {
      var cg = macros(x.it[0], 1).c, capN = cg ? Math.max(minHidrato(x.it[0]), NOCHE.hc / cg) : x.it[1];
      if (x.it[1] >= capN) return x.it[1];
      var md = maxDe0(x); return Math.min(md, capN);
    }
    return maxDe0(x);
  }
  function maxDe0(x) {
    var id = x.it[0], tope = Math.max(x.it[1], Math.min(topeReceta(x.k, id), x.it[2] === "p" && alimento(id).u === "g" ? Math.min(topeSencillo(id), CIERRE.protMax) : topeSencillo(id)));
    if (x.k !== "comida" && x.k !== "cena") return Math.max(x.it[1], tope);
    var sitio = maxPlato - pesoPlato(m[x.k].items), ph = pesoHecho([id, 1]);
    return Math.max(x.it[1], Math.min(tope, x.it[1] + (ph > 0 ? sitio / ph : 0)));
  }
  /* «Apretado»: lo ya comido (o lo de fuera) se come casi todo el día; lo que queda baja a media ración de hidrato
     y menos carne, y la proteína que falte la pone el batido (la que menos kcal y grasa trae por gramo) */
  var apretado = false;
  function minDe(x) {
    if (preLig[x.k]) return x.it[1];
    var a = alimento(x.it[0]);
    /* Lo que ya está en una ración mínima de verdad no baja de ahí (o se queda o se quita entero, abajo) */
    if (MINIMO[x.it[0]] && x.it[1] >= MINIMO[x.it[0]]) return Math.min(x.it[1], Math.max(MINIMO[x.it[0]], minDe0(x)));
    return minDe0(x);
  }
  function minDe0(x) {
    var a = alimento(x.it[0]);
    if (x.it[2] === "p") return a.u === "ud" ? 1 : Math.min(x.it[1], apretado ? 60 : x.k === "comida" || x.k === "cena" ? CIERRE.protMin : 60);
    /* Hidrato: nunca menos de media ración por comida, pase lo que pase. Lo demás (postre, extras) puede bajar a 0 */
    /* …salvo que lo ya comido traiga casi todo el hidrato del día: manda el total, no el plato */
    return x.it[2] === "c" && !x.it[3] && !CIERRE.sinSuelo ? Math.min(x.it[1], minHidrato(x.it[0])) : 0;
  }
  /* Reparte un cambio de «falta» unidades de macro (cual) entre los candidatos, respetando topes */
  function mover(cands, cual, falta) {
    for (var v = 0; v < 4 && Math.abs(falta) > 0.5; v++) {
      var vivos = cands.filter(function (x) { return falta > 0 ? x.it[1] < maxDe(x) - 1e-6 : x.it[1] > minDe(x) + 1e-6; });
      if (!vivos.length) break;
      var parte = falta / vivos.length;
      vivos.forEach(function (x) {
        var pg = macros(x.it[0], 1)[cual]; if (!pg) return;
        var nq = Math.max(minDe(x), Math.min(maxDe(x), x.it[1] + parte / pg));
        falta -= (nq - x.it[1]) * pg; x.it[1] = nq;
      });
    }
    return falta;
  }
  function batido() {
    var b = busca(pend, function (it, k) { return it[3] === "batido" && !preLig[k]; })[0] || busca(pend, function (it, k) { return it[0] === CIERRE.whey && !preLig[k]; })[0];
    if (b) return b;
    /* El batido va con el post-entreno si lo hay; si no, con la comida más ligera que quede */
    var k = ["post", "comida", "cena", "desayuno"].filter(function (x) { return pend.indexOf(x) >= 0 && !preLig[x]; })[0] || pend[0];
    var it = [CIERRE.whey, 0, "x", "batido"]; m[k].items.push(it);
    return { it: it, k: k };
  }
  function aceites() {
    /* Todos los platos que quedan llevan su mando de aceite; el de antes del gym, con poco (grasa = digestión lenta) */
    var r = [];
    if (SOLO_SPRAY) return r;
    platos.forEach(function (k) {
      /* Platos que no llevan aceite (burritos…): su grasa la ponen sus ingredientes; el resto del día compensa */
      if (m[k].ref && m[k].ref.sinAceite) return;
      var it = null; m[k].items.forEach(function (x) { if (x[0] === "aceite" && !x[3]) it = x; });
      if (!it) { it = ["aceite", 0, "x"]; var items = m[k].items, n = items.filter(function (x) { return !x[3]; }).length; items.splice(n, 0, it); }
      r.push({ it: it, k: k });
    });
    return r;
  }
  function huevosPorMagro(falta) {
    var hu = macros("huevo", 1);
    ["desayuno", "post", "cena", "comida"].forEach(function (k) {
      if (pend.indexOf(k) < 0 || falta < hu.f * 0.6) return;
      var its = m[k].items, hv = null;
      its.forEach(function (it) { if (it[0] === "huevo" && !it[3]) hv = it; });
      /* Solo claras por huevos: es el mismo plato. El pavo de unas tostadas con pavo no se cambia por huevos */
      its.filter(function (it) { return !it[3] && it[0] === "claras"; }).forEach(function (mg) {
        var mm = macros(mg[0], 1);
        while (falta >= hu.f * 0.6 && mg[1] > 0 && (hv ? hv[1] : 0) < Math.min(4, CIERRE.huevosDia)) {
          var quita = Math.min(mg[1], hu.p / mm.p);
          mg[1] -= quita;
          if (!hv) { hv = ["huevo", 0, "p"]; its.unshift(hv); }
          hv[1] += 1;
          falta -= hu.f - quita * mm.f;
        }
        /* Restos de nada (5 g de pavo) fuera */
        if (mg[1] > 0 && mg[1] < 20) { falta -= mg[1] * mm.f; mg[1] = 0; }
      });
    });
    /* Y la avena, con su cucharada de crema de cacahuete (hasta 15 g) */
    var cf = macros("cacahuete", 1).f;
    ["desayuno", "post"].forEach(function (k) {
      if (pend.indexOf(k) < 0 || falta < 1 || preLig[k]) return;
      var its = m[k].items;
      if (!its.some(function (it) { return it[0] === "avena" && !it[3]; })) return;
      var cc = null; its.forEach(function (it) { if (it[0] === "cacahuete" && !it[3]) cc = it; });
      if (!cc) { cc = ["cacahuete", 0, "x"]; its.push(cc); }
      var sube = Math.max(0, Math.min(15 - cc[1], falta / cf));
      cc[1] += sube; falta -= sube * cf;
    });
    return falta;
  }
  function protes() { return busca(platos, function (it) { return it[2] === "p" && !it[3] && alimento(it[0]).u === "g"; }); }
  function frutasPend() { return busca(pend, function (it) { return alimento(it[0]).sec === "fruta" && alimento(it[0]).u === "ud" && it[0] !== "limon"; }); }
  function hidratos(ks) { return busca(ks, function (it) { return it[2] === "c" && !it[3]; }); }
  function paso(rondear) {
    var t = tot();
    /* 1. Proteína: primero la del plato (las magras antes), luego el batido; si sobra, al revés */
    var dP = T.p - t.p;
    if (dP > 0.5) {
      var ps = protes().filter(function (x) { return !esPre(x.k); }).sort(function (a, b) { return kcalPorGramo(a.it[0]) - kcalPorGramo(b.it[0]); });
      var magras = ps.filter(function (x) { return magra(x.it[0]); });
      dP = mover(magras, "p", dP);
      /* La proteína grasa solo crece si queda sitio en la grasa del día; si no, claras, skyr o batido */
      var sitioF = T.f - tot().f;
      if (dP > 0.5 && sitioF > 2) { var grasas0 = ps.filter(function (x) { return !magra(x.it[0]); }); if (grasas0.length) { var pfm = Math.max.apply(null, grasas0.map(function (x) { return macros(x.it[0], 1).f / (macros(x.it[0], 1).p || 1); })); var dP0 = Math.min(dP, sitioF / pfm); dP = dP - dP0 + mover(grasas0, "p", dP0); } }
      if (dP > 0.5) dP = mover(busca(pend, function (it, k) { return k !== "comida" && k !== "cena" && it[2] === "p" && !it[3] && alimento(it[0]).u === "g" && it[0] !== CIERRE.whey; }), "p", dP);
      if (dP > 0.5) dP = mover(busca(pend, function (it) { return it[3] === "postre" && it[0] === "skyr"; }), "p", dP);
      if (dP > 0.5) { var b = batido(), pw = macros(CIERRE.whey, 1).p, b0 = b.it[1]; b.it[1] = Math.min(CIERRE.wheyMax, b.it[1] + dP / pw); dP -= (b.it[1] - b0) * pw; }
      /* Un batido no lleva más de 2 cacitos: si aún falta (días sin post-entreno), un segundo batido en otra comida */
      if (dP > 0.5) {
        var b2 = busca(pend, function (it) { return it[3] === "batido2"; })[0];
        if (!b2) {
          var kb2 = ["comida", "desayuno", "cena"].filter(function (x) { return pend.indexOf(x) >= 0 && x !== b.k && !deMadrugada(x) && !m[x].items.some(function (it) { return it[0] === CIERRE.whey; }); })[0];
          if (kb2) { var it2 = [CIERRE.whey, 0, "x", "batido2"]; m[kb2].items.push(it2); b2 = { it: it2, k: kb2 }; }
        }
        if (b2) b2.it[1] = Math.min(CIERRE.wheyMax, b2.it[1] + dP / macros(CIERRE.whey, 1).p);
      }
    } else if (dP < -0.5) {
      var bb = busca(pend, function (it, k) { return it[3] === "batido" && !preLig[k]; })[0] || busca(pend, function (it, k) { return it[0] === CIERRE.whey && !preLig[k]; })[0];
      if (bb) { var pw2 = macros(CIERRE.whey, 1).p, q0 = bb.it[1]; var nq0 = Math.max(0, q0 + dP / pw2); if (nq0 > 0 && nq0 < MINIMO.whey) nq0 = q0 >= MINIMO.whey ? MINIMO.whey : 0; bb.it[1] = nq0; dP -= (bb.it[1] - q0) * pw2; }
      if (dP < -0.5) dP = mover(busca(pend, function (it) { return it[3] === "postre" && it[0] === "skyr"; }).map(function (x) { return x; }), "p", dP);
      if (dP < -0.5) dP = mover(protes(), "p", dP);
      if (dP < -0.5) mover(busca(pend, function (it, k) { return k !== "comida" && k !== "cena" && it[2] === "p" && !it[3] && alimento(it[0]).u === "g"; }), "p", dP);
    }
    /* 2. Grasa, por orden: aceite en los platos, aceite en las tostadas y, si aun así falta, un puñado de almendras.
       Si sobra, se quita en orden inverso y, si ni con eso, baja la proteína grasa (la pone el batido) */
    t = tot(); var dF = T.f - t.f;
    /* Sin aceite para cuadrar: si falta grasa, huevos enteros en lugar de claras o pavo en lonchas (misma proteína) */
    if (SOLO_SPRAY && dF > 2) { huevosPorMagro(dF); t = tot(); dF = T.f - t.f; }
    if (Math.abs(dF) > 0.5) {
      var mandos = aceites().map(function (x) { return { it: x.it, max: preLig[x.k] ? x.it[1] : esPre(x.k) ? Math.max(x.it[1], 10) : deMadrugada(x.k) ? NOCHE.aceite : CIERRE.aceiteMax }; });
      /* Primero los platos que no van antes del gym */
      mandos.sort(function (a, b) { return a.max - b.max; }).reverse();
      if (!SOLO_SPRAY && pend.indexOf("desayuno") >= 0 && m.desayuno.items.some(function (it) { return alimento(it[0]).sec === "pan"; })) {
        var ad = null; m.desayuno.items.forEach(function (it) { if (it[0] === "aceite") ad = it; });
        if (!ad && dF > 0) { ad = ["aceite", 0, "x"]; m.desayuno.items.push(ad); }
        if (ad) mandos.push({ it: ad, max: 10 });
      }
      var fs = busca(pend, function (it) { return it[3] === "extra"; })[0];
      /* Con solo spray no se rellena con frutos secos: lo que falte de grasa lo pone el hidrato (al final del cierre) */
      if (!fs && dF > 0 && !SOLO_SPRAY) { var kf = ["post", "desayuno", "comida", "cena"].filter(function (x) { return pend.indexOf(x) >= 0; })[0]; if (kf) { var itf = [CIERRE.secos, 0, "x", "extra"]; m[kf].items.push(itf); fs = { it: itf }; } }
      if (fs) mandos.push({ it: fs.it, max: CIERRE.secosMax });
      var resto = dF;
      if (resto < 0) mandos.reverse();
      mandos.forEach(function (x) {
        if (Math.abs(resto) <= 0.5) return;
        var pf = macros(x.it[0], 1).f, nq = Math.max(0, Math.min(x.max, x.it[1] + resto / pf));
        resto -= (nq - x.it[1]) * pf; x.it[1] = nq;
      });
      if (resto < -0.5) resto = mover(protes().filter(function (x) { return !magra(x.it[0]); }), "f", resto);
      /* Y si aún sobra: un huevo menos (las claras ponen la proteína) y lo graso del desayuno o el post */
      if (resto < -0.5) resto = mover(busca(pend, function (it) { return it[2] === "p" && !it[3] && !magra(it[0]); }), "f", resto);
    }
    /* 3. Hidrato: el de lo pendiente (primero comida y cena; si no cabe, desayuno y post) */
    t = tot(); var dC = T.c - t.c;
    if (Math.abs(dC) > 0.5) {
      var hs = hidratos(platosTodos).filter(function (x) { return alimento(x.it[0]).u === "g"; });
      dC = mover(hs, "c", dC);
      if (Math.abs(dC) > 0.5) dC = mover(hidratos(pend).filter(function (x) { return alimento(x.it[0]).u === "g"; }), "c", dC);
      if (dC > 0.5 && maxPlato < CIERRE.platoMax * Math.max(1, T.k / 2300)) { maxPlato += 40; dC = mover(hs, "c", dC); }
      if (Math.abs(dC) > 0.5) dC = mover(hidratos(pend).filter(function (x) { return alimento(x.it[0]).u === "ud"; }), "c", dC);
      /* Y si aún falta: más fruta (un plátano más en el post o el desayuno), hasta 2 piezas */
      /* Sin fruta en lo que queda: una de postre (la que compraste; el plátano, si lo hay) */
      if (dC > 0.5 && !frutasPend().length) {
        var kfr = ["post", "comida", "desayuno", "cena"].filter(function (x) { return pend.indexOf(x) >= 0 && !deMadrugada(x); })[0];
        if (kfr) { var frs = frutasCompradas(lunes || "") || []; m[kfr].items.push([frs.indexOf("platano") >= 0 ? "platano" : frs[0] || "fruta", 0, "x", "postre"]); }
      }
      if (dC > 0.5) dC = mover(frutasPend(), "c", dC);
      /* Si ni así cabe, la comida de madrugada lleva el hidrato que haga falta: antes cuadrar el día que el horario */
      if (dC > 0.5 && !libreNoche && platos.some(deMadrugada)) { libreNoche = true; dC = mover(hs, "c", dC); }
      /* Aún sobra hidrato (lo de fuera ya lo traía): fuera fruta de postre, miel y extras, que no son el hidrato del plato */
      if (dC < -CIERRE.tolC) {
        apretado = true;
        busca(pend, function (it) { return it[2] === "x" && it[3] !== "batido" && macros(it[0], 1).c > 0 && macros(it[0], 1).p * 4 < macros(it[0], 1).k * 0.25; }).forEach(function (x) {
          if (dC >= -0.5) return;
          var cx = macros(x.it[0], x.it[1]).c, q0 = x.it[1];
          x.it[1] = cx <= -dC ? 0 : Math.max(0, x.it[1] * (1 + dC / cx));
          dC += (q0 - x.it[1]) * (cx / q0 || 0);
        });
      }
    }
  }
  for (var r = 0; r < 30; r++) {
    paso();
    var t = tot();
    if (Math.abs(T.c - t.c) <= 0.5 && Math.abs(T.p - t.p) <= 0.5 && Math.abs(T.f - t.f) <= 0.5) break;
  }
  /* Cantidades que nadie se pone: 25 g de claras, 5 g de whey, 50 g de skyr, 10 g de pavo en lonchas.
     O llegan a una ración mínima de verdad, o fuera (las claras sueltas, por un huevo más si cabe) */
  var limpio = false;
  pend.forEach(function (k) {
    var its = m[k].items, hv = null;
    its.forEach(function (it) { if (it[0] === "huevo" && !it[3]) hv = it; });
    its.forEach(function (it) {
      var mn = MINIMO[it[0]]; if (!mn || it[1] <= 0 || it[1] >= mn) return;
      if (it[0] === "claras" && hv && hv[1] < Math.min(4, CIERRE.huevosDia) && macros("claras", it[1]).p >= macros("huevo", 1).p * 0.6) { hv[1] += 1; it[1] = 0; }
      else it[1] = it[1] >= mn * 0.6 ? mn : 0;
      limpio = true;
    });
    m[k].items = its.filter(function (it) { return it[1] > 0; });
  });
  /* …y lo que eso mueva se vuelve a cuadrar con lo demás */
  if (limpio) for (var r3 = 0; r3 < 30; r3++) {
    paso();
    var t3 = tot();
    if (Math.abs(T.c - t3.c) <= 0.5 && Math.abs(T.p - t3.p) <= 0.5 && Math.abs(T.f - t3.f) <= 0.5) break;
  }
  /* La proteína manda: si con el tupper de madrugada recortado no se llega (has comido fuera…), ese tope se suelta */
  if (capNoche.size && T.p - tot().p > CIERRE.tolP) {
    libreProtNoche = true;
    for (var r1 = 0; r1 < 30; r1++) {
      paso();
      var t1 = tot();
      if (Math.abs(T.c - t1.c) <= 0.5 && Math.abs(T.p - t1.p) <= 0.5 && Math.abs(T.f - t1.f) <= 0.5) break;
    }
  }
  /* Sin aceite para cuadrar: si con la comida de verdad la grasa no llega (o se pasa), esas kcal las pone (o las quita) el hidrato.
     Sin rellenar con más frutos secos; la proteína no se toca y las kcal del día se mantienen */
  var gf = T.f - tot().f;
  if (SOLO_SPRAY && Math.abs(gf) > CIERRE.tolF) {
    T.ajusteF = -Math.round(gf); T.f = Math.round(T.f - gf); T.c = Math.max(0, Math.round(T.c + gf * 9 / 4));
    for (var r2 = 0; r2 < 30; r2++) {
      paso();
      var t2 = tot();
      if (Math.abs(T.c - t2.c) <= 0.5 && Math.abs(T.p - t2.p) <= 0.5 && Math.abs(T.f - t2.f) <= 0.5) break;
    }
  }
  /* Redondeo y última pasada: nada por debajo de su ración mínima. Si algo cambia, se vuelve a cuadrar (dos vueltas como mucho) */
  for (var vuelta = 0; vuelta < 3; vuelta++) {
    redondearCierre(m, pend, tot, T, function (it, k) { return maxDe({ it: it, k: k }); }, deMadrugada);
    var cambio = false;
    pend.forEach(function (k) {
      m[k].items.forEach(function (it) { var mn = MINIMO[it[0]]; if (mn && it[1] > 0 && it[1] < mn) { it[1] = it[1] >= mn * 0.6 ? mn : 0; cambio = true; } });
      m[k].items = m[k].items.filter(function (it) { return it[1] > 0; });
    });
    if (!cambio || vuelta === 2) break;
    for (var r4 = 0; r4 < 30; r4++) {
      paso();
      var t4 = tot();
      if (Math.abs(T.c - t4.c) <= 0.5 && Math.abs(T.p - t4.p) <= 0.5 && Math.abs(T.f - t4.f) <= 0.5) break;
    }
  }
  return tot();
}
/* A lo que se puede pesar: carne y pescado de 5 en 5 g, hidrato de 5 en 5, aceite de 1 en 1, batido de 5 en 5 g.
   Después, el último ajuste fino de kcal con el hidrato al gramo de 5 más cercano */
function redondearCierre(m, pend, tot, T, tope, deMadrugada) {
  deMadrugada = deMadrugada || function () { return false; };
  pend.forEach(function (k) {
    m[k].items = m[k].items.filter(function (it) {
      var a = alimento(it[0]);
      if (it[0] === "aceite" || it[0] === "spray") it[1] = Math.round(it[1]);
      else if (a.u === "ud") it[1] = it[0] === "huevo" ? Math.max(1, Math.round(it[1])) : Math.round(it[1] * 2) / 2;
      else it[1] = Math.round(it[1] / 5) * 5;
      return it[1] > 0;
    });
  });
  /* Cuánto hidrato pueden aún subir (o bajar) los que van al gramo */
  function holgura(hs, sube) {
    return hs.reduce(function (s, x) {
      var q = x.it[1], lim = sube ? tope(x.it, x.k) : CIERRE.sinSuelo ? 0 : minHidrato(x.it[0]);
      return s + Math.max(0, sube ? lim - q : q - lim) * macros(x.it[0], 1).c;
    }, 0);
  }
  /* Bolsita o vasito: de media en media. Se mueve media si lo que queda lo pueden cuadrar los del gramo */
  function ajusteUd(dK, hs) {
    var mejor = null;
    pend.forEach(function (k) { m[k].items.forEach(function (it) {
      var fruta = alimento(it[0]).sec === "fruta" && it[0] !== "limon";
      if (alimento(it[0]).u !== "ud" || !fruta && (it[2] !== "c" || it[3])) return;
      [0.5, -0.5].forEach(function (d) {
        var q = it[1] + d; if (q < (fruta || CIERRE.sinSuelo ? 0 : minHidrato(it[0])) || q > tope(it, k)) return;
        var r = dK - macros(it[0], d).c;
        /* Lo que quede tras mover la media: ¿lo cuadran los del gramo? Si sí, coste 0 */
        var cabe = Math.abs(r) - 2 <= holgura(hs, r > 0) + mielHolgura(r > 0);
        var coste = cabe ? 0 : Math.abs(r);
        if (!mejor || coste < mejor.c) mejor = { it: it, d: d, c: coste };
      });
    }); });
    if (!mejor || mejor.c >= Math.abs(dK)) return false;
    mejor.it[1] += mejor.d; return true;
  }
  /* Último gramo de hidrato: una cucharadita de miel en el skyr (o en el batido), hasta 20 g */
  var MIEL = 20;
  function sitioMiel() {
    var k = null; ["cena", "comida", "post", "desayuno"].forEach(function (x) { if (!k && pend.indexOf(x) >= 0 && m[x].items.some(function (it) { return it[0] === "skyr" || it[3] === "batido"; })) k = x; });
    return k;
  }
  function mielIt(crear) {
    var r = null; pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[0] === "miel" && (it[3] === "postre" || !r)) r = it; }); });
    if (!r && crear) { var k = sitioMiel(); if (k) { r = ["miel", 0, "x", "postre"]; m[k].items.push(r); } }
    return r;
  }
  function mielHolgura(sube) {
    var it = mielIt(false), q = it ? it[1] : 0;
    if (!it && !sitioMiel()) return 0;
    return (sube ? MIEL - q : q) * macros("miel", 1).c;
  }
  function miel(dK) {
    var it = mielIt(dK > 0); if (!it) return false;
    var nq = Math.max(0, Math.min(MIEL, it[1] + Math.round(dK / macros("miel", 5).c) * 5));
    if (nq === it[1]) return false;
    it[1] = nq; return true;
  }
  /* Ajuste fino: proteína con el batido o la carne, grasa con el aceite, kcal con el hidrato */
  for (var v = 0; v < 14; v++) {
    var t = tot(), cambio = false;
    var dP = T.p - t.p;
    if (Math.abs(dP) > 2) {
      var b = null; pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[3] === "batido" || it[0] === CIERRE.whey && !b) b = it; }); });
      if (!b && dP > 2) { var kb = ["post", "comida", "cena", "desayuno"].filter(function (x) { return pend.indexOf(x) >= 0; })[0]; if (kb) { b = [CIERRE.whey, 0, "x", "batido"]; m[kb].items.push(b); } }
      if (b && dP > 0 && b[1] + 5 > CIERRE.wheyMax) pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[3] === "batido2") b = it; }); });
      if (b && dP > 0 && b[1] + 5 <= CIERRE.wheyMax) { b[1] += 5; cambio = true; }
      else if (b && dP < 0 && b[1] >= 5) { b[1] -= 5; cambio = true; }
    }
    t = tot(); var dF = T.f - t.f;
    if (Math.abs(dF) >= 1) {
      /* El aceite de la comida de día antes que el de madrugada */
      var ac = null, acMax = CIERRE.aceiteMax;
      pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[0] === "aceite" && !it[3] && (!ac || !deMadrugada(k))) { ac = it; acMax = deMadrugada(k) ? Math.max(it[1], NOCHE.aceite) : CIERRE.aceiteMax; } }); });
      if (ac) { var nq = Math.max(0, Math.min(acMax, ac[1] + Math.round(dF))); if (nq !== ac[1]) { ac[1] = nq; cambio = true; } }
    }
    t = tot(); var dK = T.c - t.c;
    var hs = []; pend.forEach(function (k) { m[k].items.forEach(function (it) { if (it[2] === "c" && !it[3] && alimento(it[0]).u === "g") hs.push({ it: it, k: k }); }); });
    if (Math.abs(dK) > 2) {
      /* Hidrato: el que tenga sitio (subir) o el más grande (bajar), de 5 en 5 g */
      var suelo = function (id) { return CIERRE.sinSuelo ? 0 : minHidrato(id); };
      var hh = hs.filter(function (x) { return dK > 0 ? tope(x.it, x.k) >= x.it[1] + 5 : x.it[1] - 5 >= suelo(x.it[0]); }).sort(function (a, b) { return b.it[1] - a.it[1]; })[0];
      if (hh) {
        var k5 = macros(hh.it[0], 5).c, n = Math.round(dK / k5);
        if (dK > 0) n = Math.min(n, Math.floor((tope(hh.it, hh.k) - hh.it[1]) / 5));
        if (n) { var q1 = Math.max(suelo(hh.it[0]), hh.it[1] + n * 5); if (q1 !== hh.it[1]) { hh.it[1] = q1; cambio = true; } }
      }
      t = tot(); dK = T.c - t.c;
      if (!cambio && Math.abs(dK) > 2) cambio = ajusteUd(dK, hs) || miel(dK);
    }
    if (!cambio) break;
  }
  /* Un batido de menos de medio cacito no es un batido: su proteína pasa a la carne o el pescado de ese plato (o del otro) */
  pend.forEach(function (k) {
    m[k].items.forEach(function (b) {
      if (b[3] !== "batido" || b[1] <= 0 || b[1] >= 15) return;
      var pr = macros(b[0], b[1]).p, dest = null;
      /* Solo a una proteína magra, para no mover la grasa; si no hay, medio cacito */
      [k].concat(pend).forEach(function (kk) { if (!dest) m[kk].items.forEach(function (it) { if (!dest && it[2] === "p" && !it[3] && alimento(it[0]).u === "g" && magra(it[0])) dest = it; }); });
      if (!dest) pend.forEach(function (kk) { m[kk].items.forEach(function (it) { if (!dest && it[0] === "skyr") dest = it; }); });
      if (!dest) { b[1] = b[1] >= 10 ? 15 : 0; return; }
      dest[1] += Math.round(pr / macros(dest[0], 1).p / 5) * 5; b[1] = 0;
    });
  });
  pend.forEach(function (k) { m[k].items = m[k].items.filter(function (it) { return it[1] > 0; }); });
}
/* «Kéfir y mandarina»: el nombre de una comida a partir de lo que llevó */
function nombreDeLoComido(items) {
  var ns = [];
  items.forEach(function (it) {
    /* El título es el plato: ni aceite, ni lo que no tiene kcal (edulcorante, vainilla), ni el postre o el batido de aparte */
    if (it[0] === "aceite" || it[0] === "spray" || it[0] === "sal" || !alimento(it[0]).m.k) return;
    if ((it[3] === "postre" || it[3] === "batido") && items.some(function (x) { return !x[3] && x[0] !== "spray" && x[0] !== "aceite"; })) return;
    var n = alimento(it[0]).n.replace(/\s*\(.*?\)/g, "").trim();
    if (ns.indexOf(n) < 0) ns.push(n);
  });
  ns = ns.map(function (n, j) {
    /* Las marcas («Mahou Clásica») se quedan como están; lo demás, en minúscula salvo la primera */
    var marca = /\s[A-ZÁÉÍÓÚÑ]/.test(n);
    return j === 0 || marca ? n : n.charAt(0).toLowerCase() + n.slice(1);
  });
  if (!ns.length) return "Lo que comiste";
  return ns.length === 1 ? ns[0] : ns.slice(0, -1).join(", ") + " y " + ns[ns.length - 1];
}
function nombreSencillo(el) {
  var r = [el.c, el.v].filter(Boolean).map(function (x) { return nombreSimple(x).toLowerCase(); });
  return nombreSimple(el.p) + (r.length ? " con " + r.join(" y ") : "");
}
function conArticulo(id) {
  var n = nombreSimple(id).toLowerCase(), w = n.split(" ")[0];
  return (/as$/.test(w) ? "las " : /[oe]s$/.test(w) ? "los " : /a$/.test(w) ? "la " : "el ") + n;
}
function pasosSencillos(el, items) {
  var ac = 0; (items || []).forEach(function (it) { if (it[0] === "aceite") ac += it[1]; });
  var ids = [el.p, el.c, el.v].filter(Boolean);
  var orden = ids.slice().sort(function (a, b) { return minutosCoccion(b) - minutosCoccion(a); }), pasos = orden.map(coccion).filter(Boolean);
  if (ids.length > 1 && minutosCoccion(orden[0]) >= 8) pasos.unshift("Empieza por " + conArticulo(orden[0]) + ", que es lo que más tarda; mientras se hace, prepara lo demás.");
  var sinAc = magra(el.p) ? "Hoy sin aceite: la grasa del día ya la llevas. Sartén antiadherente o unas gotas de espray." : "Hoy sin aceite: " + conArticulo(el.p) + " ya trae su grasa. Si la sartén se pega, unas gotas o espray.";
  pasos.push("Al plato: " + (el.c ? conArticulo(el.c) + " de base, " + conArticulo(el.p) + " al lado" + (el.v ? " y " + conArticulo(el.v) : "") : conArticulo(el.p) + (el.v ? " con " + conArticulo(el.v) : "")) + ". " + (ac ? "El aceite que no hayas usado en la sartén, en crudo por encima (" + (ac >= 10 ? "10 g es una cucharada sopera" : "5 g es una cucharadita") + ")." : sinAc) + " Sal y especias a tu gusto.");
  pasos.push(el.c && alimento(el.c).u === "g" && alimento(el.c).est === "crudo" ? "Los pesos son en crudo (pasta y arroz suelto, en seco)." : "Los pesos son en crudo.");
  return SOLO_SPRAY ? pasos.map(sinAceiteTxt) : pasos;
}
/* El aceite, en spray: los pasos no hablan de cucharadas ni de chorros */
function sinAceiteTxt(x) {
  return x.replace(/Hoy sin aceite:[^.]*\.[^.]*\./, "Aceite: solo un poco de spray para que no se pegue (ya está contado).")
    .replace(/[^.]*El aceite que no hayas usado[^.]*\./, "")
    .replace(/unas gotas del aceite/g, "un poco de spray")
    .replace(/Sartén con el aceite/g, "Sartén con un poco de spray")
    .replace(/, orégano y el aceite/g, " y orégano").replace(/, el aceite y /g, " y ").replace(/ y el aceite\./g, ".")
    .replace(/\s+$/, "");
}
var CORTO = { atun: "Atún", atun_aceite: "Atún en aceite", arroz: "Arroz", ensalada: "Ensalada", lentejas: "Lentejas", garbanzos: "Garbanzos", alubias: "Alubias", huevo: "Huevos",
  lomo: "Lomo de cerdo", pollo: "Pollo", pavo: "Pechuga de pavo", pavo_pic: "Pavo picado", ternera_pic: "Carne picada", ternera: "Ternera", merluza: "Merluza", salmon: "Salmón",
  pavo_lonchas: "Pavo en lonchas", arroz_vasito: "Arroz (vasito)", aceite: "Aceite de oliva", patata: "Patata", batata: "Batata", pan: "Pan integral", pan_barra: "Pan", champi: "Champiñones", judias: "Judías verdes", verdura_cong: "Verdura congelada" };
function nombreSimple(id) {
  if (CORTO[id]) return CORTO[id];
  var n = alimento(id).n.replace(/\s*\(.*?\)/g, "").replace(/^Lomos de /, "").replace(/ sin espinas| en lata| al natural| cocidas?| ultracongelad[oa]s?| o mezcla de ensalada/g, "");
  return n.charAt(0).toUpperCase() + n.slice(1);
}
/* Topes de un plato normal: nadie se come 700 g de lentejas ni 6 huevos en una cena */
var TOPE_SENCILLO = { huevo: 4, skyr: 250, claras: 350, whey: 60, pan_centeno: 150, arroz: 2, patata: 400, batata: 350, lentejas: 250, garbanzos: 250, alubias: 250 };
function topeSencillo(id) {
  if (TOPE_SENCILLO[id] != null) return TOPE_SENCILLO[id];
  var a = alimento(id); if (a.u === "ud") return 3;
  /* Proteína grasa (picada al 20 %, salmón): ración normal, que la grasa no se coma el hidrato */
  if (tipoSencillo(id) === "p" && a.m.f / a.m.p > 0.5) return 200;
  if (a.sc) return a.sc.max;
  return tipoSencillo(id) === "p" ? 300 : a.m.k > 250 ? 150 : 400;
}
function redondeoSencillo(id, q) {
  var a = alimento(id);
  if (a.u === "ud") return Math.max(id === "huevo" ? 2 : 0.5, Math.round(q * (id === "arroz" ? 2 : 1)) / (id === "arroz" ? 2 : 1));
  /* El pan va en rebanadas enteras: las de tu pan (Ajustes) o de 30 g */
  if (a.sec === "pan" && !/tortitas|biscotes|pan_burger|pita|tortilla/.test(id)) {
    var rb = id === (S.cfg.pan || "pan") ? +S.cfg.rebanada || 30 : 30;
    return Math.max(rb, Math.round(q / rb) * rb);
  }
  var paso = a.m.k > 250 ? 10 : 25, min = tipoSencillo(id) === "p" ? 100 : paso * 2;
  return Math.max(min, Math.round(q / paso) * paso);
}
/* Gramos directos: el hidrato cubre el hidrato que falta y la proteína la proteína que falta, contando
   lo que aporta cada uno al otro (las lentejas también dan proteína). Dos pasadas bastan. */
var PLATO_MAX = 450;
/* Peso de una unidad: huevo ~60 g, bolsita de arroz ~167 g (1 kg en 6) */
function pesoUnidad(id) { var a = alimento(id); if (a.u !== "ud") return 1; if (id === "huevo") return 60; if (a.pack && a.pack.q && /kg/.test(a.pack.n)) return 1000 / a.pack.q; return a.peso || 100; }
/* kcal por gramo ya hecho: lo que llena el plato */
function kcalPorGramo(id) { return macros(id, 1).k / Math.max(0.01, pesoHecho([id, 1])); }
function pesoPlato(items) { var t = 0; items.forEach(function (it) { if (!it[3]) t += pesoHecho(it); }); return t; }
/* Lo que pesa ya hecho (aprox.): carne y pescado pierden ~25 % de agua, la patata al horno ~25 %,
   la pasta y el arroz en seco ganan agua (x2,2–2,8), la verdura salteada pierde ~20 % */
function pesoHecho(it) {
  var id = it[0], a = alimento(id), q = it[1] * pesoUnidad(id), f = COCIDO[id];
  if (f) return q * f;
  if (id === "aceite") return q;
  var t = tipoSencillo(id);
  if (t === "p") return a.sec === "latas" || /lonchas/.test(id) ? q : q * 0.75;
  if (/patata|batata/.test(id)) return q * 0.75;
  if (t === "v" && !/ensalada|tomate|pepino|lechuga/.test(id)) return q * 0.8;
  return q;
}
/* Raciones del plan del vecino: 200 g de carne o pescado y 1 bolsita de arroz (~47 g de hidrato) o 200 g
   de patata. El hidrato se mueve de media en media ración (½, 1, 1½) para cuadrar el día. */
var RACION_C = 47;
function racionProt(id) {
  if (id === "huevo") return 3;
  if (alimento(id).sec === "latas" || /lonchas/.test(id)) return 150;
  /* Picada normal (~20 % de grasa): 150 g ya dan sus 27 g de proteína y 30 de grasa */
  if (/pic|mixta|hamburg/.test(id) && alimento(id).m.f >= 12) return 150;
  return 200;
}
function repartoSencillo(el, obj, fij, postres) {
  var mp = macros(el.p, 1), mc = macros(el.c, 1);
  var qp = racionProt(el.p);
  /* Antes del gym, la proteína justa (tope de la ISSN por toma) */
  if (obj.pre && mp.p) qp = Math.min(qp, redondeoSencillo(el.p, topeProtPre() / mp.p));
  var items = [[el.p, qp, "p"]];
  for (var id in fij) if (id !== "aceite") items.push([id, fij[id], id === el.v ? "v" : "x"]);
  /* El aceite, solo lo que quepa en la grasa que toca: con salmón o picada ya va servida y sobra el chorro */
  var ac = fij.aceite <= 5 ? 5 : 10;
  if (obj.f != null) ac = Math.max(0, Math.min(ac, Math.floor((obj.f - sumaMacros(items).f) / 5) * 5));
  if (ac) items.push(["aceite", ac, "x"]);
  /* Raciones de hidrato que caben en las kcal que tocan, redondeadas a media */
  var kResto = (obj.k || 0) - sumaMacros(items).k, r = mc.k && mc.c ? kResto / mc.k * mc.c / RACION_C : 1;
  r = Math.max(0.5, Math.min(1.5, Math.round(r * 2) / 2));
  var qc = r * RACION_C / (mc.c || RACION_C);
  qc = Math.min(topeSencillo(el.c), alimento(el.c).u === "ud" ? Math.round(qc * 2) / 2 : Math.max(25, Math.round(qc / (mc.k > 250 ? 5 : 25)) * (mc.k > 250 ? 5 : 25)));
  items.splice(1, 0, [el.c, qc, "c"]);
  return items;
}
function platoSencillo(meal, lunes, i, k, dia, hrs) {
  var postres = meal.items.filter(function (it) { return it[3] === "postre"; });
  var obj = sumaMacros(meal.items.filter(function (it) { return it[3] !== "postre"; }));
  var gap = dia.gym && hrs.gym ? minD(hrs.gym) - minD(hrs[k]) : -1, pre = gap > 0 && gap <= PRE.min;
  if (pre) { obj.p = Math.min(obj.p, topeProtPre()); obj.f = Math.min(obj.f, PRE.grasa); obj.pre = true; }
  var el = eleccionSencilla(lunes, i, k), ids = [el.p, el.c], fij = { aceite: pre ? 5 : 10 };
  if (el.v) { ids.push(el.v); fij[el.v] = 150; }
  ids.push("aceite");
  /* Lo que cabe en un plato normal: ~450 g ya hecho y el ~38 % de
     las kcal del día contando el postre. La gente come un peso de comida bastante constante (Rolls 2009);
     lo que cambia las kcal es la densidad, no el tamaño del plato. */
  var kPost = sumaMacros(postres).k, kTope = S.cfg.kcal ? S.cfg.kcal * TOPE_COMIDA - kPost : Infinity;
  if (obj.k > kTope) { var f0 = kTope / obj.k; obj.c *= f0; obj.k = kTope; }
  var items = repartoSencillo(el, obj, fij, postres);
  if (pesoPlato(items) > PLATO_MAX) {
    /* Primero menos verdura; luego, si el hidrato lo eligió la app, uno más denso (arroz, pasta) */
    if (el.v) { fij[el.v] = 100; items = repartoSencillo(el, obj, fij, postres); }
    if (pesoPlato(items) > PLATO_MAX && el.autoC) {
      /* El menos denso que quepa; el pan nunca por cambio automático (150 g de pan por comida no es un plato) */
      var k0 = kcalPorGramo(el.c), densos = el.A.c.filter(function (c) { return c !== el.c && kcalPorGramo(c) > k0 && alimento(c).sec !== "pan"; })
        .sort(function (a, b) { return (alimento(a).sec === "pan") - (alimento(b).sec === "pan") || kcalPorGramo(a) - kcalPorGramo(b); });
      var mejor = null;
      for (var d = 0; d < densos.length; d++) {
        var its = repartoSencillo({ p: el.p, c: densos[d], v: el.v }, obj, fij, postres);
        if (pesoPlato(its) <= PLATO_MAX) { items = its; el.c = densos[d]; mejor = 1; break; }
        if (!mejor || pesoPlato(its) < pesoPlato(mejor[0])) mejor = [its, densos[d]];
      }
      if (mejor && mejor !== 1 && pesoPlato(mejor[0]) < pesoPlato(items)) { items = mejor[0]; el.c = mejor[1]; }
    }
    /* Y si aun así no cabe, el hidrato baja hasta que quepa: mejor algo menos de kcal que un plato de 1 kg */
    var ic = items[1], sobra = pesoPlato(items) - PLATO_MAX;
    if (sobra > 0) { var pu = pesoHecho([ic[0], 1]); ic[1] = Math.max(alimento(ic[0]).u === "ud" ? 0.5 : 30, redondeoSencillo(ic[0], ic[1] - sobra / pu)); }
  }
  meal.items = items.concat(postres);
  var n = nombreSencillo(el);
  var pasos = pasosSencillos(el, meal.items);
  meal.ref = { id: "sencillo", n: n, sencillo: true, el: el, pre: pre, ing: meal.items, pasos: pasos, min: 25, taper: true };
}

/* ---------- Lo que de verdad has comprado ---------- */
/* Gramos del sustituto que dan lo mismo que el original: proteína si era la proteína del plato,
   hidrato si era el hidrato; lo demás, los mismos gramos (o las mismas kcal si cambia la unidad) */
function panDeCasa(items) {
  var id = S.cfg.pan || "pan", g = +S.cfg.rebanada || 30;
  if (id === "pan" && g === 30) return;
  items.forEach(function (it) { if (it[0] === "pan") { it[0] = id; it[1] = Math.max(1, Math.round(it[1] / 30)) * g; } });
}
function rebanadas(id, q) {
  var a = alimento(id); if (a.sec !== "pan" || a.u !== "g" || /tortitas|biscotes|pan_burger|pita|tortilla/.test(id)) return 0;
  var g = id === (S.cfg.pan || "pan") ? +S.cfg.rebanada || 30 : 30, n = Math.round(q / g);
  return n >= 1 && Math.abs(q / g - n) < 0.25 ? n : 0;
}
function cantidadEquivalente(de, a, q, rol) {
  var m0 = macros(de, 1), m1 = macros(a, 1), r = rol === "p" ? "p" : rol === "c" ? "c" : null, n;
  if (r && m0[r] > 0 && m1[r] > 0) n = q * m0[r] / m1[r];
  else if (alimento(de).u === alimento(a).u) n = q;
  else n = m1.k > 0 ? q * m0.k / m1.k : q;
  return alimento(a).u === "ud" ? Math.max(0.5, Math.round(n * 2) / 2) : Math.max(10, Math.round(n / 10) * 10);
}
function aplicarCambios(meal, cambio) {
  var falta = [], subs = [];
  meal.items = meal.items.filter(function (it) {
    var c = cambio[it[0]];
    if (!c) return true;
    if (c === "-") { if (it[2] === "p" || it[2] === "c") { falta.push(it[0]); return true; } return false; }
    /* Recetas cuya base no admite cambio (la pizza de pollo no sale con pavo en lonchas): falta, como si no lo hubieras cogido */
    if (meal.ref && meal.ref.fijo && meal.ref.fijo.indexOf(it[0]) >= 0) { falta.push(it[0]); return true; }
    var q = cantidadEquivalente(it[0], c, it[1], it[2]);
    it[0] = c; it[1] = q; if (subs.indexOf(c) < 0 && it[3] !== "postre") subs.push(c);
    return true;
  });
  /* El mismo ingrediente dos veces (p. ej. ya llevaba pavo): se juntan */
  var vistos = {};
  meal.items = meal.items.filter(function (it) {
    var k = it[0] + "|" + it[2] + "|" + (it[3] || "");
    if (vistos[k]) { vistos[k][1] += it[1]; return false; }
    vistos[k] = it; return true;
  });
  if (falta.length) meal.falta = falta;
  return subs;
}
/* Qué tienes para cocinar esta semana: lo marcado en la lista, lo que ya tenías, lo cogido en su lugar y la despensa */
function disponibles(lunes) {
  var st = S.compra[lunes] || {}, d = {};
  for (var id in st.ok || {}) if (st.ok[id] && id.indexOf("e:") !== 0) d[id] = 1;
  for (var t in st.tengo || {}) if (st.tengo[t] > 0) d[t] = 1;
  (st.frutas || []).forEach(function (x) { d[x] = 1; });
  var c = st.cambio || {};
  for (var x in c) { if (c[x] !== "-") d[c[x]] = 1; else delete d[x]; }
  return d;
}
function platoPosible(p, disp) {
  return p.ing.every(function (it) { var a = alimento(it[0]); return a.desp || disp[it[0]] || it[0] === "aceite" || it[0] === "fruta"; });
}
/* Cambia los platos a los que les falta lo principal por otros que se puedan hacer con lo que tienes.
   Devuelve [{d, k, antes, ahora}] (ahora = null si no hay ninguno posible) */
function reajustarConCompra(lunes) {
  var sem = S.semanas[lunes]; if (!sem) return [];
  var disp = disponibles(lunes), hechos = [], usados = {};
  sem.dias.forEach(function (d) { usados[d.comida] = (usados[d.comida] || 0) + 1; usados[d.cena] = (usados[d.cena] || 0) + 1; });
  var veto = {}; (S.veto || []).forEach(function (v) { veto[v] = 1; });
  var hoyI = iso(new Date()), usoProt = {};
  for (var j = desdeDia(sem); j < 7; j++) comidasDia(lunes, j).lista.forEach(function (x) { x.items.forEach(function (it) { if (it[2] === "p") usoProt[it[0]] = (usoProt[it[0]] || 0) + 1; }); });
  for (var i = desdeDia(sem); i < 7; i++) {
    var dia = sem.dias[i];
    if (sumaDias(lunes, i) < hoyI) continue;
    var cd = comidasDia(lunes, i);
    cd.lista.forEach(function (x) {
      if ((x.key !== "comida" && x.key !== "cena") || !x.falta || x.hecho || x.fuera) return;
      var trabajo = comeEnTrabajo(dia.t, x.key, !!dia.gym), antes = x.ref;
      var cands = PLATOS.filter(function (p) { return !veto[p.id] && !p.burrito && p.id !== antes.id && (!trabajo || p.taper) && platoPosible(p, disp); });
      /* Mejor uno que ya esté en la semana con la misma tanda (se cocina junto) o que no se repita mucho */
      /* Mejor un plato que no se repita y cuya proteína no salga ya mucho en la semana (lo comprado tiene un límite) */
      function carga(p) { var n = 0; p.ing.forEach(function (it) { if (it[2] === "p") n += usoProt[it[0]] || 0; }); return n; }
      cands.sort(function (a, b) { return (usados[a.id] || 0) - (usados[b.id] || 0) || carga(a) - carga(b) || (b.batch ? 1 : 0) - (a.batch ? 1 : 0); });
      var nuevo = cands[0] || null;
      if (nuevo) { dia[x.key] = nuevo.id; usados[nuevo.id] = (usados[nuevo.id] || 0) + 1; nuevo.ing.forEach(function (it) { if (it[2] === "p") usoProt[it[0]] = (usoProt[it[0]] || 0) + 1; }); }
      hechos.push({ d: i, k: x.key, antes: antes.n, ahora: nuevo ? nuevo.n : null, falta: x.falta });
    });
  }
  return hechos;
}

/* ---------- Tanda de cocina ---------- */
function infoCompra(lunes) {
  /* La compra y la tanda de la semana W se hacen al final de la semana anterior,
     con el turno que tengas esa semana. */
  var prevL = sumaDias(lunes, -7), prev = S.semanas[prevL];
  var t = prev ? turnoPrincipal(prev) : (S.cal[prevL] || null);
  if (!t || t === "l") t = turnoPrincipal(S.semanas[lunes]) || "m";
  var cf = S.cfg.compra[t] || COMPRA_DEF.m, sem = S.semanas[lunes];
  /* Semana empezada a medias: la compra y la tanda son ese mismo día, para lo que queda */
  if (desdeDia(sem) > 0) { var hoy = sumaDias(lunes, sem.desde); return { turno: t, compra: hoy, compraHora: "en cuanto puedas", prep: hoy, prepHora: "en cuanto puedas" }; }
  return {
    turno: t,
    compra: sumaDias(prevL, cf.compraDia), compraHora: cf.compraHora,
    prep: sumaDias(prevL, cf.prepDia), prepHora: cf.prepHora
  };
}
/* Primer día que cuenta: si la semana se planificó ya empezada, los días anteriores no se compran ni se cocinan */
function desdeDia(sem) { return sem && sem.desde ? sem.desde : 0; }
function turnoPrincipal(sem) {
  if (!sem) return null;
  var c = {}; sem.dias.forEach(function (d) { if (d.t !== "l") c[d.t] = (c[d.t] || 0) + 1; });
  var best = null; for (var t in c) if (!best || c[t] > c[best]) best = t;
  return best;
}

function tandaSemana(lunes) {
  var sem = S.semanas[lunes]; if (!sem) return null;
  var info = infoCompra(lunes);
  var lotes = {};
  for (var i = desdeDia(sem); i < 7; i++) {
    var cd = comidasDia(lunes, i);
    ["comida", "cena"].forEach(function (k) {
      var x = null; cd.lista.forEach(function (y) { if (y.key === k) x = y; });
      if (!x.ref.batch || x.fuera) return;
      var L = lotes[x.ref.id] = lotes[x.ref.id] || { p: x.ref, raciones: [], items: {} };
      var fecha = sumaDias(lunes, i);
      var diasDesde = Math.round((deIso(fecha) - deIso(info.prep)) / 86400000);
      L.raciones.push({ d: i, fecha: fecha, comida: k, donde: diasDesde <= 3 ? "nevera" : "congelador" });
      x.items.forEach(function (it) { if (it[3]) return; L.items[it[0]] = (L.items[it[0]] || 0) + it[1]; });
    });
  }
  var arr = []; for (var id in lotes) arr.push(lotes[id]);
  return { info: info, lotes: arr };
}

/* Qué hay que sacar del congelador esta noche (para mañana) */
function sacarCongelador(hoy) {
  var man = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 1);
  var L = lunesDe(man), i = idxDia(man), t = tandaSemana(L);
  if (!t) return [];
  var r = [];
  t.lotes.forEach(function (l) { l.raciones.forEach(function (x) { if (x.d === i && x.donde === "congelador") r.push({ p: l.p, comida: x.comida }); }); });
  return r;
}

/* ¿Toca planificar la semana que viene? */
function proximaPendiente(ahora) {
  var L = lunesDe(ahora), sig = sumaDias(L, 7);
  if (S.semanas[sig]) return null;
  var desde = deIso(sumaDias(L, S.cfg.planDia));
  var mm = minutos(S.cfg.planHora);
  desde.setHours(Math.floor(mm / 60), mm % 60, 0, 0);
  return ahora >= desde ? sig : null;
}

/* ---------- Formatos ---------- */
function num(x, dec) { var f = Math.pow(10, dec || 0); return (Math.round(x * f) / f).toLocaleString("es-ES"); }
function cantidad(id, q) {
  var a = alimento(id);
  if (a.u === "ud") {
    var ent = Math.floor(q + 1e-9), fr = q - ent, s;
    if (Math.abs(fr - 0.5) < 0.01) s = (ent ? ent + "½" : "½");
    else s = num(q, 1);
    var pl = q > 1 ? (a.ul ? a.ul[1] : "uds") : (a.ul ? a.ul[0] : "ud");
    return s + " " + pl;
  }
  if (q >= 1000) return num(q / 1000, 2) + " kg";
  /* La proteína en polvo, en cacitos de 30 g */
  if (id === "whey" && q >= 15) { var cz = Math.round(q / 15) / 2; return num(q, 0) + " g (" + (cz % 1 ? (Math.floor(cz) || "") + "½" : cz) + (cz > 1 ? " cacitos)" : " cacito)"); }
  var rb = rebanadas(id, q);
  return num(q, 0) + " g" + (rb ? " (" + rb + (rb > 1 ? " rebanadas)" : " rebanada)") : "");
}

/* ---------- Progreso y racha ---------- */
function diaCompleto(fecha) {
  var d = deIso(fecha), sem = S.semanas[lunesDe(d)];
  if (!sem) return false;
  var dia = sem.dias[idxDia(d)];
  /* Para la racha basta con 3 de 4: olvidar marcar una no la rompe */
  return hechasDia(fecha) >= Math.max(2, totalDia(fecha) - 1);
}
/* Cuántas comidas tiene un día: 4 con gym, 3 sin gym (o si la comida hace de post-entreno) */
function totalDia(fecha) { var d = deIso(fecha); return clavesDia(lunesDe(d), idxDia(d)).length; }
function hechasDia(fecha) {
  var d = deIso(fecha), sem = S.semanas[lunesDe(d)];
  if (!sem) return 0;
  var dia = sem.dias[idxDia(d)], n = 0;
  var pasado = fecha < iso(diaActivo());
  clavesDia(lunesDe(d), idxDia(d)).forEach(function (k) { if (dia.hecho[k] || (pasado && dia.fuera[k])) n++; });
  return n;
}
/* Días completos seguidos, contando hoy si ya está completo (si no, desde ayer) */
function racha(hoyIso) {
  var f = diaCompleto(hoyIso) ? hoyIso : sumaDias(hoyIso, -1), n = 0;
  while (n < 400 && diaCompleto(f)) { n++; f = sumaDias(f, -1); }
  return n;
}

/* ---------- Peso: media de 7 días y ritmo ----------
   El dato de un día no dice nada (agua, sal, hidrato); la media de 7 días sí (Helms 2014: 0,5–1 % del peso por semana).
   Se compara tu media de ahora con la de hace 14 días. Si en 2 semanas no se mueve, o baja más del 1 % semanal,
   te propone ±100 kcal, siempre del hidrato. Los 14 días de espera y los 100 kcal son práctica habitual de
   entrenadores, no cifra de una guía */
function apuntarPeso(fecha, kg) {
  kg = +String(kg).replace(",", ".");
  if (!(kg > 30 && kg < 300)) return false;
  S.pesos = S.pesos || {}; S.pesos[fecha] = Math.round(kg * 10) / 10;
  var t = tendenciaPeso(); if (t && t.media7) S.cfg.peso = Math.round(t.media7 * 10) / 10;
  return true;
}
function mediaPeso(hasta, dias) {
  var P = S.pesos || {}, s = 0, n = 0;
  for (var k = 0; k < dias; k++) { var f = sumaDias(hasta, -k); if (P[f]) { s += P[f]; n++; } }
  return n ? { m: s / n, n: n } : null;
}
function tendenciaPeso() {
  var P = S.pesos || {}, fechas = Object.keys(P).sort(); if (!fechas.length) return null;
  var hoy = iso(diaActivo()), ult = fechas[fechas.length - 1];
  var a = mediaPeso(hoy, 7), b = mediaPeso(sumaDias(hoy, -14), 7);
  var r = { ultimo: P[ult], fecha: ult, n: fechas.length, media7: a ? a.m : null, desde: fechas[0] };
  if (a && b && a.n >= 3 && b.n >= 3) {
    r.ritmo = (a.m - b.m) / 2; r.pct = r.ritmo / b.m * 100;
    var desdeCambio = S.cfg.kcalCambio ? Math.round((deIso(hoy) - deIso(S.cfg.kcalCambio)) / 86400000) : 99;
    if (desdeCambio >= 14 && S.cfg.kcal) {
      if (r.pct > -0.25) r.propone = -100;
      else if (r.pct < -1) r.propone = 100;
    }
  }
  return r;
}
