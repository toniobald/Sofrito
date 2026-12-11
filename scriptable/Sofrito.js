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
  const datos = JSON.parse(await texto("https://api.github.com/repos/" + cx.repo + "/contents/cocina.json", "cocina.json",
    { Authorization: "Bearer " + cx.token, Accept: "application/vnd.github.raw", "X-GitHub-Api-Version": "2022-11-28" }));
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
      let t = fechaHora(M, d, x.hora); if (t > ahora) t = ahora;
      const p2 = n => (n < 10 ? "0" : "") + n;
      out.push({ id, nombre: NOMBRE[x.key] + ": " + (x.fuera ? (x.ext.plato || "comida de fuera") : x.ref.n),
        fecha: t.getFullYear() + "-" + p2(t.getMonth() + 1) + "-" + p2(t.getDate()) + " " + p2(t.getHours()) + ":" + p2(t.getMinutes()),
        kcal: Math.round(x.mac.k), prot: Math.round(x.mac.p), hc: Math.round(x.mac.c), grasa: Math.round(x.mac.f) });
      hechas[id] = M.iso(d);
    }
  }
  /* Olvida lo de hace más de una semana */
  const corte = new Date(hoy); corte.setDate(corte.getDate() - 7);
  for (const k in hechas) if (M.deIso(hechas[k]) < corte) delete hechas[k];
  fm.writeString(f, JSON.stringify(hechas));
  return out;
}

/* ---------- Widget ---------- */
/* Colores de la app: el degradado del «hero» de Hoy, más sobrio en modo oscuro */
const G1 = Color.dynamic(new Color("#F2782A"), new Color("#C9521F")),
  G2 = Color.dynamic(new Color("#EC4C1E"), new Color("#A93A18")),
  G3 = Color.dynamic(new Color("#CF2A18"), new Color("#8E2414"));
const BL = Color.white(), BL2 = new Color("#FFFFFF", 0.72), BL3 = new Color("#FFFFFF", 0.26);
const DIAS_C = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];

function fondo(w) {
  const g = new LinearGradient(); g.colors = [G1, G2, G3]; g.locations = [0, 0.5, 1];
  g.startPoint = new Point(0, 0); g.endPoint = new Point(1, 1); w.backgroundGradient = g;
}
function F(tipo, size) {
  if (tipo === "serif") return new Font("Georgia", size);
  if (tipo === "serifI") return new Font("Georgia-Italic", size);
  if (tipo === "mono") return Font.semiboldMonospacedSystemFont(size);
  if (tipo === "bold") return Font.boldSystemFont(size);
  if (tipo === "semi") return Font.semiboldSystemFont(size);
  if (tipo === "num") return Font.boldRoundedSystemFont(size);
  return Font.mediumSystemFont(size);
}
function txt(st, s, size, tipo, color, lineas) {
  const t = st.addText(String(s)); t.font = F(tipo, size); t.textColor = color || BL;
  t.lineLimit = lineas || 1; t.minimumScaleFactor = 0.75;
  return t;
}
function fila(st, esp) { const f = st.addStack(); f.layoutHorizontally(); f.centerAlignContent(); if (esp != null) f.spacing = esp; return f; }
function col(st, esp) { const c = st.addStack(); c.layoutVertically(); if (esp != null) c.spacing = esp; return c; }
const n0 = x => Math.round(x).toLocaleString("es-ES");

/* Anillo de progreso dibujado (iOS no tiene arcos en Scriptable: se hace con segmentos) */
function anillo(frac, lado, grosor, grande, peque, colTrack, colVal, colTxt) {
  const ctx = new DrawContext(); ctx.size = new Size(lado, lado); ctx.opaque = false; ctx.respectScreenScale = true;
  const c = lado / 2, r = c - grosor / 2 - 1;
  const circ = new Path(); circ.addEllipse(new Rect(c - r, c - r, 2 * r, 2 * r));
  ctx.addPath(circ); ctx.setStrokeColor(colTrack); ctx.setLineWidth(grosor); ctx.strokePath();
  const f = Math.max(0, Math.min(1, frac));
  if (f > 0.005) {
    const pts = [], N = Math.max(8, Math.round(120 * f));
    for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + 2 * Math.PI * f * i / N; pts.push(new Point(c + r * Math.cos(a), c + r * Math.sin(a))); }
    const arc = new Path(); arc.addLines(pts); ctx.addPath(arc); ctx.setStrokeColor(colVal); ctx.setLineWidth(grosor); ctx.strokePath();
    ctx.setFillColor(colVal);
    [pts[0], pts[pts.length - 1]].forEach(p => ctx.fillEllipse(new Rect(p.x - grosor / 2, p.y - grosor / 2, grosor, grosor)));
  }
  ctx.setTextColor(colTxt || colVal); ctx.setTextAlignedCenter();
  const gs = Math.round(lado * 0.27), ps = Math.max(8, Math.round(lado * 0.105));
  ctx.setFont(Font.boldRoundedSystemFont(gs)); ctx.drawTextInRect(grande, new Rect(0, c - gs * 0.78, lado, gs * 1.3));
  if (peque) { ctx.setFont(Font.semiboldSystemFont(ps)); ctx.drawTextInRect(peque, new Rect(0, c + gs * 0.42, lado, ps * 1.4)); }
  return ctx.getImage();
}
/* Barra fina con valor */
function barra(ancho, alto, frac) {
  const ctx = new DrawContext(); ctx.size = new Size(ancho, alto); ctx.opaque = false; ctx.respectScreenScale = true;
  const p0 = new Path(); p0.addRoundedRect(new Rect(0, 0, ancho, alto), alto / 2, alto / 2); ctx.addPath(p0); ctx.setFillColor(BL3); ctx.fillPath();
  const w = Math.max(alto, Math.min(1, Math.max(0, frac)) * ancho);
  if (frac > 0) { const p1 = new Path(); p1.addRoundedRect(new Rect(0, 0, w, alto), alto / 2, alto / 2); ctx.addPath(p1); ctx.setFillColor(BL); ctx.fillPath(); }
  return ctx.getImage();
}
/* Cuatro puntos: comidas hechas del día */
function puntos(lista, siguienteKey) {
  const d = 8, gap = 5, ctx = new DrawContext(); ctx.size = new Size(4 * d + 3 * gap, d); ctx.opaque = false; ctx.respectScreenScale = true;
  lista.forEach((x, i) => {
    const r = new Rect(i * (d + gap), 0, d, d);
    if (x.hecho) { ctx.setFillColor(BL); ctx.fillEllipse(r); }
    else { ctx.setStrokeColor(x.key === siguienteKey ? BL : BL2); ctx.setLineWidth(1.5); ctx.strokeEllipse(new Rect(r.x + 0.75, 0.75, d - 1.5, d - 1.5)); }
  });
  return ctx.getImage();
}
/* Las imágenes dibujadas, siempre a su tamaño en puntos */
function fijo(img, w, h) { img.imageSize = new Size(w, h || w); return img; }
function icono(nombre, lado, color) {
  const s = SFSymbol.named(nombre); if (!s) return null;
  s.applyFont(Font.semiboldSystemFont(lado)); return { img: s.image, color: color || BL };
}
function addIcono(st, nombre, lado, color) {
  const i = icono(nombre, lado, color); if (!i) return null;
  const w = st.addImage(i.img); w.imageSize = new Size(lado, lado); w.tintColor = i.color; return w;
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

function cabecera(w, o, ahora, conPuntos) {
  const f = fila(w, 6);
  addIcono(f, "flame.fill", 11);
  txt(f, "SOFRITO", 10, "mono", BL);
  if (o.turno && conPuntos !== "corto") txt(f, "· " + o.turno.toUpperCase(), 10, "mono", BL2);
  f.addSpacer();
  if (conPuntos && o.lista) fijo(f.addImage(puntos(o.lista, o.sig && o.sig.x.key)), 47, 8);
  return f;
}
function lineaAviso(st, o, size) {
  if (!o.aviso) return;
  const f = fila(st, 5); addIcono(f, o.aviso[0], size, BL); txt(f, o.aviso[1], size, "semi", BL);
}

function wPequeno(w, o, ahora) {
  cabecera(w, o, ahora, "corto");
  w.addSpacer();
  if (!o.sig) { txt(w, o.cd ? "Día completo" : "Sin plan", 24, "serifI"); txt(w, o.cd ? "Nada pendiente hoy." : "Planifica la semana en Sofrito.", 12, "semi", BL2, 2); return; }
  const x = o.sig.x;
  txt(w, (nombreDe(x, o.sig.gym) + " · " + falta(o.sig.t, ahora)).toUpperCase(), 10, "mono", BL2);
  txt(w, x.hora, 30, "serif");
  txt(w, x.ref.n, 13, "semi", BL, 2);
  w.addSpacer(6);
  if (o.com) {
    const f = fila(w, 6); txt(f, "P " + n0(o.com.p) + "/" + o.prot, 10, "mono", BL);
    fijo(f.addImage(barra(56, 5, o.com.p / o.prot)), 56, 5);
  }
}

function wMediano(w, o, ahora) {
  const f = fila(w, 14); f.topAlignContent();
  /* Izquierda: proteína del día */
  const iz = col(f, 6); iz.centerAlignContent();
  if (o.com) {
    fijo(iz.addImage(anillo(o.com.p / o.prot, 92, 9, n0(o.com.p), "de " + o.prot + " g P", BL3, BL, BL)), 92);
    const k = fila(iz, 4); k.addSpacer(); txt(k, n0(o.com.k) + " / " + n0(o.kcal) + " kcal", 9, "mono", BL2); k.addSpacer();
  } else fijo(iz.addImage(anillo(0, 92, 9, "—", "sin plan", BL3, BL, BL)), 92);
  /* Derecha: lo que toca */
  const de = col(f, 2);
  cabecera(de, o, ahora, true);
  de.addSpacer(8);
  if (!o.sig) {
    txt(de, o.cd ? "Día completo" : "Sin plan esta semana", 22, "serifI");
    txt(de, o.cd ? "Has marcado todo lo de hoy." : "Ábrela y elige tu turno.", 12, "semi", BL2, 2);
  } else {
    const x = o.sig.x;
    txt(de, ("Próxima · " + nombreDe(x, o.sig.gym) + " · " + falta(o.sig.t, ahora)).toUpperCase(), 9, "mono", BL2);
    const t = fila(de, 8); t.bottomAlignContent();
    txt(t, x.hora, 26, "serif");
    const e = etiqueta(x); if (e) txt(t, e.toUpperCase(), 9, "mono", BL2);
    txt(de, x.ref.n, 14, "semi", BL, 2);
    txt(de, n0(x.mac.k) + " kcal · P " + n0(x.mac.p) + " · HC " + n0(x.mac.c), 10, "mono", BL2);
  }
  de.addSpacer();
  lineaAviso(de, o, 10);
}

function wGrande(w, o, ahora) {
  cabecera(w, o, ahora, false);
  w.addSpacer(10);
  const top = fila(w, 14);
  if (o.com) {
    fijo(top.addImage(anillo(o.com.p / o.prot, 96, 9, n0(o.com.p), "de " + o.prot + " g P", BL3, BL, BL)), 96);
    const der = col(top, 7);
    const t = fila(der, 6); txt(t, o.frase, 21, "serifI");
    if (o.racha > 1) { t.addSpacer(); addIcono(t, "flame.fill", 11); txt(t, String(o.racha), 11, "num"); }
    [["kcal", o.com.k, o.kcal, ""], ["HC", o.com.c, o.hc, " g"], ["Grasa", o.com.f, o.grasa, " g"]].forEach(m => {
      const c = col(der, 3);
      const r = fila(c); r.size = new Size(190, 0); txt(r, m[0].toUpperCase(), 9, "mono", BL2); r.addSpacer(); txt(r, n0(m[1]) + " / " + n0(m[2]) + m[3], 9, "mono", BL);
      fijo(c.addImage(barra(190, 5, m[2] ? m[1] / m[2] : 0)), 190, 5);
    });
  } else { txt(top, "Sin plan esta semana", 22, "serifI"); }
  w.addSpacer(12);
  /* Las comidas del día */
  if (o.lista) {
    const lista = o.lista.slice(), gm = o.cd.dia.gym && o.cd.gymHora;
    let gymPuesto = !gm;
    const mins = h => { const m = minutos(h); return m < 360 ? m + 1440 : m; };
    lista.forEach((x, i) => {
      if (!gymPuesto && mins(o.cd.gymHora) <= mins(x.hora)) { filaGym(w, o.cd.gymHora); gymPuesto = true; }
      filaComida(w, x, o.sig && o.sig.x === x ? o.sig : null, ahora);
      w.addSpacer(7);
    });
    if (!gymPuesto) filaGym(w, o.cd.gymHora);
  }
  w.addSpacer();
  lineaAviso(w, o, 11);
}
function minutos(h) { const p = (h || "00:00").split(":"); return (+p[0]) * 60 + (+p[1]); }
function filaComida(w, x, sig, ahora) {
  const f = fila(w, 9);
  const h = f.addStack(); h.size = new Size(40, 0); txt(h, x.hora, 12, "mono", x.hecho ? BL2 : BL);
  addIcono(f, x.hecho ? "checkmark.circle.fill" : x.fuera ? "fork.knife.circle" : sig ? "circle.inset.filled" : "circle", 15, x.hecho ? BL2 : BL);
  const c = col(f, 1);
  txt(c, x.fuera ? (x.ext && x.ext.plato ? x.ext.plato : "Comida de fuera") : x.ref.n, 13, sig ? "bold" : "semi", x.hecho ? BL2 : BL);
  const e = !x.hecho && etiqueta(x);
  const sub = n0(x.mac.k) + " kcal · P " + n0(x.mac.p) + (e ? " · " + e : "") + (sig ? " · " + falta(sig.t, ahora) : "");
  txt(c, sub, 9, "mono", BL2);
  f.addSpacer();
}
function filaGym(w, hora) {
  const f = fila(w, 9);
  const h = f.addStack(); h.size = new Size(40, 0); txt(h, hora, 12, "mono", BL2);
  addIcono(f, "dumbbell.fill", 13, BL2); txt(f, "Gimnasio", 11, "semi", BL2);
  w.addSpacer(7);
}

/* Pantalla de bloqueo: iOS los pinta en un solo color */
function wBloqueo(w, fam, o, ahora) {
  const x = o.sig && o.sig.x;
  if (fam === "accessoryInline") { txt(w, x ? x.hora + " · " + x.ref.n : o.cd ? "Sofrito: día completo" : "Sofrito: sin plan", 13, "semi"); return; }
  if (fam === "accessoryCircular") {
    w.setPadding(0, 0, 0, 0);
    const f = fila(w); f.addSpacer();
    fijo(f.addImage(anillo(o.com ? o.com.p / o.prot : 0, 60, 6, o.com ? n0(o.com.p) : "—", "P", new Color("#FFFFFF", 0.3), BL, BL)), 60);
    f.addSpacer(); return;
  }
  const c = col(w, 1);
  if (!x) { txt(c, "SOFRITO", 10, "mono"); txt(c, o.cd ? "Día completo" : "Sin plan", 14, "bold"); return; }
  txt(c, x.hora + " · " + nombreDe(x, o.sig.gym) + " · " + falta(o.sig.t, ahora), 11, "semi");
  txt(c, x.ref.n, 13, "bold", BL, 2);
  if (o.com) txt(c, "P " + n0(o.com.p) + "/" + o.prot + " · " + o.hechas + "/" + o.lista.length + " hechas", 10, "mono");
}

function widget(M, ahora, lista, err) {
  const fam = config.widgetFamily || "medium", w = new ListWidget();
  w.url = APP + "?tab=hoy";
  const sig = lista[0];
  w.refreshAfterDate = new Date(Math.min(ahora.getTime() + 20 * 60e3, sig ? sig.t.getTime() + 60e3 : Infinity));
  if (!M) {
    if (fam.indexOf("accessory") !== 0) { fondo(w); w.setPadding(14, 14, 14, 14); }
    txt(w, "Sofrito", 18, "serifI"); txt(w, err || "Sin datos", 11, "semi", BL2, 4); return w;
  }
  const o = datosWidget(M, ahora, lista);
  if (fam.indexOf("accessory") === 0) { wBloqueo(w, fam, o, ahora); return w; }
  fondo(w);
  if (fam === "small") { w.setPadding(14, 14, 14, 14); wPequeno(w, o, ahora); }
  else if (fam === "large" || fam === "extraLarge") { w.setPadding(16, 16, 16, 16); wGrande(w, o, ahora); }
  else { w.setPadding(14, 14, 14, 14); wMediano(w, o, ahora); }
  return w;
}

/* ---------- Arranque ---------- */
const ahora = new Date();
let M = null, lista = [], err = null, avisos = 0;
const cx = await conexion();
if (!cx) err = "Abre el script en Scriptable para conectarlo.";
else {
  try {
    M = await cargar(cx);
    lista = proximas(M, ahora);
    avisos = await programarAvisos(M, lista, ahora);
  } catch (e) { err = "No pude leer tu plan: " + (e.message || e); }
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
} else if (config.runsInWidget) Script.setWidget(widget(M, ahora, lista, err));
else {
  const w = widget(M, ahora, lista, err);
  await w.presentMedium();
  const a = new Alert();
  a.title = err ? "Algo falla" : "Sofrito listo";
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
