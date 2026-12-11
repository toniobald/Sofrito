/* Sofrito · la Brasa: la mascota y su «biblia».
   Lee tu día y tus dos últimas semanas (lo que marcas, lo que te saltas, lo que comes fuera,
   la compra, la tanda, los tápers y los turnos) y decide qué decirte y con qué cara.

   Cada regla es { id, p (prioridad: más alta gana), cara, cuando(c), dice(c) -> [título, texto] }.
   Caras: "atenta" (normal), "feliz", "dormida" (noche), "avisa" (algo pide tu atención).
   Solo sale una en Hoy, la de más prioridad que se cumpla. Las demás, al tocar la Brasa. */

var BRASA = (function () {
  var SLOT = { desayuno: "el desayuno", post: "el post-entreno", comida: "la comida", cena: "la cena" };
  var SLOT_C = { desayuno: "Desayuno", post: "Post-entreno", comida: "Comida", cena: "Cena" };
  var KEYS = ["desayuno", "post", "comida", "cena"];

  /* ---------- La cara ---------- */
  function ojos(cara) {
    var c = "#3a0e04";
    if (cara === "feliz") return '<path d="M43 62q7-8 14 0M63 62q7-8 14 0" stroke="' + c + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    if (cara === "dormida") return '<path d="M43 60q7 6 14 0M63 60q7 6 14 0" stroke="#1b1248" stroke-width="4" fill="none" stroke-linecap="round"/>';
    if (cara === "avisa") return '<rect x="45" y="52" width="8" height="16" rx="4" fill="' + c + '"/><rect x="67" y="52" width="8" height="16" rx="4" fill="' + c + '"/>';
    return '<rect x="45" y="55" width="8" height="11" rx="4" fill="' + c + '"/><rect x="67" y="55" width="8" height="11" rx="4" fill="' + c + '"/>';
  }
  /* SVG de la Brasa (120×120). Los degradados viven en el <svg id="brasa-defs"> de index.html */
  function svg(cara, noche, cls) {
    var n = noche ? "N" : "";
    return '<svg class="brasa ' + (cls || "") + " c-" + (cara || "atenta") + (noche ? " noche" : "") + '" viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="b-halo" cx="60" cy="60" r="58" fill="url(#br-halo' + n + ')"/>' +
      '<g class="b-cuerpo"><circle cx="60" cy="60" r="30" fill="url(#br-orb' + n + ')"/>' +
      '<ellipse cx="49.5" cy="46.5" rx="9" ry="5.5" fill="#fff" opacity=".55" transform="rotate(-25 49.5 46.5)"/>' +
      '<g class="b-ojos">' + ojos(cara) + "</g></g></svg>";
  }

  /* ---------- Lo que la Brasa sabe de ti ---------- */
  function minDia(h) { var m = minutos(h); return m < 360 ? m + 1440 : m; }
  function diaInfo(f) {
    var d = deIso(f), L = lunesDe(d), i = idxDia(d), sem = S.semanas[L];
    if (!sem || i < desdeDia(sem)) return null;
    var cd = comidasDia(L, i); if (!cd) return null;
    var r = { f: f, cd: cd, dia: cd.dia, t: cd.dia.t, gym: cd.dia.gym, hechas: 0, saltadas: [], fuera: [], com: cd.com, tot: cd.tot, extK: 0, extExtra: 0 };
    cd.lista.forEach(function (x) {
      if (x.hecho) r.hechas++;
      if (x.fuera) { r.fuera.push(x.key); if (x.ext && x.ext.mac) { r.extK += x.ext.mac.k; r.extExtra += x.ext.mac.k - sumaMacros(x.items).k; } }
      else if (!x.hecho) r.saltadas.push(x.key);
    });
    /* Un día sin nada marcado no es un día de saltos: es un día que no abriste la app */
    r.sinDatos = r.hechas === 0 && !r.fuera.length;
    return r;
  }

  function leer() {
    var d = diaActivo(), hoy = iso(d), L = lunesDe(d), i = idxDia(d), sem = S.semanas[L];
    var c = { d: d, hoy: hoy, L: L, i: i, sem: sem, h: ahora().getHours(), obj: { p: S.cfg.prot, k: S.cfg.kcal, f: S.cfg.grasa } };
    c.nm = ahora().getHours() * 60 + ahora().getMinutes(); if (c.nm < 360) c.nm += 1440;
    c.racha = racha(hoy);
    c.hoyD = sem ? diaInfo(hoy) : null;
    if (c.hoyD) {
      var cd = c.hoyD.cd;
      c.cd = cd; c.dia = cd.dia; c.t = cd.dia.t; c.hechas = cd.lista.filter(function (x) { return x.hecho; }).length;
      c.atrasadas = []; c.sig = null;
      cd.lista.forEach(function (x) {
        if (x.hecho || x.fuera) return;
        if (minDia(x.hora) + 75 < c.nm) c.atrasadas.push(x); else if (!c.sig) c.sig = x;
      });
      c.gymM = minDia(cd.gymHora);
      c.post = null; cd.lista.forEach(function (x) { if (x.key === "post") c.post = x; });
      c.ultima = null; cd.lista.forEach(function (x) { if (x.hecho) c.ultima = x; });
    }
    /* Historia: los 14 días anteriores a hoy */
    c.hist = [];
    for (var k = 1; k <= 14; k++) { var x = diaInfo(sumaDias(hoy, -k)); if (x) c.hist.push(x); }
    c.ayer = c.hist.length && c.hist[0].f === sumaDias(hoy, -1) ? c.hist[0] : null;
    var h7 = c.hist.filter(function (x) { return x.f >= sumaDias(hoy, -7); }), con = h7.filter(function (x) { return !x.sinDatos; });
    c.h7 = h7; c.con7 = con;
    c.saltos = {}; KEYS.forEach(function (k2) { c.saltos[k2] = 0; });
    con.forEach(function (x) { x.saltadas.forEach(function (k2) { c.saltos[k2]++; }); });
    c.masSaltada = null; KEYS.forEach(function (k2) { if (c.saltos[k2] && (!c.masSaltada || c.saltos[k2] > c.saltos[c.masSaltada])) c.masSaltada = k2; });
    c.fuera7 = 0; c.fueraExtra7 = 0; c.fueraDias7 = 0;
    h7.forEach(function (x) { c.fuera7 += x.fuera.length; c.fueraExtra7 += x.extExtra; if (x.fuera.length) c.fueraDias7++; });
    /* Proteína y kcal solo de días que de verdad registraste (3 o más comidas) */
    var llenos = con.filter(function (x) { return x.hechas + x.fuera.length >= 3; });
    c.llenos7 = llenos.length;
    c.protMedia = llenos.length ? llenos.reduce(function (a, x) { return a + x.com.p; }, 0) / llenos.length : null;
    c.protBaja = llenos.filter(function (x) { return x.com.p < c.obj.p - 25; }).length;
    c.kcalAlta = c.obj.k ? llenos.filter(function (x) { return x.tot.k > c.obj.k + 250; }).length : 0;
    c.completos7 = h7.filter(function (x) { return x.hechas + x.fuera.length >= 3; }).length;
    c.vacios7 = h7.filter(function (x) { return x.sinDatos; }).length;
    c.conDatos = c.hist.filter(function (x) { return !x.sinDatos; }).length;
    /* La racha que había antes de ayer, para saber si ayer se cortó */
    c.rachaAntes = 0;
    if (c.ayer && !diaCompleto(c.ayer.f)) { var f = sumaDias(hoy, -2); while (c.rachaAntes < 400 && diaCompleto(f)) { c.rachaAntes++; f = sumaDias(f, -1); } }
    /* Mañana */
    var man = sumaDias(hoy, 1), dm = deIso(man), sm = S.semanas[lunesDe(dm)];
    c.man = sm ? sm.dias[idxDia(dm)] : null;
    c.manSinPlan = !sm;
    /* Compra, tanda y tápers */
    c.compraAtrasada = null;
    if (sem) {
      var inf = infoCompra(L);
      if (inf.compra < hoy && inf.compra >= sumaDias(hoy, -2)) {
        var lc = listaCompra(L), tot = lc.filter(function (x) { return !x.desp && x.compra > 0; }), quedan = tot.filter(function (x) { return !x.ok; });
        if (tot.length && quedan.length / tot.length > 0.4) c.compraAtrasada = { quedan: quedan.length, total: tot.length };
      }
      var tn = tandaSemana(L), st = S.tanda[L] || {};
      c.tandaAtrasada = tn && tn.info.prep < hoy && tn.info.prep >= sumaDias(hoy, -3) ? tn.lotes.filter(function (l) { return !st[l.p.id]; }) : [];
    } else c.tandaAtrasada = [];
    c.tapers = (S.tapers || []).map(function (tp) { return { p: plato(tp.rec), dias: Math.round((deIso(hoy) - deIso(tp.fecha)) / 86400000) }; });
    c.taperViejo = null; c.tapers.forEach(function (tp) { if (tp.dias >= 3 && (!c.taperViejo || tp.dias > c.taperViejo.dias)) c.taperViejo = tp; });
    c.planPend = proximaPendiente(ahora());
    return c;
  }

  /* ---------- La biblia ---------- */
  function veces(n) { return n === 1 ? "una vez" : n === 2 ? "dos veces" : n + " veces"; }
  function g(x) { return num(x) + "\u00a0g"; }
  var REGLAS = [
    /* — Lo que no puede esperar — */
    { id: "fuera-sin-calcular", p: 100, cara: "avisa", cuando: function (c) { return c.cd && c.cd.pendiente; },
      dice: function () { return ["Me falta un dato", "Hay una comida de fuera sin calcular. Cuéntale a Claude qué comiste y reajusto el resto del día para que cuadre."]; } },
    { id: "taper-viejo", p: 95, cara: "avisa", cuando: function (c) { return c.taperViejo && c.taperViejo.dias >= 4; },
      dice: function (c) { return ["Ese táper ya tiene " + c.taperViejo.dias + " días", esc(c.taperViejo.p.n) + " lleva demasiado en la nevera. Si no lo congelaste, mejor no arriesgar: tíralo y bórralo de la lista."]; } },
    { id: "atrasadas-varias", p: 90, cara: "avisa", cuando: function (c) { return c.atrasadas && c.atrasadas.length >= 2; },
      dice: function (c) { return ["Se te han pasado " + c.atrasadas.length, "Tienes " + c.atrasadas.map(function (x) { return SLOT[x.key]; }).join(" y ") + " sin marcar. Si las hiciste, márcalas para que cuadren los números. Si no, no las metas todas en la siguiente: con sumar la proteína basta."]; } },
    { id: "post-pendiente", p: 88, cara: "avisa", cuando: function (c) { return c.dia && c.dia.gym && c.post && !c.post.hecho && !c.post.fuera && c.nm > c.gymM + 75 && c.nm < c.gymM + 180; },
      dice: function (c) { return ["¿Y el post-entreno?", "Entrenaste a las " + esc(c.cd.gymHora) + " y no lo veo marcado. Es la comida que más rinde del día: " + esc(c.post.ref.n).toLowerCase() + ", " + g(c.post.mac.p) + " de proteína."]; } },
    { id: "atrasada", p: 80, cara: "atenta", cuando: function (c) { return c.atrasadas && c.atrasadas.length === 1; },
      dice: function (c) { var x = c.atrasadas[0]; return ["¿Hiciste " + SLOT[x.key] + "?", "Era a las " + esc(x.hora) + " y sigue sin marcar. Si la comiste, márcala; si te la saltaste, " + (x.mac.p > 25 ? "intenta recuperar sus " + g(x.mac.p) + " de proteína en la siguiente." : "no pasa nada, sigue con el plan.")]; } },
    { id: "taper-3", p: 78, cara: "avisa", cuando: function (c) { return c.taperViejo && c.taperViejo.dias === 3; },
      dice: function (c) { return ["Gasta hoy el táper", esc(c.taperViejo.p.n) + " está guardado desde hace tres días. Es su último día bueno en nevera: úsalo hoy en vez del plato que toca."]; } },
    { id: "compra-atrasada", p: 76, cara: "avisa", cuando: function (c) { return c.compraAtrasada; },
      dice: function (c) { var q = c.compraAtrasada; return ["La compra va a medias", (q.quedan === q.total ? "La lista sigue sin marcar entera" : "Quedan " + q.quedan + " de " + q.total + " productos sin marcar") + " y la compra ya era. Si ya la hiciste, márcala en Compra; si no, lo que falta condiciona la tanda."]; } },
    { id: "tanda-atrasada", p: 74, cara: "avisa", cuando: function (c) { return c.tandaAtrasada && c.tandaAtrasada.length && c.hechas < 4; },
      dice: function (c) { var l = c.tandaAtrasada; return ["Queda tanda por hacer", (l.length === 1 ? esc(l[0].p.n) + " sigue" : l.length + " platos siguen") + " sin cocinar y el día de tanda ya pasó. Hazlo hoy si puedes: son los tápers de los próximos días."]; } },

    /* — Turnos y sueño — */
    { id: "post-noche", p: 72, cara: "dormida", cuando: function (c) { return c.cd && c.cd.ht === "pn"; },
      dice: function () { return ["Día de recuperar", "Vienes de la última noche. Duerme por la mañana sin culpa: hoy las comidas empiezan tarde a propósito. Esta noche, a la cama a una hora normal."]; } },
    { id: "noche", p: 70, cara: "dormida", cuando: function (c) { return c.t === "n"; },
      dice: function () { return ["Noche de trabajo", "La comida fuerte es la de las " + esc(horario("n").comida) + ", antes de entrar. La de las " + esc(horario("n").cena) + " es más ligera para que al salir duermas mejor."]; } },
    { id: "manana-noche", p: 66, cara: "dormida", cuando: function (c) { return c.man && c.man.t === "n" && c.t !== "n" && c.h >= 16; },
      dice: function () { return ["Mañana entras de noche", "Si puedes, acuéstate más tarde hoy y duerme hasta tarde mañana. El primer turno de noche se lleva mejor sin haber madrugado."]; } },
    { id: "manana-madruga", p: 64, cara: "dormida", cuando: function (c) { return c.man && c.man.t === "m" && c.t !== "m" && c.h >= 19; },
      dice: function () { return ["Mañana madrugas", "Desayuno a las " + esc(horario("m").desayuno) + ". Cena pronto y deja preparado lo de mañana: a esa hora no se cocina."]; } },
    { id: "tarde-noche", p: 60, cara: "dormida", cuando: function (c) { return c.t && c.t !== "n" && c.cd.ht !== "pn" && (c.h >= 23 || c.h < 5) && c.hechas < 4; },
      dice: function (c) { return ["Es tarde", c.sig && c.sig.key === "cena" ? "Si aún no has cenado, algo ligero: el plato con menos hidrato o un skyr. Mejor dormir bien que cuadrar números." : "Lo que no hayas comido hoy, déjalo. Mañana el plan empieza de cero."]; } },

    /* — Patrones de la semana: lo que se repite — */
    { id: "salta-patron", p: 58, cara: "avisa", cuando: function (c) { return c.masSaltada && c.saltos[c.masSaltada] >= 3; },
      dice: function (c) { var k = c.masSaltada, n = c.saltos[k]; return [SLOT_C[k] + " se te escapa", "Te has saltado " + SLOT[k] + " " + veces(n) + " en la última semana. " + (k === "desayuno" ? "Si es por falta de tiempo, cambia a un desayuno rápido en Semana." : k === "post" ? "Si es por la hora, muévela en Ajustes › Horarios; si es por el plato, cámbialo por un batido." : "Si es por el plato, cámbialo en Semana; si es por el horario, ajústalo en Ajustes.")]; } },
    { id: "fuera-mucho", p: 56, cara: "avisa", cuando: function (c) { return c.fuera7 >= 3; },
      dice: function (c) { return ["Fuera " + veces(c.fuera7) + " esta semana", (c.fueraExtra7 > 300 ? "Unas " + num(Math.round(c.fueraExtra7 / 50) * 50) + " kcal más que el plan. " : "") + "No es un problema si es puntual. Lo que mejor funciona fuera: plancha o guiso con proteína clara, guarnición de verdura y pan solo si es el hidrato del día."]; } },
    { id: "prote-baja", p: 54, cara: "avisa", cuando: function (c) { return c.protBaja >= 3; },
      dice: function (c) { return ["La proteína se queda corta", c.protBaja + " de tus últimos " + c.llenos7 + " días quedaste por debajo de " + num(c.obj.p - 25) + " g (media " + g(c.protMedia) + "). Lo más fácil para subirla: un skyr extra (16 g) o un batido de whey (25 g)."]; } },
    { id: "kcal-alta", p: 52, cara: "avisa", cuando: function (c) { return c.kcalAlta >= 3; },
      dice: function (c) { return ["Vas por encima varios días", c.kcalAlta + " de los últimos " + c.llenos7 + " días has pasado de " + num(c.obj.k + 250) + " kcal. Casi siempre es lo de fuera o el aceite a ojo: pésalo una semana y lo verás."]; } },
    { id: "racha-rota", p: 50, cara: "atenta", cuando: function (c) { return c.rachaAntes >= 3 && c.hechas < 3; },
      dice: function (c) { return ["Se cortó la racha de " + c.rachaAntes, "Ayer se quedó a medias. No pasa nada: un día suelto no deshace " + c.rachaAntes + ". Marca la siguiente y vuelves a empezar."]; } },
    { id: "ayer-flojo", p: 48, cara: "atenta", cuando: function (c) { return c.ayer && !c.ayer.sinDatos && c.ayer.hechas + c.ayer.fuera.length <= 1 && c.hechas < 2; },
      dice: function () { return ["Ayer fue un día raro", "Un día suelto no cuenta. Hoy no compenses comiendo de más: solo la siguiente comida, como estaba."]; } },
    { id: "sin-abrir", p: 46, cara: "atenta", cuando: function (c) { return c.vacios7 >= 3 && c.conDatos >= 3; },
      dice: function (c) { return ["Te he echado de menos", c.vacios7 + " días de la última semana sin nada marcado. Si comiste según el plan, márcalos en Semana: sin eso no puedo ver cómo vas."]; } },

    /* — Lo que va bien — */
    { id: "semana-perfecta", p: 44, cara: "feliz", cuando: function (c) { return c.racha >= 7 && c.hechas === 4; },
      dice: function (c) { return [c.racha + " días seguidos", "Más de una semana entera sin fallar. A estas alturas ya no es fuerza de voluntad: es tu rutina."]; } },
    { id: "racha", p: 42, cara: "feliz", cuando: function (c) { return c.racha >= 3 && c.hechas === 4; },
      dice: function (c) { return [c.racha + " días seguidos", "La constancia pesa más que cualquier día perfecto. Mañana, lo mismo."]; } },
    { id: "dia-cerrado", p: 40, cara: "feliz", cuando: function (c) { return c.hechas === 4; },
      dice: function (c) { return ["Día cerrado", "Las cuatro comidas marcadas" + (c.cd.com.p >= c.obj.p - 5 ? " y " + g(c.cd.com.p) + " de proteína" : "") + ". Lo difícil no es un día así, es repetirlo: mañana, el mismo plan."]; } },
    { id: "prote-pronto", p: 38, cara: "feliz", cuando: function (c) { return c.hechas >= 2 && c.hechas < 4 && c.cd.com.p >= c.obj.p * 0.7; },
      dice: function (c) { return ["Vas sobrado de proteína", "Llevas " + g(c.cd.com.p) + " y aún queda" + (4 - c.hechas > 1 ? "n " + (4 - c.hechas) + " comidas" : " una") + ". Hoy la cumples seguro."]; } },
    { id: "prote-buena-semana", p: 36, cara: "feliz", cuando: function (c) { return c.llenos7 >= 4 && c.protMedia >= c.obj.p - 10 && c.hechas < 2 && c.h < 13; },
      dice: function (c) { return ["Buena semana de proteína", "Media de " + g(c.protMedia) + " en tus últimos " + c.llenos7 + " días. Es justo lo que mantiene el músculo mientras ajustas lo demás."]; } },

    /* — El día de hoy — */
    { id: "gym-pronto", p: 34, cara: "atenta", cuando: function (c) { return c.dia && c.dia.gym && c.nm < c.gymM && c.gymM - c.nm <= 120 && c.gymM >= 360; },
      dice: function (c) { var m = c.gymM - c.nm; return ["Entrenas en " + (m < 60 ? m + " min" : m < 90 ? "una hora" : "hora y media"), c.ultima ? "Lo último fue " + SLOT[c.ultima.key] + ", así que vas con energía. Agua antes de salir." : "No has marcado nada todavía. Si vas en ayunas, una fruta o una tostada antes te hará rendir más."]; } },
    { id: "gym-hoy", p: 32, cara: "atenta", cuando: function (c) { return c.dia && c.dia.gym && c.nm < c.gymM + 60 && c.gymM >= 360; },
      dice: function (c) { return ["Hoy entrenas", "El desayuno lleva más hidrato para que rindas a las " + esc(c.cd.gymHora) + ". Después, el post-entreno repone y aporta proteína rápida."]; } },
    { id: "taper-disponible", p: 30, cara: "atenta", cuando: function (c) { return c.tapers.length && c.sig && (c.sig.key === "comida" || c.sig.key === "cena") && !c.taperViejo; },
      dice: function (c) { return ["Tienes " + (c.tapers.length === 1 ? "un táper" : c.tapers.length + " tápers") + " guardado" + (c.tapers.length > 1 ? "s" : ""), esc(c.tapers[0].p.n) + " sigue en la nevera. Si te apetece más que lo que toca, cámbialo al marcar la " + (c.sig.key === "comida" ? "comida" : "cena") + "."]; } },
    { id: "conociendote", p: 28, cara: "atenta", cuando: function (c) { return c.conDatos < 3 && c.hechas < 4; },
      dice: function () { return ["Te estoy conociendo", "Con unos días marcados empiezo a ver patrones: qué comida te saltas, cuándo comes fuera, si te falta proteína. Marca lo que comas y aprendo."]; } },
    { id: "descanso", p: 26, cara: "atenta", cuando: function (c) { return c.dia && !c.dia.gym; },
      dice: function () { return ["Día de descanso", "Sin gym, el hidrato se reparte entre comida y cena. La proteína no baja: es la que mantiene el músculo cuando no entrenas."]; } },
    { id: "nota-turno", p: 24, cara: "atenta", cuando: function (c) { return c.t && TURNOS[c.t].nota && c.h < 12; },
      dice: function (c) { return ["Para hoy", esc(TURNOS[c.t].nota)]; } },
    { id: "siguiente", p: 10, cara: "atenta", cuando: function (c) { return c.sig; },
      dice: function (c) { return ["Lo siguiente", SLOT_C[c.sig.key] + " a las " + esc(c.sig.hora) + ": " + esc(c.sig.ref.n).toLowerCase() + ", " + g(c.sig.mac.p) + " de proteína."]; } }
  ];

  function evaluar(c) {
    var r = [];
    REGLAS.forEach(function (R) { try { if (R.cuando(c)) { var t = R.dice(c); r.push({ id: R.id, p: R.p, cara: R.cara, titulo: t[0], texto: t[1] }); } } catch (e) {} });
    r.sort(function (a, b) { return b.p - a.p; });
    return r;
  }
  function noche(c) { return c.t === "n" || (c.cd && c.cd.ht === "pn") || c.h >= 23 || c.h < 5; }

  /* La tarjeta de Hoy: la regla que más importa, con la cara que le toca */
  function tarjeta() {
    var c = leer(); if (!c.cd) return "";
    var r = evaluar(c); if (!r.length) return "";
    var top = r[0], nc = top.cara === "dormida" || noche(c);
    return '<div class="consejo brasa-c" data-a="brasa">' + '<div class="b-mini">' + svg(top.cara, nc) + "</div><div><div class=\"kicker\">" + top.titulo + "</div><p>" + top.texto + "</p>" +
      (r.length > 1 ? '<span class="b-mas">' + (r.length - 1 === 1 ? "Una cosa más" : r.length - 1 + " cosas más") + " ›</span>" : "") + "</div></div>";
  }

  /* La hoja: todo lo que ve, y la lectura de la semana */
  function hoja() {
    var c = leer(), r = evaluar(c), nc = noche(c), top = r[0] || { cara: "atenta" };
    var h = '<div class="b-hoja-cab">' + svg(top.cara, nc, "grande") + '<div><div class="kicker">La Brasa</div><h2>Lo que <em>veo</em></h2></div></div>';
    h += r.map(function (x, n) { return '<div class="b-item" style="--n:' + n + '"><span class="b-pt c-' + x.cara + '"></span><div><b>' + x.titulo + "</b><p>" + x.texto + "</p></div></div>"; }).join("");
    /* La semana en frases */
    var f = [];
    if (c.h7.length) {
      f.push(c.completos7 + " de " + c.h7.length + " días con el plan hecho");
      if (c.protMedia != null) f.push("proteína media de " + g(c.protMedia) + " sobre " + c.obj.p);
      if (c.fuera7) f.push("comiste fuera " + veces(c.fuera7));
      if (c.masSaltada && c.saltos[c.masSaltada] >= 2) f.push("la que más se te escapa es " + SLOT[c.masSaltada]);
      if (c.racha) f.push("racha de " + c.racha + (c.racha === 1 ? " día" : " días"));
    }
    if (f.length) h += '<div class="b-semana"><div class="kicker">Tus últimos 7 días</div><p>' + f.join(", ").replace(/^./, function (s) { return s.toUpperCase(); }) + ".</p></div>";
    h += '<p class="nota" style="margin-top:14px">La Brasa lee lo que marcas en Hoy: comidas hechas, saltadas y de fuera, la compra, la tanda y los tápers. Cuanto más marques, mejor te lee.</p>';
    return h;
  }

  return { svg: svg, leer: leer, evaluar: evaluar, tarjeta: tarjeta, hoja: hoja, reglas: REGLAS, noche: noche };
})();
