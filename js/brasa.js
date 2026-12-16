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
  function ojos(cara, pal) {
    var c = pal === "N" ? "#170f45" : pal === "C" ? "#2a0a04" : "#3a0e04";
    if (cara === "feliz") return '<path d="M43 62q7-8 14 0M63 62q7-8 14 0" stroke="' + c + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    if (cara === "dormida") return '<path d="M43 60q7 6 14 0M63 60q7 6 14 0" stroke="' + (pal === "N" ? "#1b1248" : c) + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    if (cara === "avisa") return '<rect x="45" y="52" width="8" height="16" rx="4" fill="' + c + '"/><rect x="67" y="52" width="8" height="16" rx="4" fill="' + c + '"/>';
    /* Cansada: párpados caídos, la mirada a media asta */
    if (cara === "cansada") return '<path d="M44.5 60.5h9v1.8a4.5 4.5 0 0 1-9 0z" fill="' + c + '"/><path d="M66.5 60.5h9v1.8a4.5 4.5 0 0 1-9 0z" fill="' + c + '"/>' +
      '<path d="M43.5 60.5h11M65.5 60.5h11" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>';
    /* Con chispa: ojos grandes con brillo, para los días de energía */
    if (cara === "chispa") return '<rect x="44.5" y="52.5" width="9" height="14" rx="4.5" fill="' + c + '"/><rect x="66.5" y="52.5" width="9" height="14" rx="4.5" fill="' + c + '"/>' +
      '<circle cx="51" cy="56" r="2" fill="#fff"/><circle cx="73" cy="56" r="2" fill="#fff"/>';
    /* Sorpresa: ojos redondos, para cuando la tocas o aterriza de golpe */
    if (cara === "sorpresa") return '<circle cx="49" cy="59" r="5.6" fill="' + c + '"/><circle cx="71" cy="59" r="5.6" fill="' + c + '"/><circle cx="50.6" cy="57.3" r="1.6" fill="#fff"/><circle cx="72.6" cy="57.3" r="1.6" fill="#fff"/>';
    return '<rect x="45" y="55" width="8" height="11" rx="4" fill="' + c + '"/><rect x="67" y="55" width="8" height="11" rx="4" fill="' + c + '"/>';
  }
  /* SVG de la Brasa (120×120). Los degradados viven en el <svg id="brasa-defs"> de index.html.
     Paletas: "" naranja (normal), "N" violeta (noche), "C" brasa apagada (cansada), "E" dorada (con energía).
     El segundo argumento acepta true/false (noche sí o no) o la letra de la paleta */
  function svg(cara, pal, cls) {
    var n = pal === true ? "N" : pal || "";
    return '<svg class="brasa ' + (cls || "") + " c-" + (cara || "atenta") + (n ? " p-" + n : "") + (n === "N" ? " noche" : "") + '" viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="b-halo" cx="60" cy="60" r="58" fill="url(#br-halo' + n + ')"/>' +
      '<g class="b-cuerpo"><circle cx="60" cy="60" r="30" fill="url(#br-orb' + n + ')"/>' +
      '<ellipse class="b-brillo" cx="49.5" cy="46.5" rx="9" ry="5.5" fill="#fff" opacity="' + (n === "C" ? ".3" : ".55") + '" transform="rotate(-25 49.5 46.5)"/>' +
      '<g class="b-ojos">' + ojos(cara, n) + "</g></g></svg>";
  }

  /* ---------- Lo que la Brasa sabe de ti ---------- */
  function minDia(h) { var m = minutos(h); return m < 360 ? m + 1440 : m; }
  function diaInfo(f) {
    var d = deIso(f), L = lunesDe(d), i = idxDia(d), sem = S.semanas[L];
    if (!sem || i < desdeDia(sem)) return null;
    var cd = comidasDia(L, i); if (!cd) return null;
    var r = { f: f, cd: cd, dia: cd.dia, t: cd.dia.t, gym: cd.dia.gym, hechas: 0, saltadas: [], fuera: [], com: cd.com, tot: cd.tot, extK: 0, extExtra: 0, reg: { p: 0, k: 0 }, sinCalc: false };
    cd.lista.forEach(function (x) {
      if (x.hecho) r.hechas++;
      /* Lo que de verdad comiste: lo marcado y lo de fuera ya calculado (aunque no lo marcaras) */
      if (x.hecho || (x.fuera && x.ext && x.ext.mac)) { r.reg.p += x.mac.p; r.reg.k += x.mac.k; }
      else if (x.fuera) r.sinCalc = true;
      if (x.fuera) { r.fuera.push(x.key); if (x.ext && x.ext.mac) { r.extK += x.ext.mac.k; r.extExtra += x.ext.mac.k - sumaMacros(x.items).k; } }
      else if (!x.hecho) r.saltadas.push(x.key);
    });
    /* Un día sin nada marcado no es un día de saltos: es un día que no abriste la app */
    r.sinDatos = r.hechas === 0 && !r.fuera.length;
    /* Día completo para medir proteína y kcal: las cuatro registradas y nada de fuera sin calcular.
       Con una sin registrar la proteína sale baja por construcción (falta una comida entera), así que no cuenta */
    r.lleno = r.hechas + r.fuera.length === cd.lista.length && !r.sinCalc;
    /* Saltos solo en días que usaste la app (2 o más marcadas): con 0 o 1 es más probable que olvidaras marcar */
    if (r.hechas + r.fuera.length < 2) r.saltadas = [];
    return r;
  }

  /* Energía (0-1): cuánto llevas despierto y, si el Atajo lo ha mandado, cuánto has dormido.
     Sin datos de Salud se calcula la hora de levantarte por el turno: mañana 05:30, noche o post-noche 14:00, resto 09:00 */
  function energia(c) {
    var s = typeof SUENO !== "undefined" ? SUENO.ultimo() : null, min, h = null;
    if (s) { min = s.despierto; h = s.h; }
    else {
      var sem = S.semanas[lunesDe(c.d)], dia = sem ? sem.dias[idxDia(c.d)] : null, t = dia ? dia.t : "l";
      var ht = null; try { ht = sem ? comidasDia(lunesDe(c.d), idxDia(c.d)).ht : null; } catch (e) {}
      var w = t === "m" ? 330 : (t === "n" || ht === "pn") ? 840 : 540, a = ahora(), m = a.getHours() * 60 + a.getMinutes();
      min = m - w; if (min < 0) min += 1440;
    }
    var e = 1 - (min / 60 - 2) / 16;
    /* Dormir poco pesa todo el día: con menos de 5 h no pasa de «apagada» y con menos de 6, de media */
    if (h != null) { if (h < 5) e = Math.min(e - 0.45, 0.25); else if (h < 6) e = Math.min(e - 0.25, 0.45); else if (h < 6.5) e -= 0.12; else if (h >= 7.5) e += 0.1; }
    return { v: Math.max(0, Math.min(1, e)), despierto: Math.round(min), h: h, real: !!s };
  }
  /* El ánimo de la Brasa de compañía: cara, color y ganas de moverse */
  function animo(c, r) {
    var top = (r && r[0]) || { cara: "atenta" }, en = c.en ? c.en.v : 0.6, nc = noche(c), a;
    if (top.cara === "avisa") a = { cara: "avisa", pal: nc ? "N" : "" };
    else if (nc) a = { cara: top.cara === "dormida" || en < 0.3 ? "dormida" : top.cara === "feliz" ? "feliz" : "atenta", pal: "N" };
    else if (en < 0.3 || top.cara === "cansada") a = { cara: "cansada", pal: "C" };
    else if (top.cara === "feliz") a = { cara: "feliz", pal: en > 0.7 ? "E" : "" };
    else if (en > 0.82) a = { cara: "chispa", pal: "E" };
    else a = { cara: top.cara === "dormida" ? "atenta" : top.cara, pal: "" };
    a.en = en; a.vel = 0.55 + 0.75 * en;
    return a;
  }

  function leer() {
    var d = diaActivo(), hoy = iso(d), L = lunesDe(d), i = idxDia(d), sem = S.semanas[L];
    var c = { d: d, hoy: hoy, L: L, i: i, sem: sem, h: ahora().getHours(), obj: { p: S.cfg.prot, k: S.cfg.kcal, f: S.cfg.grasa } };
    c.nm = minActivo();
    c.en = energia(c);
    c.racha = racha(hoy);
    c.hoyD = sem ? diaInfo(hoy) : null;
    if (c.hoyD) {
      var cd = c.hoyD.cd;
      c.cd = cd; c.dia = cd.dia; c.t = cd.dia.t; c.hechas = cd.lista.filter(function (x) { return x.hecho; }).length; c.nT = cd.lista.length;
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
    var llenos = con.filter(function (x) { return x.lleno; });
    c.llenos7 = llenos.length;
    c.protMedia = llenos.length ? llenos.reduce(function (a, x) { return a + x.reg.p; }, 0) / llenos.length : null;
    c.protBaja = llenos.filter(function (x) { return x.reg.p < c.obj.p - 25; }).length;
    c.kcalAlta = c.obj.k ? llenos.filter(function (x) { return x.reg.k > c.obj.k + 250; }).length : 0;
    c.completos7 = h7.filter(function (x) { return diaCompleto(x.f); }).length;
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
        var lc = listaCompra(L) || [], tot = lc.filter(function (x) { return !x.desp && x.compra > 0; }), quedan = tot.filter(function (x) { return !x.ok; });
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
    { id: "sueno-poco", p: 82, cara: "cansada", cuando: function (c) { return c.en && c.en.real && c.en.h < 6 && c.en.despierto < 600; },
      dice: function (c) { return ["Has dormido " + String(c.en.h).replace(".", ",") + " h", "Con poco sueño el hambre aprieta más y tira a lo dulce. Agua, proteína en cada comida y la cena a su hora; no lo arregles picando."]; } },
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
      dice: function (c) {
        var H = horario("n");
        if (c.nm > minDia(H.comida) + 60) return ["Noche de trabajo", "Ya solo te queda la de las " + esc(H.cena) + ", la ligera. Al salir, a dormir sin comer más: el desayuno llega a las " + esc(H.desayuno) + "."];
        return ["Noche de trabajo", "La comida fuerte es la de las " + esc(H.comida) + ", antes de entrar. La de las " + esc(H.cena) + " es más ligera para que al salir duermas mejor."]; } },
    { id: "manana-noche", p: 66, cara: "dormida", cuando: function (c) { return c.man && c.man.t === "n" && c.t !== "n" && c.h >= 16; },
      dice: function () { return ["Mañana entras de noche", "Si puedes, acuéstate más tarde hoy y duerme hasta tarde mañana. El primer turno de noche se lleva mejor sin haber madrugado."]; } },
    { id: "manana-madruga", p: 64, cara: "dormida", cuando: function (c) { return c.man && c.man.t === "m" && c.t !== "m" && c.h >= 19; },
      dice: function () { return ["Mañana madrugas", "Desayuno a las " + esc(horario("m").desayuno) + ". Cena pronto y deja preparado lo de mañana: a esa hora no se cocina."]; } },
    { id: "tarde-noche", p: 60, cara: "dormida", cuando: function (c) { return c.t && c.t !== "n" && c.cd.ht !== "pn" && (c.h >= 23 || c.nm >= 1440) && c.hechas < 4; },
      dice: function (c) { return ["Es tarde", c.sig && c.sig.key === "cena" ? "Si aún no has cenado, algo ligero: el plato con menos hidrato o un skyr. Mejor dormir bien que cuadrar números." : "Lo que no hayas comido hoy, déjalo. Mañana el plan empieza de cero."]; } },

    /* — Patrones de la semana: lo que se repite — */
    { id: "peso-ajuste", p: 59, cara: "avisa", cuando: function () { var tp = tendenciaPeso(); return tp && tp.propone; },
      dice: function () { var tp = tendenciaPeso(); return [tp.propone < 0 ? "El peso lleva dos semanas parado" : "Estás bajando muy rápido", textoPeso(tp) + " Ábreme y te lo cambio con un toque."]; } },
    { id: "salta-patron", p: 58, cara: "avisa", cuando: function (c) { return c.masSaltada && c.saltos[c.masSaltada] >= 3 && c.con7.length >= 4; },
      dice: function (c) { var k = c.masSaltada, n = c.saltos[k]; return [SLOT_C[k] + " se te escapa", "Te has saltado " + SLOT[k] + " " + veces(n) + " en la última semana. " + (k === "desayuno" ? "Si es por falta de tiempo, cambia a un desayuno rápido en Semana." : k === "post" ? "Si es por la hora, muévela en Ajustes › Horarios; si es por el plato, cámbialo por un batido." : "Si es por el plato, cámbialo en Semana; si es por el horario, ajústalo en Ajustes.")]; } },
    { id: "fuera-mucho", p: 56, cara: "avisa", cuando: function (c) { return c.fuera7 >= 3; },
      dice: function (c) { return ["Fuera " + veces(c.fuera7) + " esta semana", (c.fueraExtra7 > 300 ? "Unas " + num(Math.round(c.fueraExtra7 / 50) * 50) + " kcal más que el plan. " : "") + "No es un problema si es puntual. Lo que mejor funciona fuera: plancha o guiso con proteína clara, guarnición de verdura y pan solo si es el hidrato del día."]; } },
    { id: "prote-baja", p: 54, cara: "avisa", cuando: function (c) { return c.protBaja >= 3 && c.protBaja / c.llenos7 >= 0.5; },
      dice: function (c) { return ["La proteína se queda corta", c.protBaja + " de tus últimos " + c.llenos7 + " días quedaste por debajo de " + num(c.obj.p - 25) + " g (media " + g(c.protMedia) + "). Lo más fácil para subirla: un skyr extra (16 g) o un batido de whey (25 g)."]; } },
    { id: "kcal-alta", p: 52, cara: "avisa", cuando: function (c) { return c.kcalAlta >= 3 && c.kcalAlta / c.llenos7 >= 0.5; },
      dice: function (c) { return ["Vas por encima varios días", c.kcalAlta + " de los últimos " + c.llenos7 + " días has pasado de " + num(c.obj.k + 250) + " kcal. Casi siempre es lo de fuera o el aceite a ojo: pésalo una semana y lo verás."]; } },
    { id: "racha-rota", p: 50, cara: "atenta", cuando: function (c) { return c.rachaAntes >= 3 && c.hechas < 2; },
      dice: function (c) { return ["Se cortó la racha de " + c.rachaAntes, "Ayer se quedó a medias. No pasa nada: un día suelto no deshace " + c.rachaAntes + ". Marca la siguiente y vuelves a empezar."]; } },
    { id: "ayer-flojo", p: 48, cara: "atenta", cuando: function (c) { return c.ayer && !c.ayer.sinDatos && c.ayer.hechas + c.ayer.fuera.length <= 1 && c.hechas < 2 && c.rachaAntes < 3; },
      dice: function () { return ["Ayer fue un día raro", "Un día suelto no cuenta. Hoy no compenses comiendo de más: solo la siguiente comida, como estaba."]; } },
    { id: "sin-abrir", p: 46, cara: "atenta", cuando: function (c) { return c.vacios7 >= 3 && c.conDatos >= 3; },
      dice: function (c) { return ["Te he echado de menos", c.vacios7 + " días de la última semana sin nada marcado. Si comiste según el plan, márcalos en Semana: sin eso no puedo ver cómo vas."]; } },

    /* — Lo que va bien — */
    { id: "semana-perfecta", p: 44, cara: "feliz", cuando: function (c) { return c.racha >= 7 && c.hechas >= c.nT; },
      dice: function (c) { return [c.racha + " días seguidos", "Más de una semana entera sin fallar. A estas alturas ya no es fuerza de voluntad: es tu rutina."]; } },
    { id: "racha", p: 42, cara: "feliz", cuando: function (c) { return c.racha >= 3 && c.hechas >= c.nT; },
      dice: function (c) { return [c.racha + " días seguidos", "La constancia pesa más que cualquier día perfecto. Mañana, lo mismo."]; } },
    { id: "dia-cerrado", p: 40, cara: "feliz", cuando: function (c) { return c.hechas >= c.nT; },
      dice: function (c) { return ["Día cerrado", "Las cuatro comidas marcadas" + (c.cd.com.p >= c.obj.p - 5 ? " y " + g(c.cd.com.p) + " de proteína" : "") + ". Lo difícil no es un día así, es repetirlo: mañana, el mismo plan."]; } },
    { id: "prote-pronto", p: 38, cara: "feliz", cuando: function (c) { return c.hechas >= 2 && c.hechas < 4 && c.hoyD.reg.p >= c.obj.p * 0.75; },
      dice: function (c) { return ["Vas sobrado de proteína", "Llevas " + g(c.hoyD.reg.p) + " y aún queda" + (4 - c.hechas > 1 ? "n " + (4 - c.hechas) + " comidas" : " una") + ". Hoy la cumples seguro."]; } },
    { id: "prote-buena-semana", p: 36, cara: "feliz", cuando: function (c) { return c.llenos7 >= 4 && c.protMedia >= c.obj.p - 10 && c.hechas < 2 && c.h < 13; },
      dice: function (c) { return ["Buena semana de proteína", "Media de " + g(c.protMedia) + " en tus últimos " + c.llenos7 + " días. Es justo lo que mantiene el músculo mientras ajustas lo demás."]; } },

    /* — El día de hoy — */
    { id: "gym-pronto", p: 34, cara: "atenta", cuando: function (c) { return c.dia && c.dia.gym && c.nm < c.gymM && c.gymM - c.nm <= 120; },
      dice: function (c) { var m = c.gymM - c.nm; return ["Entrenas en " + (m < 60 ? m + " min" : m < 90 ? "una hora" : "hora y media"), c.ultima ? "Lo último fue " + SLOT[c.ultima.key] + ", así que vas con energía. Agua antes de salir." : "No has marcado nada todavía. Si vas en ayunas, una fruta o una tostada antes te hará rendir más."]; } },
    { id: "gym-hoy", p: 32, cara: "atenta", cuando: function (c) { return c.dia && c.dia.gym && c.nm < c.gymM + 60; },
      dice: function (c) { return ["Hoy entrenas", "El desayuno lleva más hidrato para que rindas a las " + esc(c.cd.gymHora) + ". Después, el post-entreno repone y aporta proteína rápida."]; } },
    { id: "taper-disponible", p: 30, cara: "atenta", cuando: function (c) { return c.tapers.length && c.sig && (c.sig.key === "comida" || c.sig.key === "cena") && !c.taperViejo; },
      dice: function (c) { return ["Tienes " + (c.tapers.length === 1 ? "un táper" : c.tapers.length + " tápers") + " guardado" + (c.tapers.length > 1 ? "s" : ""), esc(c.tapers[0].p.n) + " sigue en la nevera. Si te apetece más que lo que toca, cámbialo al marcar la " + (c.sig.key === "comida" ? "comida" : "cena") + "."]; } },
    { id: "conociendote", p: 28, cara: "atenta", cuando: function (c) { return c.conDatos < 3 && c.hechas < 4; },
      dice: function () { return ["Te estoy conociendo", "Con unos días marcados empiezo a ver patrones: qué comida te saltas, cuándo comes fuera, si te falta proteína. Marca lo que comas y aprendo."]; } },
    { id: "descanso", p: 26, cara: "atenta", cuando: function (c) { return c.dia && !c.dia.gym; },
      dice: function () { return ["Día de descanso", "Sin gym, el hidrato se reparte entre comida y cena. La proteína no baja: es la que mantiene el músculo cuando no entrenas."]; } },
    { id: "nota-turno", p: 24, cara: "atenta", cuando: function (c) { return c.t && TURNOS[c.t].nota && c.nm < 720; },
      dice: function (c) { return ["Para hoy", esc(TURNOS[c.t].nota)]; } },
    { id: "siguiente", p: 10, cara: "atenta", cuando: function (c) { return c.sig; },
      dice: function (c) { return ["Lo siguiente", SLOT_C[c.sig.key] + " a las " + esc(c.sig.hora) + ": " + esc(c.sig.ref.n).toLowerCase() + ", " + g(c.sig.mac.p) + " de proteína."]; } }
  ];

  function evaluar(c) {
    var r = [];
    REGLAS.forEach(function (R) { try { if (R.cuando(c)) { var t = R.dice(c); r.push({ id: R.id, p: R.p, cara: R.cara, titulo: t[0], texto: t[1] }); } } catch (e) { if (window.console) console.warn("Brasa · regla " + R.id, e); } });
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

  /* La hoja: hablar con ella, todo lo que ve y la lectura de la semana */
  function burbuja(quien, html, extra) { return '<div class="b-msg ' + quien + (extra ? " " + extra : "") + '">' + html + "</div>"; }
  function chipsHtml(arr) { return (arr || []).map(function (q) { return '<button class="chip"' + attrs({ a: "brasa-q", q: q }) + ">" + esc(q) + "</button>"; }).join(""); }
  function hoja() {
    var c = leer(), r = evaluar(c), nc = noche(c), top = r[0] || { cara: "atenta" };
    var h = '<div class="b-hoja-cab">' + svg(top.cara, nc, "grande") + '<div><div class="kicker">La Brasa</div><h2>Pregúnta<em>me</em></h2></div></div>';
    h += '<div class="b-chat" id="bchat">' + burbuja("ella", r[0] ? "<b>" + r[0].titulo + ".</b> " + r[0].texto : "Pregúntame lo que quieras de tu día o tu semana.") + "</div>";
    h += '<div class="b-form"><div class="b-sug" id="bsug">' + chipsHtml(SUGE) + '</div><div class="b-fila"><input id="bq" type="text" enterkeyhint="send" autocomplete="off" placeholder="Pregúntale algo…"><button class="b-env" aria-label="Enviar"' + attrs({ a: "brasa-enviar" }) + '><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>';
    if (r.length > 1) h += '<details class="b-todo"><summary>Todo lo que veo ahora · ' + r.length + "</summary>" + r.map(function (x, n) { return '<div class="b-item" style="--n:' + n + '"><span class="b-pt c-' + x.cara + '"></span><div><b>' + x.titulo + "</b><p>" + x.texto + "</p></div></div>"; }).join("") + "</details>";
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
    h += '<p class="nota" style="margin-top:14px">La Brasa lee lo que marcas: comidas hechas, saltadas y de fuera, la compra, la tanda y los tápers. ' + (typeof IA !== "undefined" && IA.activa() ? "Lo que sabe leer lo calcula en tu móvil; lo demás se lo pregunta a Gemini con tu clave, con un resumen de tus datos y sin tu nombre." : "Todo se calcula en tu móvil, sin internet. Si conectas Gemini en Ajustes, también contesta a lo que no sabe leer.") + "</p>";
    return h;
  }
  /* Una pregunta: tu burbuja, la Brasa «pensando» un momento, y su respuesta con la cara que toca */
  /* Tus datos en texto plano para la IA: sin nombre ni nada que te identifique */
  function txt(h) { var d = document.createElement("div"); d.innerHTML = h; return d.textContent; }
  function contexto() {
    var c = leer(), L = [], hc = carbsObjetivo();
    L.push("Ahora: " + DIAS[idxDia(c.d)].toLowerCase() + " " + fechaCorta(c.hoy) + ", " + pad(ahora().getHours()) + ":" + pad(ahora().getMinutes()) + ".");
    if (c.en) L.push(c.en.real ? "Sueño (de la app Salud): " + c.en.h + " h; despierto desde hace " + Math.floor(c.en.despierto / 60) + " h " + (c.en.despierto % 60) + " min." : "Sin datos de sueño; por el turno, lleva despierto unas " + Math.round(c.en.despierto / 60) + " h (estimado).");
    L.push("Objetivo diario: " + c.obj.p + " g proteína, " + (c.obj.k || "sin") + " kcal, " + Math.round(hc) + " g hidrato, " + c.obj.f + " g grasa.");
    if (c.cd) {
      L.push("Hoy: " + (c.t === "l" ? "día libre" : "turno de " + TURNOS[c.t].n.toLowerCase()) + (c.dia.gym ? ", gym a las " + c.cd.gymHora : ", sin gym") + ".");
      c.cd.lista.forEach(function (x) {
        var est = x.hecho ? "hecha" : x.fuera ? (x.ext && x.ext.mac ? "fuera, calculada" : "fuera, sin calcular") : c.atrasadas.indexOf(x) >= 0 ? "pasó la hora y sin marcar" : "pendiente";
        L.push("- " + x.hora + " " + SLOT_C[x.key] + ": " + x.ref.n + " (" + Math.round(x.mac.k) + " kcal, " + Math.round(x.mac.p) + " g prot, " + Math.round(x.mac.c) + " g HC) · " + est + ".");
        if (!x.fuera && x.items && x.items.length) L.push("  Lleva: " + x.items.map(function (it) { return llevaUno(it).replace(/&amp;/g, "&"); }).join(", ") + ".");
        if (!x.fuera && !x.hecho && x.ref.pasos && x.ref.pasos.length) L.push("  Cómo se hace: " + x.ref.pasos.map(textoPaso).join(" "));
      });
      L.push("Registrado hoy: " + Math.round(c.hoyD.reg.p) + " g proteína, " + Math.round(c.hoyD.reg.k) + " kcal. Plan del día entero: " + Math.round(c.cd.tot.p) + " g proteína, " + Math.round(c.cd.tot.k) + " kcal.");
    } else L.push("Hoy no hay semana planificada.");
    L.push("Últimos 7 días: " + c.completos7 + " de " + c.h7.length + " con el plan hecho; " + c.vacios7 + " sin nada marcado; comidas fuera: " + c.fuera7 + (c.protMedia != null ? "; proteína media en días completos: " + Math.round(c.protMedia) + " g" : "") + (c.masSaltada && c.saltos[c.masSaltada] >= 2 ? "; la que más se salta: " + SLOT[c.masSaltada] + " (" + c.saltos[c.masSaltada] + ")" : "") + ". Racha: " + c.racha + ".");
    var m = dia(1);
    if (m.cd) L.push("Mañana: " + (m.cd.dia.t === "l" ? "libre" : "turno de " + TURNOS[m.cd.dia.t].n.toLowerCase()) + (m.cd.dia.gym ? ", gym " + m.cd.gymHora : "") + ". " + m.cd.lista.map(function (x) { return x.hora + " " + x.ref.n; }).join("; ") + ".");
    if (c.tapers.length) L.push("Tápers en nevera: " + c.tapers.map(function (tp) { return tp.p.n + " (" + tp.dias + " días)"; }).join(", ") + ".");
    var r = evaluar(c);
    if (r.length) L.push("Lo que la Brasa ya detecta: " + r.slice(0, 5).map(function (x) { return txt(x.titulo) + ": " + txt(x.texto); }).join(" | "));
    return L.join("\n");
  }

  /* Una pregunta: tu burbuja, la Brasa «pensando», y su respuesta con la cara que toca.
     Si las reglas no la entienden y hay IA conectada, contesta Gemini con tus datos como contexto */
  /* Con Gemini conectado, las respuestas fijas solo para preguntas cortas y directas («¿qué ceno?», «¿cuánta proteína me falta?»).
     Si hay un «si», un «puedo», un porqué o más contexto, contesta Gemini con todos tus datos */
  var RE_RAZONA = /\b(si|puedo|podria|deberia|debo|por que|porque|mejor|peor|cambi\w*|en vez|en lugar|sustitu\w*|vale la pena|seria|pasa|explica\w*|entiendo|pero|aunque|normal|bien|mal|demasiad\w*|mucho|poco|suficiente|compre|comprado|tengo|me queda|sobra|añad\w*|anad\w*|quit\w*|sin)\b/;
  function directa(q, r) {
    if (!r || r.id === "nada") return false;
    return q.split(" ").length <= 7 && !RE_RAZONA.test(q);
  }
  function enviar(texto) {
    var chat = document.getElementById("bchat"); texto = String(texto || "").trim();
    if (!chat || !texto) return;
    var inp = document.getElementById("bq"); if (inp) inp.value = "";
    chat.insertAdjacentHTML("beforeend", burbuja("yo", esc(texto)) + burbuja("ella", "<i></i><i></i><i></i>", "pensando"));
    var sug = document.getElementById("bsug"); if (sug) sug.innerHTML = "";
    var r = responder(texto) || { cara: "atenta", t: "", id: "nada" };
    var cab = document.querySelector(".b-hoja-cab .brasa");
    if (cab) cab.outerHTML = svg("atenta", noche(leer()), "grande pensando");
    chat.lastElementChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
    var t0 = Date.now();
    function mostrar(res) {
      var p = chat.querySelector(".pensando"); if (p) p.outerHTML = burbuja("ella", res.t, "nueva" + (res.ia ? " ia" : ""));
      var cab2 = document.querySelector(".b-hoja-cab .brasa"); if (cab2) cab2.outerHTML = svg(res.cara, res.cara === "dormida" || noche(leer()), "grande");
      if (sug) sug.innerHTML = chipsHtml(res.chips || SUGE.filter(function (q) { return norm(q) !== norm(texto); }).slice(0, 4));
      if (typeof FX !== "undefined") FX.s(res.cara === "feliz" ? "check" : "toque");
      var ult = chat.lastElementChild; if (ult) ult.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    /* «Me hago tal cosa» con IA: entiende marcas y cosas que la app no trae; si falla, el cálculo local */
    if (RE_APUNTA.test(norm(texto)) && r.id !== "apunta" && typeof IA !== "undefined" && IA.activa()) {
      IA.extraer(texto, catalogo()).then(function (o) {
        var res = propuestaApunta(leer(), norm(texto), desdeIA(o));
        mostrar(res ? Object.assign(res, { ia: true }) : r);
      }, function () { mostrar(r); });
      return;
    }
    if (quiereOtra(norm(texto)) && (r.id === "otra" || r.id === "nada") && typeof IA !== "undefined" && IA.activa()) {
      IA.extraer(texto, catalogo()).then(function (o) {
        var res = propuestaOtra(leer(), norm(texto), desdeIA(o));
        mostrar(res ? Object.assign(res, { ia: true }) : r);
      }, function () { mostrar(r); });
      return;
    }
    if ((r.id === "nada" || !directa(norm(texto), r)) && typeof IA !== "undefined" && IA.activa()) {
      IA.preguntar(texto, contexto()).then(function (t) {
        mostrar({ cara: "atenta", t: IA.html(t), ia: true });
      }, function (e) {
        var m = e.message === "tope" ? "Por hoy ya he usado mis " + IA.tope + " consultas a la IA. Mañana vuelvo a tener; mientras, pregúntame por tu día o tu semana."
          : /fetch|network|Load failed/i.test(e.message) ? "No tengo conexión ahora mismo. Lo que sé de tus datos te lo puedo decir sin internet: pregúntame por tu día o tu semana."
          : e.status === 429 ? "Gemini me ha frenado por preguntar muy seguido. Dame un minuto y vuelve a probar."
          : e.status >= 500 ? "Gemini está saturado ahora mismo. Prueba en un rato; lo de tus datos te lo digo yo sin IA."
          : e.status === 400 || e.status === 403 ? "Gemini no acepta la clave. Revísala en Ajustes › La Brasa · IA."
          : "La IA no me ha contestado. " + r.t;
        mostrar(r.id !== "nada" ? r : { cara: "avisa", t: m });
      });
      return;
    }
    setTimeout(function () { mostrar(r); }, Math.max(0, 380 + Math.min(500, r.t.length * 2) - (Date.now() - t0)));
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target && e.target.id === "bq") { e.preventDefault(); enviar(e.target.value); } });

  /* ---------- Hablar con la Brasa ----------
     Todo se calcula aquí, en el móvil, con tus datos: sin internet y sin inventar números.
     Cada intención es { id, si: /patrón/, r(c, q) -> { cara, t (html), chips } }. Gana la primera que encaja. */
  function norm(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[¿?¡!.,;:]/g, " ").replace(/\s+/g, " ").trim(); }
  function slotDe(q) {
    q = q.replace(/(una|alguna|ninguna|otra) comida/g, "");
    if (/post|merienda(?![- ]?cena)|batido/.test(q)) return "post";
    if (/desayun/.test(q)) return "desayuno";
    if (/cena|cenar|ceno/.test(q)) return "cena";
    if (/comida|almuerz|comer hoy|como hoy/.test(q)) return "comida";
    return null;
  }
  /* «mañana» como día siguiente, no «por la mañana» ni «turno de mañana» */
  function esManana(q) { return /\bmanana\b/.test(q.replace(/(por|de|esta|a) la manana|esta manana|turno de manana/g, "")); }
  function lista(arr) { return arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(", ") + " y " + arr[arr.length - 1]; }
  function llevaUno(it) {
    var c = cantidad(it[0], it[1]), n = nombreSimple(it[0]).toLowerCase();
    return esc(/(\d\s*(g|ml)|kg)$/.test(c) || norm(c).indexOf(norm(n).split(" ")[0].replace(/s$/, "")) < 0 ? c + " de " + n : c);
  }
  function textoPaso(p) { return typeof p === "string" ? p : p ? p.t + " air fryer " + p.af + "; horno " + p.ho + "." : ""; }
  function infoComida(x, dia, pasos) {
    var et = etiquetaComida(x, dia)[0], m = x.mac;
    var t = "<b>" + et + " · " + esc(x.hora) + "</b>: " + esc(x.ref.n) + ". " + num(m.k) + " kcal, " + g(m.p) + " de proteína, " + g(m.c) + " de hidrato.";
    if (!x.fuera && x.items && x.items.length) t += "<br>Lleva: " + x.items.map(llevaUno).join(", ") + ".";
    if (x.hecho) t += " Ya la tienes marcada.";
    else if (x.fuera) t += x.ext && x.ext.mac ? " La comes fuera y ya está calculada." : " La comes fuera y aún no está calculada.";
    else if (x.trabajo) t += " Va en táper al trabajo" + (x.ref.batch ? ", sale de la tanda." : ".");
    else if (x.ref.batch) t += " Sale de la tanda: solo calentar.";
    else if (x.ref.min) t += " Son " + x.ref.min + " min de cocina.";
    if (pasos && !x.fuera && x.ref.pasos && x.ref.pasos.length) t += "<br><br>" + x.ref.pasos.map(function (p, n) { return (n + 1) + ". " + esc(textoPaso(p)); }).join("<br>");
    return t;
  }
  function dia(off) {
    var f = sumaDias(iso(diaActivo()), off), d = deIso(f), L = lunesDe(d), i = idxDia(d);
    return S.semanas[L] && i >= desdeDia(S.semanas[L]) ? { f: f, d: d, L: L, i: i, cd: comidasDia(L, i) } : { f: f, d: d, L: L, i: i, cd: null };
  }
  function mejorRacha() {
    var best = 0, n = 0, f = sumaDias(iso(diaActivo()), -120);
    for (var k = 0; k <= 120; k++) { if (diaCompleto(f)) { n++; if (n > best) best = n; } else n = 0; f = sumaDias(f, 1); }
    return best;
  }
  var SUGE = ["¿Qué me toca ahora?", "¿Cuánta proteína me falta?", "¿Qué ceno?", "¿Cómo voy esta semana?", "¿Qué hay mañana?", "Me he saltado una comida", "Voy a comer fuera", "Tengo hambre"];

  /* ---------- «Me voy a hacer esto»: gramos para que la comida siga cuadrando ---------- */
  var PEND = null;
  var RE_OTRA = /\b(me|voy a|vo?y a|quiero|pienso|puedo)\b.{0,16}\b(hago|hacer(me)?|hare|haria|preparo|preparar(me)?|como|comer(me)?|desayunar|cenar|merendar|tomar(me)?|pillo|pillar|cojo|coger|apetece|meto|meter(me)?)\b|en vez de|cuant[oa]s? (gramos|pongo|echo|cojo|como)|que cantidad|tengo .*(para|en casa)/;
  function quiereOtra(q) { return RE_OTRA.test(q); }
  function corto(id) { var n = alimento(id).n.split(/ \(|,/)[0]; return n.charAt(0).toLowerCase() + n.slice(1); }
  /* ext: { ids, fijos, propios, comida, notas } */
  function propuestaOtra(c, q, ext) {
    if (!c.cd || !ext.ids.length) return null;
    var d = diaActivo(), L = lunesDe(d), i = idxDia(d), claves = c.cd.lista.map(function (x) { return x.key; });
    var k = ext.comida || slotDe(q);
    if (k && claves.indexOf(k) < 0) k = k === "post" && claves.indexOf("comida") >= 0 && c.cd.junta === "comida" ? "comida" : null;
    if (!k) k = c.sig ? c.sig.key : c.atrasadas.length ? c.atrasadas[0].key : claves[claves.length - 1];
    /* Los alimentos nuevos (de la IA) se usan ya para el cálculo; se guardan solo si lo apuntas */
    var antes = S.cfg.propios; S.cfg.propios = Object.assign({}, antes || {}, ext.propios || {});
    var obj = objetivoComida(L, i, k), r = calcularOtra(ext.ids, obj, ext.fijos), m = r.mac;
    var txtIts = r.items.map(function (it) { var ct = cantidad(it[0], it[1]), ya = alimento(it[0]).u === "ud" && norm(ct).indexOf(norm(corto(it[0])).split(" ")[0].slice(0, 4)) >= 0, cc = enCocido(it[0], it[1]); return "<b>" + esc(ct) + "</b>" + (ya ? "" : " de " + esc(corto(it[0]))) + (cc ? " (≈ " + cc + " g ya hecho)" : ""); });
    S.cfg.propios = antes;
    PEND = { l: L, i: i, k: k, items: r.items, propios: ext.propios || {}, ids: ext.ids };
    var mv = proteinaAMover(obj, m.p); if (mv > 3) PEND.mover = { a: obj.sig, p: mv };
    var nombre = { desayuno: "desayuno", post: "post-entreno", comida: "comida", cena: "merienda-cena" }[k];
    var t = obj.pre ? "Es tu pre-entreno (entrenas en " + (obj.pre < 60 ? obj.pre + " min" : Math.round(obj.pre / 6) / 10 + " h") + "): ligero, con " + g(obj.p) + " de proteína, " + g(obj.c) + " de hidrato y poca grasa. Ponte " + lista(txtIts) + "."
      : "Para tu <b>" + nombre + "</b> te tocaban " + g(obj.p) + " de proteína y " + g(obj.c) + " de hidrato. Ponte " + lista(txtIts) + ".";
    t += "<br>Sale a " + Math.round(m.k) + " kcal · P " + Math.round(m.p) + " · HC " + Math.round(m.c) + " · G " + Math.round(m.f) + ".";
    if (m.p < obj.p - 8) t += " Te quedas algo corto de proteína: súmale claras, atún o un skyr.";
    else if (m.c < obj.c - 12) t += " Falta hidrato: añade pan, arroz o fruta.";
    else if (m.f > obj.f + (obj.pre ? 3 : 15)) t += obj.pre ? " Lleva bastante grasa para ir a entrenar: mejor una carne más magra (pollo, pavo)." : " Sale grasa; si puedes, versión más magra.";
    if (PEND.mover) t += " Paso " + g(PEND.mover.p) + " de proteína a la comida de después para que el día no baje de 1,6 g/kg.";
    else if (obj.pre && obj.pPlan - m.p > 5) t += " La proteína que quito aquí no hace falta recuperarla: el día sigue por encima de 1,6 g/kg.";
    if (ext.notas) t += "<br><small>" + ext.notas + "</small>";
    else t += "<br><small>Pesado en crudo o en seco. Si tu marca es distinta, pon su etiqueta en Ajustes › Alimentos.</small>";
    t += '<div class="fila b-acc"><button class="btn peq" data-a="otra-chat">Apuntarlo en el plan</button><button class="btn sec peq" data-a="otra-chat-ajustar">Ajustar</button></div>';
    return { cara: "feliz", t: t, chips: ["¿Qué me toca ahora?", "¿Cómo voy de proteína?"] };
  }
  /* Respuesta de la IA → ids del catálogo y alimentos propios para lo que la app no trae (o la marca que nombras) */
  function desdeIA(o) {
    var ext = { ids: [], fijos: {}, propios: {}, comida: /^(desayuno|post|comida|cena)$/.test(o.comida || "") ? o.comida : null }, sinDatos = [], deIA = [];
    (o.ingredientes || []).forEach(function (x) {
      var id = x.id && (ALIMENTOS[x.id] || (S.cfg.propios || {})[x.id]) ? x.id : "", conM = x.prot > 0 || x.hc > 0 || x.kcal > 0;
      if ((!id || x.marca) && conM) {
        var pid = "p_" + norm(x.nombre).replace(/[^a-z0-9]+/g, "_").slice(0, 40);
        ext.propios[pid] = { n: String(x.nombre).slice(0, 60), sec: "propio", u: x.unidad === "ud" ? "ud" : "g", est: "envase", m: { k: +x.kcal || 0, p: +x.prot || 0, c: +x.hc || 0, f: +x.grasa || 0 }, ia: true };
        id = pid; deIA.push(x.nombre);
      }
      if (!id) { sinDatos.push(x.nombre); return; }
      if (ext.ids.indexOf(id) < 0) ext.ids.push(id);
      if (x.cantidad > 0) ext.fijos[id] = x.cantidad;
    });
    var notas = [];
    if (deIA.length) notas.push("Los valores de " + lista(deIA.map(esc)) + " los ha estimado la IA: compruébalos con la etiqueta.");
    if (sinDatos.length) notas.push("No he sabido calcular " + lista(sinDatos.map(esc)) + ".");
    notas.push("Pesado en crudo o en seco.");
    ext.notas = notas.join(" ");
    return ext;
  }
  function catalogo() {
    var r = []; for (var id in ALIMENTOS) r.push(id + "=" + ALIMENTOS[id].n);
    for (var pid in (S.cfg.propios || {})) r.push(pid + "=" + S.cfg.propios[pid].n);
    return r.join("; ");
  }

  /* ---------- «Apúntame…» / «me he comido…»: lo que comiste de verdad, apuntado en su comida ---------- */
  var APUNTE = null;
  var RE_PICO = /\b(picoteo|picotead[oa]|picad[oa]|pique|picar|entre horas|un cacho|un trozo|una bolsa|un puñado|un punado|en la fiesta|en el brindis|viendo (una|la) peli)\b/;
  var RE_APUNTA = /^(?!no\b).*\b(apunta(me|lo|la)?|anota(me|lo|la)?|registra(me|lo)?|me (he )?(comido|tomado|bebido|zampado|metido|cenado|desayunado)|(he|ya) (comido|cenado|desayunado|merendado|tomado|bebido|picado|picoteado)|pique|me (comi|tome|bebi)|cene|desayune|merende|al final (he|me))\b/;
  /* Raciones de envase típicas, para «un kéfir», «medio bote de kéfir», «un skyr» */
  var ENVASE = { kefir: 500, skyr: 150, yogur: 125, batido: 500, leche: 250, leche_entera: 250, alpro_cereza: 150 };
  function rolDe(id) {
    var a = alimento(id), m = macros(id, 1), k = m.k || 1;
    if (a.sec === "verdura") return "v";
    if (m.p * 4 / k >= 0.3) return "p";
    if (m.c * 4 / k >= 0.5 && a.sec !== "fruta") return "c";
    return "x";
  }
  function propuestaApunta(c, q, ext) {
    if (!c.cd || !ext.ids.length) return null;
    var d = diaActivo(), L = lunesDe(d), i = idxDia(d), claves = c.cd.lista.map(function (x) { return x.key; });
    var postre = /\b(de postre|postre|ademas|tambien|encima|extra)\b/.test(q);
    var k = ext.comida || slotDe(q);
    if (k && claves.indexOf(k) < 0) k = null;
    if (!k) {
      var hechas = c.cd.lista.filter(function (x) { return x.hecho; });
      k = postre && hechas.length ? hechas[hechas.length - 1].key : c.atrasadas.length ? c.atrasadas[0].key : c.sig ? c.sig.key : claves[claves.length - 1];
    }
    var x0 = null; c.cd.lista.forEach(function (y) { if (y.key === k) x0 = y; });
    if (x0 && x0.hecho) postre = true;
    var antes = S.cfg.propios; S.cfg.propios = Object.assign({}, antes || {}, ext.propios || {});
    var items = [], faltan = [], medio = /\b(medio|media|mitad)\b/.test(q);
    ext.ids.forEach(function (id) {
      var a = alimento(id), n = ext.fijos[id];
      if (n == null) {
        if (a.u === "ud") n = medio ? 0.5 : 1;
        else if (ENVASE[id]) n = medio ? ENVASE[id] / 2 : ENVASE[id];
      }
      if (n == null) { faltan.push(corto(id)); return; }
      items.push([id, n, rolDe(id)]);
    });
    if (faltan.length) { S.cfg.propios = antes; return { cara: "atenta", t: "¿Cuánto " + (faltan.length > 1 ? "de cada cosa" : "") + "? Dímelo con gramos, así lo apunto bien: «apúntame 150 g de " + esc(faltan[0]) + "»." }; }
    var m = sumaMacros(items);
    var txt = items.map(function (it) { return "<b>" + llevaUno(it) + "</b>"; });
    S.cfg.propios = antes;
    /* Picoteo: lo de entre horas no es ninguna comida del plan; se apunta aparte y el resto del día se reajusta */
    if (!ext.comida && !slotDe(q) && (RE_PICO.test(q) || items.every(function (it) { var a = alimento(it[0]); return a.pico || a.al; }))) {
      APUNTE = { l: L, i: i, pico: true, items: items, propios: ext.propios || {} };
      var tp = "Lo apunto como <b>picoteo</b>, sin tocar tus comidas: " + lista(txt) + ".<br>" + Math.round(m.k) + " kcal · P " + Math.round(m.p) + " · HC " + Math.round(m.c) + " · G " + Math.round(m.f) + ". Lo que queda del día se reajusta solo.";
      if (ext.notas) tp += "<br><small>" + ext.notas + "</small>";
      tp += '<div class="fila b-acc"><button class="btn peq" data-a="apunta-chat">Apuntar</button><button class="btn sec peq" data-a="apunta-cambia">Es una comida</button></div>';
      return { cara: "atenta", t: tp, chips: ["¿Cómo voy hoy?", "¿Qué me toca ahora?"] };
    }
    APUNTE = { l: L, i: i, k: k, items: items, postre: postre, propios: ext.propios || {} };
    var nombre = { desayuno: "desayuno", post: "post-entreno", comida: "comida", cena: "merienda-cena" }[k];
    var t = (postre ? "Lo sumo a tu <b>" + nombre + "</b>" : "Apunto como tu <b>" + nombre + "</b> (" + esc(x0 ? x0.hora : "") + ")") + ": " + lista(txt) + ".";
    t += "<br>" + Math.round(m.k) + " kcal · P " + Math.round(m.p) + " · HC " + Math.round(m.c) + " · G " + Math.round(m.f) + ".";
    t += postre ? " El resto del día se reajusta para que cuadre." : " La marco como hecha y lo que queda del día se reajusta solo.";
    if (ext.notas) t += "<br><small>" + ext.notas + "</small>";
    t += '<div class="fila b-acc"><button class="btn peq" data-a="apunta-chat">Apuntar</button><button class="btn sec peq" data-a="apunta-cambia">Es otra comida</button></div>';
    return { cara: "feliz", t: t, chips: ["¿Cuánta proteína me falta?", "¿Qué me toca ahora?"] };
  }

  function respuestaPeso(tp, pre) {
    var t = (pre || "") + (tp ? textoPeso(tp) : "Aún no tengo ningún peso tuyo. Dímelo así: «peso 96,4».");
    if (tp && tp.propone) t += '<div class="fila b-acc"><button class="btn peq"' + attrs({ a: "kcal-ajusta", d: tp.propone }) + ">" + (tp.propone > 0 ? "Subir" : "Bajar") + " 100 kcal</button></div>";
    return { cara: tp && tp.propone ? "avisa" : "atenta", t: t, chips: ["¿Cuánta proteína me falta?", "¿Cómo voy esta semana?"] };
  }
  var INTENCIONES = [
    { id: "despensa-claras", si: /\b(me quedan?|quedan|tengo|hay)\b\D{0,12}\b(\d{2,4}) ?(g|gr|gramos|ml)? (de )?claras\b/, r: function (c, q) {
      var n = +q.match(/\b(\d{2,4}) ?(g|gr|gramos|ml)? (de )?claras\b/)[1], hoy = iso(diaActivo());
      S.despensa = S.despensa || {}; S.despensa.claras = { n: n, fecha: hoy };
      guardar();
      var hasta = siguienteCompra(hoy), pd = clarasDelDia(hoy);
      return { cara: "feliz", t: "Apuntado: <b>" + n + " g de claras</b> hasta la compra del " + fechaCorta(hasta) + ". El plan no pone más de <b>" + pd + " g al día</b>; la proteína que falte, con lo demás. Si el brick abierto caduca antes, congela lo que no vayas a gastar en táperes de 200–250 g (la clara congela bien; mira que el envase no diga «no congelar») y sácalo a la nevera la noche antes." };
    } },
    { id: "despensa-huevos", si: /\b(me quedan?|quedan|tengo|hay)\b\D{0,12}\b(\d{1,2})\b ?huevos?\b/, r: function (c, q) {
      var n = +q.match(/\b(\d{1,2})\b ?huevos?\b/)[1], hoy = iso(diaActivo());
      S.despensa = S.despensa || {}; S.despensa.huevo = { n: n, fecha: hoy };
      guardar();
      var hasta = siguienteCompra(hoy), dias = Math.round((deIso(hasta) - deIso(hoy)) / 86400000) + 1, pd = huevosDelDia(hoy);
      return { cara: "feliz", t: "Apuntado: <b>" + n + " huevos</b> hasta la compra del " + fechaCorta(hasta) + " (" + dias + " días). El plan no pone más de <b>" + pd + " al día</b>; si falta grasa, la pone otra cosa (crema de cacahuete, hidrato)." };
    } },
    { id: "peso-apunta", si: /\b(peso|pesado|pesao|pesando|bascula)\b\D{0,14}\d{2,3}([.,]\d+)?/, r: function (c, q) {
      /* «97,2» llega como «97 2» (la coma se va al normalizar) */
      var m = q.match(/\b(\d{2,3})(?:[ .](\d{1,2}))?\b/); if (!m) return null;
      var kg = m[1] + (m[2] ? "." + m[2] : "");
      if (!apuntarPeso(iso(diaActivo()), kg)) return null;
      guardar();
      return respuestaPeso(tendenciaPeso(), "Apuntado: <b>" + kg.replace(".", ",") + " kg</b> hoy. ");
    } },
    { id: "peso", si: /\b(peso|pesado|adelgaz\w*|bajando|bajo de peso|estancad\w*|bascula|kilos)\b/, r: function () { return respuestaPeso(tendenciaPeso()); } },
    { id: "apunta", si: RE_APUNTA, r: function (c, q) { var a = alimentosEn(q); return a.ids.length ? propuestaApunta(c, q, { ids: a.ids, fijos: a.fijos }) : null; } },
    { id: "otra", si: RE_OTRA, r: function (c, q) { var a = alimentosEn(q); return propuestaOtra(c, q, { ids: a.ids, fijos: a.fijos }); } },
    { id: "saludo", si: /^(hola|buenas|hey|ey|que tal|buenos dias|buenas tardes|buenas noches)\b/, r: function (c) {
      var top = evaluar(c)[0];
      return { cara: "feliz", t: "¡Hola! " + (top ? "Lo más importante ahora: <b>" + top.titulo + "</b>. " + top.texto : "Todo en orden por aquí."), chips: ["¿Qué me toca ahora?", "¿Cómo voy esta semana?"] };
    } },
    { id: "ayuda", si: /(que sabes|que puedes|ayuda|como funcionas|quien eres|que eres)/, r: function () {
      return { cara: "feliz", t: "Soy la Brasa. Leo lo que marcas en la app y te respondo con tus números: lo que te toca, la proteína y las kcal que llevas, la compra, la tanda, tus tápers, el día de mañana y cómo va tu semana. Si te saltas una comida o comes fuera, te digo cómo cuadrarlo. Todo se calcula en tu móvil.", chips: SUGE.slice(0, 4) };
    } },
    { id: "salto", si: /(me (he )?salt|no (he )?(comido|desayunado|cenado|merendado|tomado)|se me (ha )?pasad|no me (he )?dado tiempo)/, r: function (c, q) {
      if (!c.cd) return null;
      var k = slotDe(q), x = null;
      if (k) c.cd.lista.forEach(function (y) { if (y.key === k) x = y; });
      if (!x && c.atrasadas.length) x = c.atrasadas[0];
      if (!x) return { cara: "atenta", t: "¿Cuál te has saltado? Dímelo así: «me he saltado la comida».", chips: ["Me he saltado el desayuno", "Me he saltado la comida", "Me he saltado el post", "Me he saltado la cena"] };
      var fem = x.key === "comida" || x.key === "cena";
      if (x.hecho) return { cara: "atenta", t: "En Hoy, " + SLOT[x.key] + " está marcad" + (fem ? "a" : "o") + " como hech" + (fem ? "a" : "o") + ". Si no te " + (fem ? "la" : "lo") + " comiste, desmárca" + (fem ? "la" : "lo") + " para que los números cuadren." };
      /* Solo cuentan las que aún están a tiempo, no las que ya pasaron sin marcar */
      var resto = c.cd.lista.filter(function (y) { return !y.hecho && !y.fuera && y !== x && minDia(y.hora) > minDia(x.hora) && minDia(y.hora) + 75 >= c.nm; });
      var t = "Sin " + SLOT[x.key] + " pierdes unos <b>" + g(x.mac.p) + " de proteína</b> y " + num(x.mac.k) + " kcal. ";
      if (x.mac.p >= 20) t += resto.length ? "No " + (fem ? "la" : "lo") + " metas enter" + (fem ? "a" : "o") + " en la siguiente: añade solo proteína. Un skyr (16 g) o un batido de whey (25 g) con " + SLOT[resto[0].key] + " lo arregla." : "A estas horas no merece la pena recuperarl" + (fem ? "a" : "o") + " enter" + (fem ? "a" : "o") + ": un skyr o un batido si te apetece, y mañana normal.";
      else t += "Es poca cosa: sigue el plan como está.";
      if (x.key === "post" && c.dia && c.dia.gym) t += " Si es por la hora del post, puedes moverla en Ajustes › Horarios.";
      if (c.saltos[x.key] >= 2) t += " Ojo: es la " + (c.saltos[x.key] + 1) + "ª vez en una semana que se te escapa " + SLOT[x.key] + ".";
      return { cara: "avisa", t: t, chips: ["¿Cuánta proteína me falta?", "¿Qué me toca ahora?"] };
    } },
    { id: "fuera", si: /(fuera|restaurante|menu del dia|\bbar\b|pedir|pedido|glovo|just eat|burger|hamburguesa|pizza|kebab|sushi|me invitan)/, r: function (c) {
      var t = "Para que cuadre: en Hoy, abre esa comida y pulsa <b>No la cocino yo</b>; luego cuéntale a Claude qué comiste y el resto del día se reajusta solo. ";
      t += "Para elegir: proteína clara (plancha, guiso, pescado, pollo), verdura o ensalada de guarnición, y pan o patatas solo si es el hidrato de esa comida. Lo que más descuadra: fritos, salsas y el postre.";
      if (c.fuera7 >= 2) t += " Llevas " + veces(c.fuera7) + " fuera esta semana" + (c.fueraExtra7 > 300 ? ", unas " + num(Math.round(c.fueraExtra7 / 50) * 50) + " kcal de más" : "") + ".";
      if (c.tapers.length === 0 && c.cd) { var ref = null; c.cd.lista.forEach(function (x) { if (!ref && !x.hecho && x.ref.batch) ref = x; }); if (ref) t += " Si el plato de hoy ya estaba hecho, al marcar fuera te lo guardo como táper para otro día."; }
      return { cara: "atenta", t: t };
    } },
    { id: "hambre", si: /(hambre|picar|antojo|ansiedad|me apetece algo|algo dulce)/, r: function (c) {
      if (!c.cd) return null;
      var rk = c.obj.k ? c.obj.k - c.cd.tot.k : 0, t;
      var falta = c.sig ? minDia(c.sig.hora) - c.nm : 0;
      t = !c.sig ? "" : falta > 75 ? "Lo siguiente es " + SLOT[c.sig.key] + " a las " + esc(c.sig.hora) + ". Si es hambre de verdad, adelántal" + (c.sig.key === "comida" || c.sig.key === "cena" ? "a" : "o") + ": mejor eso que picar. " : "Queda poco para " + SLOT[c.sig.key] + " (" + esc(c.sig.hora) + "): aguanta un poco y no piques. ";
      if (rk > 150) t += "Hoy te sobran unas " + num(rk) + " kcal en el plan: una fruta o un skyr caben sin problema.";
      else t += "El plan de hoy ya cubre tus kcal. Si es hambre de verdad, tira de lo que llena y apenas suma: skyr, pepino, tomate, una infusión o un caldo.";
      if (c.dia && c.dia.gym && c.nm < c.gymM + 120 && c.nm > c.gymM) t += " Has entrenado hace poco: es normal tener más hambre.";
      return { cara: "atenta", t: t };
    } },
    { id: "sueno", si: /(dormi|sueno|cansad|agotad|energia|sin fuerzas|reventad|mueve|moviendo|activa)/, r: function (c) {
      var e = c.en; if (!e) return null;
      var hd = Math.floor(e.despierto / 60), t;
      if (e.real) t = "Has dormido " + String(e.h).replace(".", ",") + " h" + (e.h < 6 ? ", poco," : "") + " y llevas " + hd + " h despierto. ";
      else t = "No tengo tu sueño (lo manda el Atajo de Salud: mira Ajustes › La Brasa · sueño). Por tu turno calculo que llevas unas " + hd + " h despierto. ";
      t += e.real && e.h < 6 && e.v < 0.5 ? "Por eso me ves apagada. Con poco sueño el hambre engaña más: agua, proteína en cada comida y la cena a su hora; esta noche, a la cama antes." :
        e.v < 0.3 ? "Por eso me ves apagada: hoy toca no complicarse, cenar a tu hora y a la cama sin pantallas." :
        e.v > 0.8 ? "Por eso voy con chispa: buen día para entrenar fuerte y no saltarse nada." :
        "Vamos bien de energía; si a media tarde te da el bajón, que sea agua y proteína, no azúcar.";
      return { cara: e.v < 0.3 || (e.real && e.h < 6) ? "cansada" : e.v > 0.8 ? "chispa" : "atenta", t: t };
    } },
    { id: "proteina", si: /(prote|proteina)/, r: function (c) {
      if (!c.cd) return null;
      var lleva = c.hoyD.reg.p, falta = Math.max(0, c.obj.p - lleva), queda = 0, atr = 0;
      /* Lo que queda por delante, separado de lo que ya pasó sin marcar (puede que lo comieras y no lo marcaras) */
      c.cd.lista.forEach(function (x) { if (x.hecho || (x.fuera && x.ext && x.ext.mac)) return; if (c.atrasadas.indexOf(x) >= 0) atr += x.mac.p; else queda += x.mac.p; });
      var t = "Llevas <b>" + g(lleva) + "</b> de " + c.obj.p + ". ";
      if (falta <= 5) t += "Proteína cumplida por hoy.";
      else {
        t += "Te faltan " + g(falta) + ". ";
        if (queda) t += "Lo que te queda por delante suma " + g(queda) + (lleva + queda >= c.obj.p - 5 ? ": llegas sin hacer nada más." : ", así que te quedarías en " + g(lleva + queda) + "." + (c.obj.p - lleva - queda <= 45 ? " Un skyr (16 g) o un batido (25 g) lo cierra." : atr ? "" : " Hoy no llegas: no intentes meterla de golpe, mañana normal."));
        if (atr) t += " Además tienes " + lista(c.atrasadas.map(function (x) { return SLOT[x.key]; })) + " sin marcar (" + g(atr) + "): si las comiste, márcalas y el número sube.";
      }
      if (c.cd.pendiente) t += " Ojo: hay una comida de fuera sin calcular que no cuenta todavía.";
      if (c.protMedia != null) t += c.llenos7 === 1 ? " El último día que registraste entero hiciste " + g(c.protMedia) + "." : " Tu media en los " + c.llenos7 + " días completos de esta semana: " + g(c.protMedia) + ".";
      return { cara: falta <= 5 ? "feliz" : "atenta", t: t };
    } },
    { id: "macros", si: /(caloria|kcal|hidrato|carbo|grasa|macros)/, r: function (c, q) {
      if (!c.cd) return null;
      var co = c.cd.com, t = c.cd.tot, hc = carbsObjetivo();
      var r = "Marcado hasta ahora: " + num(co.k) + " kcal, " + g(co.p) + " de proteína, " + g(co.c) + " de hidrato y " + g(co.f) + " de grasa. ";
      r += "El día entero, según el plan: " + num(t.k) + " kcal (objetivo " + num(c.obj.k) + "), " + g(t.c) + " de hidrato (" + num(hc) + ") y " + g(t.f) + " de grasa (" + c.obj.f + ").";
      if (c.obj.k && t.k > c.obj.k + 150) r += " Hoy vas por encima por lo de fuera; ya he recortado lo que queda.";
      if (/hidrato|carbo/.test(q) && c.dia) r += c.dia.gym ? " Como entrenas, el hidrato se carga en el desayuno y el post." : " Sin gym, el hidrato se reparte entre comida y cena.";
      return { cara: "atenta", t: r };
    } },
    { id: "manana", si: /./, test: function (q) { return esManana(q); }, r: function (c, q) {
      var m = dia(1);
      if (!m.cd) return { cara: "atenta", t: "Mañana aún no está planificado. Elige tu turno de la semana que viene y te lo monto.", chips: ["¿Cómo voy esta semana?"] };
      var k = slotDe(q), T = TURNOS[m.cd.dia.t];
      if (k) { var x = null; m.cd.lista.forEach(function (y) { if (y.key === k) x = y; }); if (x) return { cara: "atenta", t: "Mañana · " + infoComida(x, m.cd.dia) }; }
      var t = "Mañana, " + DIAS[m.i].toLowerCase() + ": " + (m.cd.dia.t === "l" ? "día libre" : "turno de " + T.n.toLowerCase()) + (m.cd.dia.gym ? ", gym a las " + esc(m.cd.gymHora) : ", sin gym") + ".<br>";
      t += m.cd.lista.map(function (x) { return esc(x.hora) + " · " + esc(x.ref.n); }).join("<br>");
      var pm = paraManana(c.d); if (pm.length) t += "<br><br>Esta noche: " + pm.map(esc).join(" ");
      return { cara: m.cd.dia.t === "n" ? "dormida" : "atenta", t: t };
    } },
    { id: "receta", si: /(como (lo |la |las |los |se )?(hago|preparo|cocino|hace|monto)|receta|pasos|instrucciones|van sol|a palo seco|con que (lo |la |las |los )?(acompan|como))/, r: function (c, q) {
      if (!c.cd) return null;
      var k = slotDe(q) || (c.sig && c.sig.key), x = null;
      c.cd.lista.forEach(function (y) { if (y.key === k) x = y; });
      if (!x) return null;
      return { cara: "atenta", t: infoComida(x, c.dia, true), chips: ["¿Qué hay mañana?", "¿Cuánta proteína me falta?"] };
    } },
    { id: "slot", si: /(desayun|post|merienda|comida|cena|ceno|ceno|como hoy|que como)/, r: function (c, q) {
      if (!c.cd) return null;
      var k = slotDe(q) || (c.sig && c.sig.key), x = null;
      c.cd.lista.forEach(function (y) { if (y.key === k) x = y; });
      if (!x) return null;
      return { cara: "atenta", t: infoComida(x, c.dia), chips: ["¿Cómo lo hago?", "¿Qué hay mañana?"] };
    } },
    { id: "ahora", si: /(toca|ahora|siguiente|proxima|que hago|que me toca)/, r: function (c) {
      if (!c.cd) return null;
      if (c.atrasadas.length) return { cara: "avisa", t: "Antes: tienes " + lista(c.atrasadas.map(function (x) { return SLOT[x.key]; })) + " sin marcar. " + (c.sig ? "Lo siguiente: " + infoComida(c.sig, c.dia) : ""), chips: ["Me he saltado una comida"] };
      if (!c.sig) return { cara: "feliz", t: "Nada más por hoy. " + (c.hechas >= c.nT ? "Día cerrado." : "Lo que falta ya pasó de hora.") };
      return { cara: "atenta", t: infoComida(c.sig, c.dia) };
    } },
    { id: "semana", si: /(semana|como voy|resumen|que tal voy|progreso|balance)/, r: function (c) {
      if (!c.h7.length) return { cara: "atenta", t: "Todavía no tengo días anteriores que leer. Marca lo que comas y en unos días te hago el resumen." };
      var t = "En tus últimos " + c.h7.length + " días: <b>" + c.completos7 + " con el plan hecho</b>";
      if (c.vacios7) t += ", " + c.vacios7 + " sin nada marcado";
      t += ". ";
      if (c.protMedia != null) t += (c.llenos7 === 1 ? "Proteína de " + g(c.protMedia) + " en el único día que registraste entero" : "Proteína media de " + g(c.protMedia) + " en los " + c.llenos7 + " días registrados enteros") + " (objetivo " + c.obj.p + "). ";
      if (c.fuera7) t += "Comiste fuera " + veces(c.fuera7) + ". ";
      if (c.masSaltada && c.saltos[c.masSaltada] >= 2) t += "La que más se te escapa es " + SLOT[c.masSaltada] + " (" + veces(c.saltos[c.masSaltada]) + "). ";
      t += c.racha ? "Racha actual: " + c.racha + (c.racha === 1 ? " día." : " días.") : "Sin racha ahora mismo: empieza hoy.";
      var top = evaluar(c).filter(function (r) { return r.p >= 46 && r.p <= 58; })[0];
      if (top) t += "<br><br><b>" + top.titulo + ".</b> " + top.texto;
      return { cara: c.completos7 >= 5 ? "feliz" : "atenta", t: t };
    } },
    { id: "racha", si: /(racha|seguidos|constancia)/, r: function (c) {
      var b = mejorRacha();
      return { cara: c.racha >= 3 ? "feliz" : "atenta", t: (c.racha ? "Llevas <b>" + (c.racha === 1 ? "1 día" : c.racha + " días seguidos") + "</b>." : "Ahora mismo no tienes racha.") + (b > c.racha ? " Tu mejor marca de los últimos meses: " + (b === 1 ? "1 día" : b + " días") + "." : c.racha ? " Es tu mejor marca de los últimos meses." : "") + " Cuenta un día cuando marcas 3 de las 4 comidas." };
    } },
    { id: "compra", si: /(compra|super|mercadona|lista|comprar)/, r: function (c) {
      var L = c.L, sig = sumaDias(L, 7), out = [];
      [sig, L].forEach(function (w) {
        if (!S.semanas[w]) return;
        var inf = infoCompra(w), lc = listaCompra(w) || [], q = lc.filter(function (x) { return !x.desp && !x.ok && x.compra > 0; });
        if (inf.compra < c.hoy && !q.length) return;
        out.push((w === L ? "Esta semana" : "La semana que viene") + ": compra el " + DIAS[idxDia(deIso(inf.compra))].toLowerCase() + " " + fechaCorta(inf.compra) + (inf.compraHora ? " · " + esc(inf.compraHora) : "") + ". " + (q.length ? q.length + " productos sin marcar: " + q.slice(0, 6).map(function (x) { return esc(x.a.n).toLowerCase(); }).join(", ") + (q.length > 6 ? "…" : ".") : "Lista marcada entera."));
      });
      return { cara: "atenta", t: out.length ? out.join("<br><br>") : "No tienes compra pendiente." };
    } },
    { id: "tanda", si: /(tanda|cocinar|batch|preparar|cocino)/, r: function (c) {
      var tn = c.sem ? tandaSemana(c.L) : null;
      if (!tn || !tn.lotes.length) return { cara: "atenta", t: "Esta semana no hay tanda." };
      var st = S.tanda[c.L] || {}, pend = tn.lotes.filter(function (l) { return !st[l.p.id]; });
      return { cara: pend.length ? "avisa" : "feliz", t: "Tanda del " + fechaCorta(tn.info.prep) + ": " + tn.lotes.map(function (l) { return esc(l.p.n) + " (" + l.raciones.length + ")"; }).join(", ") + ". " + (pend.length ? pend.length + " sin hacer todavía." : "Hecha entera.") };
    } },
    { id: "taper", si: /(taper|tupper|nevera|congelador|sobras)/, r: function (c) {
      var t = c.tapers.length ? "Tienes " + c.tapers.map(function (tp) { return esc(tp.p.n) + " (" + (tp.dias === 0 ? "de hoy" : tp.dias === 1 ? "de ayer" : "de hace " + tp.dias + " días") + ")"; }).join(", ") + "." + (c.taperViejo ? " El de " + c.taperViejo.dias + " días, " + (c.taperViejo.dias >= 4 ? "mejor tíralo." : "gástalo hoy.") : "") : "No tienes tápers guardados.";
      var sc = sacarCongelador(c.d); if (sc.length) t += " Esta noche pasa a la nevera: " + sc.map(function (x) { return esc(x.p.n).toLowerCase(); }).join(", ") + ".";
      return { cara: c.taperViejo ? "avisa" : "atenta", t: t };
    } },
    { id: "gym", si: /(gym|gimnasio|entreno|entrenar|entrenamiento|pesas)/, r: function (c) {
      if (!c.dia) return null;
      if (!c.dia.gym) return { cara: "atenta", t: "Hoy no entrenas. El hidrato baja un poco y se reparte entre comida y cena; la proteína se queda igual." };
      var t = "Hoy entrenas a las <b>" + esc(c.cd.gymHora) + "</b>. ";
      if (c.nm < c.gymM) t += "Antes va " + SLOT[c.cd.lista[0].key] + ", con más hidrato para rendir. Después, el post-entreno: " + (c.post ? esc(c.post.ref.n).toLowerCase() + ", " + g(c.post.mac.p) + " de proteína." : "");
      else if (!c.post || c.post.hecho) t += "Post-entreno hecho. Bien.";
      else if (c.nm > c.gymM + 75) t += "El post-entreno (" + esc(c.post.ref.n).toLowerCase() + ") no lo veo marcado. Si lo tomaste, márcalo.";
      else t += "Ahora toca el post-entreno: " + esc(c.post.ref.n).toLowerCase() + ", " + g(c.post.mac.p) + " de proteína.";
      return { cara: "atenta", t: t };
    } },
    { id: "turno", si: /(turno|horario|trabajo|noche|dormir|sueno)/, r: function (c) {
      if (!c.dia) return null;
      var T = TURNOS[c.t], H = horario(c.cd.ht);
      var t = (c.t === "l" ? "Hoy libras" : "Hoy turno de " + T.n.toLowerCase()) + ". Horario de comidas: " + c.cd.lista.map(function (x) { return SLOT[x.key].replace(/^(el|la) /, "") + " " + esc(x.hora); }).join(", ") + ".";
      if (c.t === "n") t += " La fuerte es antes de entrar; la de madrugada, ligera.";
      if (c.man && c.man.t !== c.t) t += " Mañana cambias a " + (c.man.t === "l" ? "libre" : TURNOS[c.man.t].n.toLowerCase()) + ".";
      return { cara: c.t === "n" ? "dormida" : "atenta", t: t };
    } },
    { id: "gracias", si: /(gracias|genial|perfecto|vale|ok\b|guay|crack)/, r: function () { return { cara: "feliz", t: "Para eso estoy. 🔥" }; } }
  ];

  function responder(texto) {
    var q = norm(texto), c = leer();
    if (!q) return null;
    /* «Hola, ¿qué ceno?» responde a la pregunta; «hola» a secas, saluda */
    var resto = q.replace(/^(hola|buenas( tardes| noches)?|buenos dias|hey|ey|que tal)\b\s*/, "");
    if (resto && resto !== q) q = resto;
    for (var n = 0; n < INTENCIONES.length; n++) {
      var it = INTENCIONES[n];
      if (it.test ? !it.test(q) : !it.si.test(q)) continue;
      try { var r = it.r(c, q); if (r) { r.id = it.id; return r; } } catch (e) { if (window.console) console.warn("Brasa · " + it.id, e); }
    }
    if (!c.cd) return { cara: "atenta", t: "Aún no tienes la semana montada. Elige tu turno en Hoy y empiezo a leerte.", id: "nada" };
    return { cara: "atenta", id: "nada", t: "Eso no lo sé leer todavía. Pregúntame por tu día, la proteína, lo que te toca, mañana, la compra, la tanda, los tápers o cómo va tu semana.", chips: SUGE.slice(0, 4) };
  }

  return { pendiente: function () { return PEND; }, apunte: function () { return APUNTE; }, limpiaApunte: function () { APUNTE = null; }, contexto: contexto, enviar: enviar, responder: responder, sugerencias: SUGE, norm: norm, svg: svg, leer: leer, evaluar: evaluar, tarjeta: tarjeta, hoja: hoja, reglas: REGLAS, noche: noche, animo: animo, energia: energia };
})();
