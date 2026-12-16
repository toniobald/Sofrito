// Sofrito para Scriptable: widget con la próxima comida y avisos a la hora exacta.
// Lee tu plan de cocina.json (tu repo privado) y usa el mismo motor que la app,
// así que las cantidades y kcal son las mismas que ves en Hoy.
// El repositorio y el token se guardan solo en este iPhone (Llavero de Scriptable).

const APP = "https://toniobald.github.io/Sofrito/";
const AVISO_MIN = 10;        // minutos antes de cada comida
const HORAS_AVISOS = 36;     // cuántas horas por delante se programan
const NOMBRE = { desayuno: "Desayuno", post: "Merienda", comida: "Comida", cena: "Cena" };
/* Como en la app: tras el gym es «Post-entreno»; sin gym, «Merienda» */
const nombreDe = (x, gym) => x.key === "post" && gym ? "Post-entreno" : NOMBRE[x.key];
const C = { fuego: new Color("#EC4C1E"), fuego2: new Color("#CF2A18"), papel: new Color("#FBF7F2"), tinta: new Color("#1F1A17"), blanco: Color.white() };

const fm = FileManager.local(), dir = fm.joinPath(fm.cacheDirectory(), "sofrito");
if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
const cache = n => fm.joinPath(dir, n);

/* ---------- Conexión (solo la primera vez) ---------- */
async function conexion() {
  if (Keychain.contains("sofrito-repo") && Keychain.contains("sofrito-token"))
    return { repo: Keychain.get("sofrito-repo"), token: Keychain.get("sofrito-token") };
  if (!config.runsInApp) return null;
  const a = new Alert();
  a.title = "Conectar Sofrito";
  a.message = "El mismo repositorio privado y token que usas en Ajustes › Copia en GitHub. Se guardan solo en este iPhone.";
  a.addTextField("usuario/repositorio", "toniobald/Sofrito-Datos");
  a.addSecureTextField("Token", "");
  a.addAction("Guardar"); a.addCancelAction("Cancelar");
  if ((await a.present()) === -1) return null;
  const repo = a.textFieldValue(0).trim(), token = a.textFieldValue(1).trim();
  if (!repo || !token) return null;
  Keychain.set("sofrito-repo", repo); Keychain.set("sofrito-token", token);
  return { repo, token };
}

/* ---------- Descargas con copia local para cuando no hay red ---------- */
async function texto(url, nombre, cab) {
  try {
    const r = new Request(url); r.timeoutInterval = 15;
    if (cab) r.headers = cab;
    const t = await r.loadString();
    if (r.response.statusCode >= 200 && r.response.statusCode < 300) { fm.writeString(cache(nombre), t); return t; }
    throw new Error("HTTP " + r.response.statusCode);
  } catch (e) {
    if (fm.fileExists(cache(nombre))) return fm.readString(cache(nombre));
    throw e;
  }
}

async function cargar(cx) {
  /* Sin conexión (el Llavero no se abre con el iPhone bloqueado: así es como corre el atajo de Salud de madrugada)
     se usa la última copia de tu plan, la que bajó el widget o el script la última vez que el iPhone estaba desbloqueado */
  const datos = JSON.parse(cx ? await texto("https://api.github.com/repos/" + cx.repo + "/contents/cocina.json", "cocina.json",
    { Authorization: "Bearer " + cx.token, Accept: "application/vnd.github.raw", "X-GitHub-Api-Version": "2022-11-28" })
    : fm.readString(cache("cocina.json")));
  let src = "";
  for (const f of ["data.js", "recetas.js", "engine.js"]) src += (await texto(APP + "js/" + f + "?v=" + Date.now(), f)) + "\n";
  /* El motor de la app, aislado: S es su estado */
  const M = new Function("datos", src + `
    /* La racha usa diaActivo() de la app: aquí una copia */
    function ahora() { return new Date(); }
    function diaActivo() {
      var d = ahora(), hoy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      if (d.getHours() >= 6) return hoy;
      var ay = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1), sem = S && S.semanas[lunesDe(ay)];
      if (!sem) return hoy;
      var dia = sem.dias[idxDia(ay)], h = horario(dia.t);
      return minutos(h.cena) < 360 || dia.t === "n" ? ay : hoy;
    }
    S = estadoInicial(); for (var k in datos) S[k] = datos[k];
    var c0 = estadoInicial().cfg; for (var c in c0) if (S.cfg[c] === undefined) S.cfg[c] = c0[c];
    return { S: S, comidasDia: comidasDia, lunesDe: lunesDe, idxDia: idxDia, iso: iso, deIso: deIso,
      minutos: minutos, desdeDia: desdeDia, horario: horario, TURNOS: TURNOS, sumaDias: sumaDias,
      carbsObjetivo: typeof carbsObjetivo === "function" ? carbsObjetivo : null, racha: typeof racha === "function" ? racha : null,
      sacarCongelador: sacarCongelador, tandaSemana: tandaSemana, infoCompra: infoCompra, plato: plato, listaCompra: listaCompra };
  `)(datos);
  return M;
}

/* ---------- Cálculos ---------- */
function fechaHora(M, d, hora) {
  const m = M.minutos(hora), x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(m / 60), m % 60);
  if (m < 360) x.setDate(x.getDate() + 1); /* las 03:00 de un día son la madrugada del siguiente */
  return x;
}
function diaActivo(M, ahora) {
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  if (ahora.getHours() >= 6) return hoy;
  const ay = new Date(hoy); ay.setDate(ay.getDate() - 1);
  const sem = M.S.semanas[M.lunesDe(ay)]; if (!sem) return hoy;
  const dia = sem.dias[M.idxDia(ay)];
  return M.minutos(M.horario(dia.t).cena) < 360 || dia.t === "n" ? ay : hoy;
}
function comidasDe(M, d) {
  const L = M.lunesDe(d), i = M.idxDia(d), sem = M.S.semanas[L];
  if (!sem || i < M.desdeDia(sem)) return null;
  return M.comidasDia(L, i);
}
function proximas(M, ahora) {
  const r = [], hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  for (const off of [-1, 0, 1]) {
    const d = new Date(hoy); d.setDate(d.getDate() + off);
    const cd = comidasDe(M, d); if (!cd) continue;
    for (const x of cd.lista) {
      if (x.hecho || x.fuera) continue;
      const t = fechaHora(M, d, x.hora);
      if (t > ahora) r.push({ x, t, gym: !!cd.dia.gym, id: "sofrito-" + M.iso(d) + "-" + x.key });
    }
  }
  return r.sort((a, b) => a.t - b.t);
}

/* ---------- Avisos locales a la hora exacta ----------
   Ajustes › Avisos › «En el iPhone»: este script programa todos (comidas, para mañana, compra, tanda, planificar)
   según los interruptores de la app, y GitHub deja de mandarlos. Con «Avisos web» no programa nada.
   Sin elegir (versión anterior): solo las comidas. */
function avisoEn(id, cuando, titulo, cuerpo, tab) {
  const no = new Notification();
  no.identifier = id; no.threadIdentifier = "sofrito";
  no.title = titulo; no.body = cuerpo;
  no.openURL = APP + "?tab=" + (tab || "hoy"); no.sound = "default";
  no.setTriggerDate(cuando);
  return no;
}
function hhmm(M, d, hora) { const m = M.minutos(hora); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(m / 60), m % 60); }
function avisosExtra(M, ahora, limite) {
  const S = M.S, av = S.cfg.avisos || {}, on = k => av[k] !== false, out = [];
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  const vale = t => t > ahora && t <= limite;
  /* Para mañana, a las 21:00 */
  if (on("manana")) for (const off of [0, 1]) {
    const d = new Date(hoy); d.setDate(d.getDate() + off);
    const t = hhmm(M, d, "21:00"); if (!vale(t)) continue;
    const r = [], man = new Date(d); man.setDate(man.getDate() + 1);
    try { M.sacarCongelador(d).forEach(x => r.push("Saca del congelador " + x.p.n.toLowerCase())); } catch (e) {}
    const L = M.lunesDe(man), sem = S.semanas[L];
    if (sem) {
      const dia = sem.dias[M.idxDia(man)], k = M.TURNOS[dia.t] && M.TURNOS[dia.t].trabajo;
      if (k && !dia.fuera[k]) {
        const p = M.plato(dia[k]), tn = M.tandaSemana(L) || { lotes: [] };
        if (!tn.lotes.some(l => l.p.id === p.id)) r.push("Prepara el táper: " + p.n.toLowerCase() + " (" + p.min + " min)");
      }
    }
    if (r.length) out.push(avisoEn("sofrito-m-" + M.iso(d), t, "Para mañana", r.join(". ") + ".", "hoy"));
  }
  /* Compra y tanda, una hora antes */
  if (on("compra")) for (const L of [M.lunesDe(hoy), M.sumaDias(M.lunesDe(hoy), 7)]) {
    if (!S.semanas[L]) continue;
    const info = M.infoCompra(L);
    if (/^\d\d:\d\d$/.test(info.compraHora || "") && !compraHecha(M, L)) {
      const t = new Date(hhmm(M, M.deIso(info.compra), info.compraHora).getTime() - 3600e3);
      if (vale(t)) out.push(avisoEn("sofrito-k-" + L, t, "Hoy toca compra · " + info.compraHora, "La lista está en la pestaña Compra.", "compra"));
    }
    const tn = M.tandaSemana(L);
    if (tn && tn.lotes.length && !tandaHecha(M, L) && /^\d\d:\d\d$/.test(info.prepHora || "")) {
      const t = new Date(hhmm(M, M.deIso(info.prep), info.prepHora).getTime() - 3600e3);
      const mins = tn.lotes.reduce((a, l) => a + (l.p.min || 0), 0);
      if (vale(t)) out.push(avisoEn("sofrito-t-" + L, t, "Hoy toca tanda · " + info.prepHora, tn.lotes.length + (tn.lotes.length === 1 ? " plato" : " platos") + ", unos " + mins + " min en total.", "cocina"));
    }
  }
  /* Planificar: la semana que viene sin turno */
  if (on("planificar")) {
    const L = M.lunesDe(hoy), sig = M.sumaDias(L, 7);
    if (!S.semanas[sig] && !(S.cal || {})[sig]) {
      let t = hhmm(M, M.deIso(M.sumaDias(L, S.cfg.planDia == null ? 4 : S.cfg.planDia)), S.cfg.planHora || "18:00");
      if (t <= ahora) { /* ya ha pasado: recuérdalo a las 20:30 (o mañana a las 10:30) */
        t = hhmm(M, hoy, "20:30");
        if (t <= ahora) { const m = new Date(hoy); m.setDate(m.getDate() + 1); t = hhmm(M, m, "10:30"); }
      }
      if (vale(t)) out.push(avisoEn("sofrito-p-" + sig, t, "¿Qué turno tienes la semana que viene?", "Dímelo y te preparo el menú y la compra.", "semana"));
    }
  }
  return out;
}
async function programarAvisos(M, lista, ahora) {
  const pend = await Notification.allPending();
  const nuestros = pend.filter(n => (n.identifier || "").indexOf("sofrito-") === 0).map(n => n.identifier);
  if (nuestros.length) Notification.removePending(nuestros);
  const av = M.S.cfg.avisos || {}, canal = av.canal;
  if (canal === "web") return 0;
  const limite = new Date(ahora.getTime() + HORAS_AVISOS * 3600e3), todo = [];
  if (canal !== "iphone" || av.comidas !== false) for (const p of lista) {
    const cuando = new Date(p.t.getTime() - AVISO_MIN * 60e3);
    if (cuando <= ahora || p.t > limite) continue;
    todo.push(avisoEn(p.id, cuando, nombreDe(p.x, p.gym) + " a las " + p.x.hora,
      p.x.ref.n + (p.x.trabajo ? " · del táper" : p.x.tipo === "plato" && p.x.ref.min ? " · " + p.x.ref.min + " min" : "") +
      " · " + Math.round(p.x.mac.k) + " kcal, P " + Math.round(p.x.mac.p), "hoy"));
  }
  if (canal === "iphone") { try { avisosExtra(M, ahora, limite).forEach(n => todo.push(n)); } catch (e) {} }
  for (const n of todo) await n.schedule();
  return todo.length;
}

/* ---------- Salud (vía Atajos) ----------
   El atajo «Sofrito Salud» ejecuta este script con el parámetro "salud".
   Devuelve las comidas marcadas como hechas (hoy y ayer) que aún no se han apuntado,
   con su hora, y las recuerda para no apuntarlas dos veces. */
function pendientesSalud(M, ahora) {
  const f = cache("salud.json");
  let hechas = {};
  try { if (fm.fileExists(f)) hechas = JSON.parse(fm.readString(f)); } catch (e) {}
  if (!hechas || typeof hechas !== "object") hechas = {};
  const out = [], hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  for (const off of [-2, -1, 0]) {
    const d = new Date(hoy); d.setDate(d.getDate() + off);
    const cd = comidasDe(M, d); if (!cd) continue;
    for (const x of cd.lista) {
      const id = M.iso(d) + "-" + x.key;
      if (!x.hecho || hechas[id] || (x.fuera && !(x.ext && x.ext.mac))) continue;
      /* El tupper de madrugada (03:00) es del día de la app que lo cierra, no del siguiente: a Salud va a las 23:59
         de ese día, para que cada día de Salud (de 00:00 a 00:00) sume lo mismo que el día de la app */
      let t = M.minutos(x.hora) < 360 ? new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59) : fechaHora(M, d, x.hora);
      if (t > ahora) t = ahora;
      const p2 = n => (n < 10 ? "0" : "") + n;
      out.push({ id, nombre: NOMBRE[x.key] + ": " + (x.fuera ? (x.ext.plato || "comida de fuera") : x.ref.n),
        fecha: t.getFullYear() + "-" + p2(t.getMonth() + 1) + "-" + p2(t.getDate()) + " " + p2(t.getHours()) + ":" + p2(t.getMinutes()),
        kcal: Math.round(x.mac.k), prot: Math.round(x.mac.p), hc: Math.round(x.mac.c), grasa: Math.round(x.mac.f) });
      hechas[id] = M.iso(d);
    }
    /* El picoteo (lo de entre horas) va tal cual, cada cosa una vez; el de madrugada, a las 23:59 de su día como el tupper */
    (cd.pico || []).forEach(function (x) {
      const id = M.iso(d) + "-pico-" + (x.t || x.n);
      if (hechas[id] || !x.mac) return;
      const hm = x.h ? M.minutos(x.h) : 23 * 60 + 59;
      let t = hm < 360 ? new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59) : new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(hm / 60), hm % 60);
      if (t > ahora) t = ahora;
      const p2 = n => (n < 10 ? "0" : "") + n;
      out.push({ id, nombre: "Picoteo: " + x.n, fecha: t.getFullYear() + "-" + p2(t.getMonth() + 1) + "-" + p2(t.getDate()) + " " + p2(t.getHours()) + ":" + p2(t.getMinutes()),
        kcal: Math.round(x.mac.k), prot: Math.round(x.mac.p), hc: Math.round(x.mac.c), grasa: Math.round(x.mac.f) });
      hechas[id] = M.iso(d);
    });
  }
  /* Olvida lo de hace más de una semana */
  const corte = new Date(hoy); corte.setDate(corte.getDate() - 7);
  for (const k in hechas) if (M.deIso(hechas[k]) < corte) delete hechas[k];
  fm.writeString(f, JSON.stringify(hechas));
  return out;
}

/* ---------- Widget: estilo Lar (Piedra) ----------
   Piedra cálida de fondo, tinta oscura, Bodoni para lo grande (viene en iOS), mono para los números
   y el bloque oscuro del día con el anillo de proteína. La Brasa se sienta en el borde del bloque:
   los widgets de iOS no se pueden animar, así que en cada refresco cambia de sitio y de cara según tu día. */
const P = {
  piedra1: new Color("#E6DFD4"), piedra2: new Color("#D3CABD"), tinta: new Color("#24201C"), mute: new Color("#6B6259"),
  suave: new Color("#24201C", 0.12), fuego: new Color("#E8622C"), fuegoT: new Color("#B4481C"), bloque: new Color("#17130F"),
  blanco: Color.white(), blanco2: new Color("#FFFFFF", 0.62), blanco3: new Color("#FFFFFF", 0.16), ok: new Color("#3F7A55")
};
/* Compatibilidad con lo de abajo (pantalla de bloqueo) */
const BL = Color.white(), BL2 = new Color("#FFFFFF", 0.72), BL3 = new Color("#FFFFFF", 0.26);
const DIAS_C = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];

function fondo(w) {
  const g = new LinearGradient(); g.colors = [P.piedra1, P.piedra2]; g.locations = [0, 1];
  g.startPoint = new Point(0, 0); g.endPoint = new Point(1, 1); w.backgroundGradient = g;
}
function F(tipo, size) {
  if (tipo === "serif") return new Font("BodoniSvtyTwoITCTT-Book", size);
  if (tipo === "serifI") return new Font("BodoniSvtyTwoITCTT-BookIta", size);
  if (tipo === "mono") return Font.mediumMonospacedSystemFont(size);
  if (tipo === "bold") return Font.boldSystemFont(size);
  if (tipo === "semi") return Font.semiboldSystemFont(size);
  if (tipo === "num") return Font.boldRoundedSystemFont(size);
  return Font.mediumSystemFont(size);
}
function txt(st, s, size, tipo, color, lineas) {
  const t = st.addText(String(s)); t.font = F(tipo, size); t.textColor = color || P.tinta;
  t.lineLimit = lineas || 1; t.minimumScaleFactor = 0.75;
  return t;
}
function fila(st, esp) { const f = st.addStack(); f.layoutHorizontally(); f.centerAlignContent(); if (esp != null) f.spacing = esp; return f; }
function col(st, esp) { const c = st.addStack(); c.layoutVertically(); if (esp != null) c.spacing = esp; return c; }
const n0 = x => Math.round(x).toLocaleString("es-ES");

/* ---------- La Brasa en el widget ---------- */
async function imagenBrasa(cara, pal) {
  const nombre = cara + (pal ? "-" + pal : "") + ".png", f = cache("brasa-" + nombre);
  if (fm.fileExists(f)) return fm.readImage(f);
  try { const r = new Request(APP + "img/brasa/" + nombre); r.timeoutInterval = 10; const img = await r.loadImage(); fm.writeImage(f, img); return img; }
  catch (e) { return null; }
}
/* El sueño que manda el Atajo de Salud (sueno/AAAA-MM-DD.json en tu repo), si lo hay */
async function suenoReciente(cx, ahora) {
  const p2 = n => (n < 10 ? "0" : "") + n, fecha = d => d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
  let mejor = null;
  for (const d of [ahora, new Date(ahora.getTime() - 864e5)]) {
    try {
      const r = new Request("https://api.github.com/repos/" + cx.repo + "/contents/sueno/" + fecha(d) + ".json"); r.timeoutInterval = 8;
      r.headers = { Authorization: "Bearer " + cx.token, Accept: "application/vnd.github.raw", "X-GitHub-Api-Version": "2022-11-28" };
      const t = await r.loadString(); if (r.response.statusCode !== 200) continue;
      const j = JSON.parse(t), a = new Date(j.inicio), b = new Date(j.fin), h = (b - a) / 36e5;
      if (!isNaN(h) && h > 0.5 && h < 16 && (!mejor || b > mejor.fin)) mejor = { h, fin: b };
    } catch (e) {}
  }
  return mejor && (ahora - mejor.fin) / 6e4 < 20 * 60 ? mejor : null;
}
/* Su ánimo, como en la app: noche violeta, cansada si llevas muchas horas despierto o dormiste poco,
   con chispa si vas descansado, contenta con el día cerrado, avisa si se te ha pasado una comida */
function animoWidget(M, o, ahora, sueno) {
  const h = ahora.getHours(), t = o.cd ? o.cd.dia.t : "l", ht = o.cd ? o.cd.ht : null;
  const noche = t === "n" || ht === "pn" || h >= 23 || h < 5;
  let min;
  if (sueno) min = (ahora - sueno.fin) / 6e4;
  else { const w = t === "m" ? 330 : (t === "n" || ht === "pn") ? 840 : 540; min = h * 60 + ahora.getMinutes() - w; if (min < 0) min += 1440; }
  let e = 1 - (min / 60 - 2) / 16;
  if (sueno) { if (sueno.h < 5) e = Math.min(e - 0.45, 0.25); else if (sueno.h < 6) e = Math.min(e - 0.25, 0.45); else if (sueno.h >= 7.5) e += 0.1; }
  e = Math.max(0, Math.min(1, e));
  let atrasada = false;
  if (o.lista) for (const x of o.lista) { if (x.hecho || x.fuera) continue; const tt = fechaHora(M, o.d, x.hora); if ((ahora - tt) / 6e4 > 75) atrasada = true; }
  if (atrasada) return { cara: "avisa", pal: noche ? "N" : "" };
  if (noche) return { cara: e < 0.3 || (h >= 1 && h < 6) ? "dormida" : o.lista && o.hechas >= o.lista.length ? "feliz" : "atenta", pal: "N" };
  if (e < 0.3 || (sueno && sueno.h < 6)) return { cara: "cansada", pal: "C" };
  if (o.lista && o.hechas === o.lista.length) return { cara: "feliz", pal: e > 0.7 ? "E" : "" };
  if (o.sig && (o.sig.t - ahora) / 6e4 <= 15) return { cara: "sorpresa", pal: "" };
  if (e > 0.82) return { cara: "chispa", pal: "E" };
  return { cara: "atenta", pal: "" };
}

/* El bloque oscuro del día con el anillo, y la Brasa sentada en su borde de arriba.
   Su sitio en el borde cambia con cada refresco (izquierda, centro, derecha), como si se moviera */
function bloqueDia(o, ancho, alto, brasa, ahora) {
  const ctx = new DrawContext(); const sobre = Math.round(ancho * 0.36);
  ctx.size = new Size(ancho, alto + sobre * 0.62); ctx.opaque = false; ctx.respectScreenScale = true;
  const y0 = sobre * 0.62, R = 20;
  const caja = new Path(); caja.addRoundedRect(new Rect(0, y0, ancho, alto), R, R);
  ctx.addPath(caja); ctx.setFillColor(P.bloque); ctx.fillPath();
  /* Luz cálida de la brasa sobre el bloque */
  ctx.setFillColor(new Color("#E8622C", 0.10)); ctx.fillEllipse(new Rect(ancho * 0.15, y0 + alto * 0.08, ancho * 0.7, alto * 0.7));
  /* Anillo */
  const lado = Math.min(ancho, alto) * 0.66, cx = ancho / 2, cy = y0 + alto * 0.47, g = Math.max(5, lado * 0.075), r = lado / 2 - g / 2;
  const circ = new Path(); circ.addEllipse(new Rect(cx - r, cy - r, 2 * r, 2 * r)); ctx.addPath(circ); ctx.setStrokeColor(P.blanco3); ctx.setLineWidth(g); ctx.strokePath();
  const f = o.com ? Math.max(0, Math.min(1, o.com.p / o.prot)) : 0;
  if (f > 0.005) {
    const pts = [], N = Math.max(8, Math.round(120 * f));
    for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + 2 * Math.PI * f * i / N; pts.push(new Point(cx + r * Math.cos(a), cy + r * Math.sin(a))); }
    const arc = new Path(); arc.addLines(pts); ctx.addPath(arc); ctx.setStrokeColor(P.fuego); ctx.setLineWidth(g); ctx.strokePath();
    ctx.setFillColor(P.fuego); [pts[0], pts[pts.length - 1]].forEach(p => ctx.fillEllipse(new Rect(p.x - g / 2, p.y - g / 2, g, g)));
  }
  ctx.setTextAlignedCenter(); ctx.setTextColor(P.blanco);
  const gs = Math.round(lado * 0.34);
  ctx.setFont(new Font("BodoniSvtyTwoITCTT-Book", gs)); ctx.drawTextInRect(o.com ? n0(o.com.p) : "—", new Rect(0, cy - gs * 0.66, ancho, gs * 1.3));
  ctx.setFont(Font.mediumMonospacedSystemFont(Math.max(8, Math.round(lado * 0.1)))); ctx.setTextColor(P.blanco2);
  ctx.drawTextInRect("DE " + o.prot + " G", new Rect(0, cy + gs * 0.5, ancho, lado * 0.16));
  ctx.setFont(Font.mediumMonospacedSystemFont(Math.max(8, Math.round(alto * 0.075))));
  ctx.drawTextInRect(o.com ? n0(o.com.k) + " / " + n0(o.kcal) + " KCAL" : "SIN PLAN", new Rect(0, y0 + alto - alto * 0.15, ancho, alto * 0.12));
  /* La Brasa, sentada en el borde */
  if (brasa) {
    const sitio = [0.24, 0.5, 0.76][Math.floor((ahora.getHours() * 60 + ahora.getMinutes()) / 20) % 3];
    const t = sobre * 1.45, x = Math.max(2, Math.min(ancho - t - 2, ancho * sitio - t / 2)); ctx.drawImageInRect(brasa, new Rect(x, y0 - t * 0.66, t, t));
  }
  return ctx.getImage();
}
/* Barra fina en tinta */
function barra(ancho, alto, frac, claro) {
  const ctx = new DrawContext(); ctx.size = new Size(ancho, alto); ctx.opaque = false; ctx.respectScreenScale = true;
  const p0 = new Path(); p0.addRoundedRect(new Rect(0, 0, ancho, alto), alto / 2, alto / 2); ctx.addPath(p0); ctx.setFillColor(claro ? P.blanco3 : P.suave); ctx.fillPath();
  const w = Math.max(alto, Math.min(1, Math.max(0, frac)) * ancho);
  if (frac > 0) { const p1 = new Path(); p1.addRoundedRect(new Rect(0, 0, w, alto), alto / 2, alto / 2); ctx.addPath(p1); ctx.setFillColor(frac >= 1 ? P.ok : P.fuego); ctx.fillPath(); }
  return ctx.getImage();
}
/* Cuatro puntos: comidas hechas del día */
function puntos(lista, siguienteKey) {
  const d = 7, gap = 5, ctx = new DrawContext(); ctx.size = new Size(lista.length * (d + gap) - gap, d); ctx.opaque = false; ctx.respectScreenScale = true;
  lista.forEach((x, i) => {
    const r = new Rect(i * (d + gap), 0, d, d);
    if (x.hecho) { ctx.setFillColor(P.tinta); ctx.fillEllipse(r); }
    else { ctx.setStrokeColor(x.key === siguienteKey ? P.fuego : P.mute); ctx.setLineWidth(1.3); ctx.strokeEllipse(new Rect(r.x + 0.65, 0.65, d - 1.3, d - 1.3)); }
  });
  return ctx.getImage();
}
function fijo(img, w, h) { img.imageSize = new Size(w, h || w); return img; }
function addIcono(st, nombre, lado, color) {
  const s = SFSymbol.named(nombre); if (!s) return null;
  s.applyFont(Font.semiboldSystemFont(lado));
  const w = st.addImage(s.image); w.imageSize = new Size(lado, lado); w.tintColor = color || P.tinta; return w;
}
function falta(t, ahora) {
  const m = Math.round((t - ahora) / 60000);
  if (m <= 0) return "ahora";
  if (m < 60) return "en " + m + " min";
  const h = Math.floor(m / 60), r = m % 60;
  if (h >= 12) return t.getDate() !== ahora.getDate() ? "mañana" : "en " + h + " h";
  return "en " + h + " h" + (r >= 5 ? " " + r : "");
}
function etiqueta(x) {
  if (x.trabajo) return "táper";
  if (x.tipo === "plato" && x.ref.batch) return "de la tanda";
  if (x.tipo === "plato" && x.ref.min) return x.ref.min + " min";
  return "";
}

/* Compra o tanda ya hechas (marcadas en la app): sin aviso */
function compraHecha(M, L) { try { return !M.listaCompra(L).some(x => !x.desp && !x.ok && x.compra > 0); } catch (e) { return false; } }
function tandaHecha(M, L) { const t = M.tandaSemana(L), st = (M.S.tanda || {})[L] || {}; return !t || t.lotes.every(l => st[l.p.id]); }

/* Todo lo que pinta el widget, calculado una vez */
function datosWidget(M, ahora, lista) {
  const d = diaActivo(M, ahora), cd = comidasDe(M, d), S = M.S;
  const o = { d, cd, sig: lista[0] || null, prot: S.cfg.prot || 190, kcal: S.cfg.kcal || 2700, grasa: S.cfg.grasa || 75 };
  o.hc = M.carbsObjetivo ? M.carbsObjetivo() : Math.round((o.kcal - 4 * o.prot - 9 * o.grasa) / 4);
  if (!cd) return o;
  o.com = cd.com; o.lista = cd.lista; o.hechas = cd.lista.filter(x => x.hecho).length;
  const T = M.TURNOS[cd.dia.t];
  o.turno = cd.dia.t === "l" ? "Libre" : T ? T.n : "";
  o.frase = o.hechas === 0 ? "Hoy toca arrancar" : o.hechas >= cd.lista.length ? "Día completo" : o.hechas >= 2 ? "Vas por la mitad" : "Buen comienzo";
  try { o.racha = M.racha ? M.racha(M.iso(d)) : 0; } catch (e) { o.racha = 0; }
  /* Gym que aún no ha pasado */
  if (cd.dia.gym && cd.gymHora) { const tg = fechaHora(M, d, cd.gymHora); if (tg > ahora) o.gym = cd.gymHora; }
  /* Aviso del día: compra, tanda, congelador o gym */
  try {
    const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate()), hoyI = M.iso(hoy);
    for (const L of [M.lunesDe(hoy), M.sumaDias(M.lunesDe(hoy), 7)]) {
      if (!S.semanas[L]) continue;
      const inf = M.infoCompra(L);
      if (inf.compra === hoyI && !o.aviso && !compraHecha(M, L)) o.aviso = ["cart.fill", "Hoy toca compra" + (/^\d/.test(inf.compraHora) ? " · " + inf.compraHora : "")];
      if (inf.prep === hoyI && !tandaHecha(M, L)) { const t = M.tandaSemana(L); if (t && t.lotes.length) o.aviso = ["frying.pan.fill", "Hoy tanda · " + t.lotes.length + " platos" + (/^\d/.test(inf.prepHora) ? " · " + inf.prepHora : "")]; }
    }
    if (!o.aviso && ahora.getHours() >= 14) {
      const sc = M.sacarCongelador(hoy);
      if (sc.length) o.aviso = ["snowflake", "Esta noche saca: " + sc.map(s => s.p.n.split(" ")[0].toLowerCase()).join(", ")];
    }
  } catch (e) {}
  if (!o.aviso && o.gym) o.aviso = ["dumbbell.fill", "Gym a las " + o.gym];
  return o;
}

function kicker(st, o, conTurno, conPuntos) {
  const f = fila(st, 6);
  const dot = f.addStack(); dot.size = new Size(7, 7); dot.cornerRadius = 3.5; dot.backgroundColor = P.fuego;
  txt(f, "LAR", 10, "mono", P.tinta);
  if (o.turno && conTurno) txt(f, "· " + o.turno.toUpperCase(), 10, "mono", P.mute);
  f.addSpacer();
  if (conPuntos && o.lista) fijo(f.addImage(puntos(o.lista, o.sig && o.sig.x.key)), o.lista.length * 12 - 5, 7);
  return f;
}
function lineaAviso(st, o, size) {
  if (!o.aviso) return;
  const f = fila(st, 5); addIcono(f, o.aviso[0], size, P.fuegoT); txt(f, o.aviso[1], size, "semi", P.fuegoT);
}

function wPequeno(w, o, ahora, brasa) {
  const top = fila(w, 4); top.topAlignContent();
  const iz = col(top, 0); kicker(iz, o, false, false);
  top.addSpacer();
  if (brasa) { const im = top.addImage(brasa); im.imageSize = new Size(42, 42); }
  w.addSpacer();
  if (!o.sig) { txt(w, o.cd ? "Día completo" : "Sin plan", 24, "serifI"); txt(w, o.cd ? "Nada pendiente hoy." : "Planifica la semana en Lar.", 12, "semi", P.mute, 2); return; }
  const x = o.sig.x;
  txt(w, (nombreDe(x, o.sig.gym) + " · " + falta(o.sig.t, ahora)).toUpperCase(), 9, "mono", P.mute);
  txt(w, x.hora, 32, "serif");
  txt(w, x.ref.n, 12, "semi", P.tinta, 2);
  w.addSpacer(6);
  if (o.com) {
    const f = fila(w, 6); txt(f, "P " + n0(o.com.p) + "/" + o.prot, 9, "mono", P.tinta);
    fijo(f.addImage(barra(52, 4, o.com.p / o.prot)), 52, 4);
  }
}

function wMediano(w, o, ahora, brasa) {
  const f = fila(w, 14); f.centerAlignContent();
  fijo(f.addImage(bloqueDia(o, 112, 112, brasa, ahora)), 112, 112 + 112 * 0.36 * 0.62);
  const de = col(f, 2);
  kicker(de, o, true, true);
  de.addSpacer(6);
  if (!o.sig) {
    txt(de, o.cd ? "Día completo" : "Sin plan esta semana", 24, "serifI");
    txt(de, o.cd ? "Has marcado todo lo de hoy." : "Ábrela y elige tu turno.", 12, "semi", P.mute, 2);
  } else {
    const x = o.sig.x;
    txt(de, ("Próxima · " + nombreDe(x, o.sig.gym) + " · " + falta(o.sig.t, ahora)).toUpperCase(), 9, "mono", P.mute);
    const t = fila(de, 8); t.bottomAlignContent();
    txt(t, x.hora, 30, "serif");
    const e = etiqueta(x); if (e) txt(t, e.toUpperCase(), 9, "mono", P.fuegoT);
    txt(de, x.ref.n, 14, "semi", P.tinta, 2);
    txt(de, n0(x.mac.k) + " kcal · P " + n0(x.mac.p) + " · HC " + n0(x.mac.c), 9, "mono", P.mute);
  }
  de.addSpacer();
  lineaAviso(de, o, 10);
}

function wGrande(w, o, ahora, brasa) {
  kicker(w, o, true, true);
  w.addSpacer(8);
  const top = fila(w, 14);
  fijo(top.addImage(bloqueDia(o, 104, 104, brasa, ahora)), 104, 104 + 104 * 0.36 * 0.62);
  const der = col(top, 6);
  if (o.com) {
    const t = fila(der, 6); txt(t, o.frase, 22, "serifI");
    if (o.racha > 1) { t.addSpacer(); addIcono(t, "flame.fill", 11, P.fuego); txt(t, String(o.racha), 11, "mono", P.fuegoT); }
    [["kcal", o.com.k, o.kcal, ""], ["HC", o.com.c, o.hc, " g"], ["Grasa", o.com.f, o.grasa, " g"]].forEach(m => {
      const c = col(der, 3);
      const r = fila(c); r.size = new Size(190, 0); txt(r, m[0].toUpperCase(), 9, "mono", P.mute); r.addSpacer(); txt(r, n0(m[1]) + " / " + n0(m[2]) + m[3], 9, "mono", P.tinta);
      fijo(c.addImage(barra(190, 4, m[2] ? m[1] / m[2] : 0)), 190, 4);
    });
  } else txt(der, "Sin plan esta semana", 22, "serifI");
  w.addSpacer(10);
  if (o.lista) {
    const gm = o.cd.dia.gym && o.cd.gymHora; let gymPuesto = !gm;
    const mins = h => { const m = minutos(h); return m < 360 ? m + 1440 : m; };
    o.lista.forEach(x => {
      if (!gymPuesto && mins(o.cd.gymHora) <= mins(x.hora)) { filaGym(w, o.cd.gymHora); gymPuesto = true; }
      filaComida(w, x, o.sig && o.sig.x === x ? o.sig : null, ahora); w.addSpacer(6);
    });
    if (!gymPuesto) filaGym(w, o.cd.gymHora);
  }
  w.addSpacer();
  lineaAviso(w, o, 11);
}
function minutos(h) { const p = (h || "00:00").split(":"); return (+p[0]) * 60 + (+p[1]); }
function filaComida(w, x, sig, ahora) {
  const f = fila(w, 9), apagado = x.hecho ? P.mute : P.tinta;
  const h = f.addStack(); h.size = new Size(40, 0); txt(h, x.hora, 11, "mono", sig ? P.fuegoT : apagado);
  addIcono(f, x.hecho ? "checkmark.circle.fill" : x.fuera ? "fork.knife.circle" : sig ? "circle.inset.filled" : "circle", 14, x.hecho ? P.ok : sig ? P.fuego : P.mute);
  const c = col(f, 1);
  txt(c, x.fuera ? (x.ext && x.ext.plato ? x.ext.plato : "Comida de fuera") : x.ref.n, 13, sig ? "bold" : "semi", apagado);
  const e = !x.hecho && etiqueta(x);
  txt(c, n0(x.mac.k) + " kcal · P " + n0(x.mac.p) + (e ? " · " + e : "") + (sig ? " · " + falta(sig.t, ahora) : ""), 9, "mono", P.mute);
  f.addSpacer();
}
function filaGym(w, hora) {
  const f = fila(w, 9);
  const h = f.addStack(); h.size = new Size(40, 0); txt(h, hora, 11, "mono", P.mute);
  addIcono(f, "dumbbell.fill", 12, P.mute); txt(f, "Gimnasio", 11, "semi", P.mute);
  w.addSpacer(6);
}

/* Pantalla de bloqueo: iOS los pinta en un solo color */
function wBloqueo(w, fam, o, ahora) {
  const x = o.sig && o.sig.x;
  if (fam === "accessoryInline") { txt(w, x ? x.hora + " · " + x.ref.n : o.cd ? "Lar: día completo" : "Lar: sin plan", 13, "semi", BL); return; }
  if (fam === "accessoryCircular") {
    w.setPadding(0, 0, 0, 0);
    const f = fila(w); f.addSpacer();
    fijo(f.addImage(anilloBloqueo(o.com ? o.com.p / o.prot : 0, 60, 6, o.com ? n0(o.com.p) : "—")), 60);
    f.addSpacer(); return;
  }
  const c = col(w, 1);
  if (!x) { txt(c, "LAR", 10, "mono", BL); txt(c, o.cd ? "Día completo" : "Sin plan", 14, "bold", BL); return; }
  txt(c, x.hora + " · " + nombreDe(x, o.sig.gym) + " · " + falta(o.sig.t, ahora), 11, "semi", BL);
  txt(c, x.ref.n, 13, "bold", BL, 2);
  if (o.com) txt(c, "P " + n0(o.com.p) + "/" + o.prot + " · " + o.hechas + "/" + o.lista.length + " hechas", 10, "mono", BL);
}
function anilloBloqueo(frac, lado, grosor, grande) {
  const ctx = new DrawContext(); ctx.size = new Size(lado, lado); ctx.opaque = false; ctx.respectScreenScale = true;
  const c = lado / 2, r = c - grosor / 2 - 1;
  const circ = new Path(); circ.addEllipse(new Rect(c - r, c - r, 2 * r, 2 * r)); ctx.addPath(circ); ctx.setStrokeColor(new Color("#FFFFFF", 0.3)); ctx.setLineWidth(grosor); ctx.strokePath();
  const f = Math.max(0, Math.min(1, frac));
  if (f > 0.005) {
    const pts = [], N = Math.max(8, Math.round(120 * f));
    for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + 2 * Math.PI * f * i / N; pts.push(new Point(c + r * Math.cos(a), c + r * Math.sin(a))); }
    const arc = new Path(); arc.addLines(pts); ctx.addPath(arc); ctx.setStrokeColor(BL); ctx.setLineWidth(grosor); ctx.strokePath();
  }
  ctx.setTextColor(BL); ctx.setTextAlignedCenter(); const gs = Math.round(lado * 0.3);
  ctx.setFont(Font.boldRoundedSystemFont(gs)); ctx.drawTextInRect(grande, new Rect(0, c - gs * 0.62, lado, gs * 1.3));
  return ctx.getImage();
}

function widget(M, ahora, lista, err, brasa) {
  const fam = config.widgetFamily || "medium", w = new ListWidget();
  w.url = APP + "?tab=hoy";
  const sig = lista[0];
  w.refreshAfterDate = new Date(Math.min(ahora.getTime() + 20 * 60e3, sig ? sig.t.getTime() + 60e3 : Infinity));
  if (!M) {
    if (fam.indexOf("accessory") !== 0) { fondo(w); w.setPadding(14, 14, 14, 14); }
    txt(w, "Lar", 20, "serifI"); txt(w, err || "Sin datos", 11, "semi", P.mute, 4); return w;
  }
  const o = datosWidget(M, ahora, lista);
  if (fam.indexOf("accessory") === 0) { wBloqueo(w, fam, o, ahora); return w; }
  fondo(w);
  if (fam === "small") { w.setPadding(13, 14, 13, 13); wPequeno(w, o, ahora, brasa); }
  else if (fam === "large" || fam === "extraLarge") { w.setPadding(16, 16, 16, 16); wGrande(w, o, ahora, brasa); }
  else { w.setPadding(12, 14, 12, 14); wMediano(w, o, ahora, brasa); }
  return w;
}

/* ---------- Arranque ---------- */
const ahora = new Date();
let M = null, lista = [], err = null, avisos = 0;
let cx = null;
try { cx = await conexion(); } catch (e) { cx = null; }
const copia = fm.fileExists(cache("cocina.json"));
if (!cx && !copia) err = "Abre el script en Scriptable para conectarlo.";
else {
  try {
    M = await cargar(cx);
    lista = proximas(M, ahora);
    avisos = await programarAvisos(M, lista, ahora);
  } catch (e) { err = "No pude leer tu plan: " + (e.message || e); }
}
/* La Brasa del widget: su cara según tu día y tu sueño */
let brasa = null;
if (M && !(config.widgetFamily || "").startsWith("accessory")) {
  try {
    const o = datosWidget(M, ahora, lista), sue = await suenoReciente(cx, ahora), an = animoWidget(M, o, ahora, sue);
    brasa = await imagenBrasa(an.cara, an.pal);
  } catch (e) {}
}
/* «salud» puede llegar como parámetro, como texto de entrada o en la URL, según la versión de Scriptable/Atajos */
function pideSalud() {
  if (typeof args === "undefined" || !args) return false;
  const v = [];
  try { v.push(args.shortcutParameter); } catch (e) {}
  try { (args.plainTexts || []).forEach(x => v.push(x)); } catch (e) {}
  try { v.push(args.queryParameters && args.queryParameters.modo); } catch (e) {}
  try { v.push(args.widgetParameter); } catch (e) {}
  return v.some(x => x != null && String(typeof x === "object" ? JSON.stringify(x) : x).toLowerCase().indexOf("salud") >= 0);
}
const modoSalud = pideSalud();
if (modoSalud) {
  const comidas = M ? pendientesSalud(M, ahora) : [];
  Script.setShortcutOutput({ comidas: comidas, total: comidas.length, error: err || "" });
} else if (config.runsInWidget) Script.setWidget(widget(M, ahora, lista, err, brasa));
else {
  const w = widget(M, ahora, lista, err, brasa);
  await w.presentMedium();
  const a = new Alert();
  a.title = err ? "Algo falla" : "Lar listo";
  a.message = err || (avisos + (avisos === 1 ? " aviso programado" : " avisos programados") + " para las próximas " + HORAS_AVISOS + " h, " + AVISO_MIN + " min antes de cada comida.");
  a.addAction("Vale");
  a.addAction("Reenviar a Salud lo de hoy");
  if (!err) a.addDestructiveAction("Olvidar conexión");
  const r = await a.present();
  if (r === 1) {
    /* Olvida lo apuntado hoy (y la madrugada): el próximo atajo lo vuelve a mandar. Borra antes lo de hoy en Salud para no duplicar. */
    const f = cache("salud.json"); let h = {};
    try { if (fm.fileExists(f)) h = JSON.parse(fm.readString(f)) || {}; } catch (e) {}
    const hoyI = M ? M.iso(diaActivo(M, ahora)) : null, n0 = Object.keys(h).length;
    for (const k in h) if (k.indexOf(hoyI) === 0 || h[k] === hoyI) delete h[k];
    fm.writeString(f, JSON.stringify(h));
    const b = new Alert(); b.title = "Listo"; b.message = (n0 - Object.keys(h).length) + " comidas de hoy se volverán a mandar la próxima vez que se ejecute el atajo."; b.addAction("Vale"); await b.present();
  }
  if (r === 2) { Keychain.remove("sofrito-repo"); Keychain.remove("sofrito-token"); }
}
Script.complete();
