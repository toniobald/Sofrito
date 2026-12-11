// Sofrito para Scriptable: widget con la próxima comida y avisos a la hora exacta.
// Lee tu plan de cocina.json (tu repo privado) y usa el mismo motor que la app,
// así que las cantidades y kcal son las mismas que ves en Hoy.
// El repositorio y el token se guardan solo en este iPhone (Llavero de Scriptable).

const APP = "https://toniobald.github.io/Sofrito/";
const AVISO_MIN = 10;        // minutos antes de cada comida
const HORAS_AVISOS = 36;     // cuántas horas por delante se programan
const NOMBRE = { desayuno: "Desayuno", post: "Merienda", comida: "Comida", cena: "Cena" };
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
    S = estadoInicial(); for (var k in datos) S[k] = datos[k];
    var c0 = estadoInicial().cfg; for (var c in c0) if (S.cfg[c] === undefined) S.cfg[c] = c0[c];
    return { S: S, comidasDia: comidasDia, lunesDe: lunesDe, idxDia: idxDia, iso: iso, deIso: deIso,
      minutos: minutos, desdeDia: desdeDia, horario: horario, TURNOS: TURNOS, carbsObjetivo: typeof carbsObjetivo === "function" ? carbsObjetivo : null };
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
      if (t > ahora) r.push({ x, t, id: "sofrito-" + M.iso(d) + "-" + x.key });
    }
  }
  return r.sort((a, b) => a.t - b.t);
}

/* ---------- Avisos locales a la hora exacta ---------- */
async function programarAvisos(lista, ahora) {
  const pend = await Notification.allPending();
  const nuestros = pend.filter(n => (n.identifier || "").indexOf("sofrito-") === 0).map(n => n.identifier);
  if (nuestros.length) Notification.removePending(nuestros);
  const limite = new Date(ahora.getTime() + HORAS_AVISOS * 3600e3);
  let n = 0;
  for (const p of lista) {
    const cuando = new Date(p.t.getTime() - AVISO_MIN * 60e3);
    if (cuando <= ahora || p.t > limite) continue;
    const no = new Notification();
    no.identifier = p.id; no.threadIdentifier = "sofrito";
    no.title = NOMBRE[p.x.key] + " a las " + p.x.hora;
    no.body = p.x.ref.n + (p.x.trabajo ? " · del táper" : p.x.tipo === "plato" && p.x.ref.min ? " · " + p.x.ref.min + " min" : "") +
      " · " + Math.round(p.x.mac.k) + " kcal, P " + Math.round(p.x.mac.p);
    no.openURL = APP + "?tab=hoy"; no.sound = "default";
    no.setTriggerDate(cuando);
    await no.schedule(); n++;
  }
  return n;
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
function fondo(w) {
  const g = new LinearGradient(); g.colors = [new Color("#F2782A"), C.fuego, C.fuego2]; g.locations = [0, 0.55, 1];
  g.startPoint = new Point(0, 0); g.endPoint = new Point(1, 1); w.backgroundGradient = g;
}
function txt(st, s, size, opts = {}) {
  const t = st.addText(s); t.font = opts.serif ? new Font("Georgia", size) : opts.mono ? Font.mediumMonospacedSystemFont(size) : opts.bold ? Font.boldSystemFont(size) : Font.systemFont(size);
  t.textColor = opts.color || C.blanco; t.textOpacity = opts.op || 1; t.lineLimit = opts.lines || 1; t.minimumScaleFactor = 0.7;
  return t;
}
function barra(st, nombre, v, obj, ancho) {
  const f = st.addStack(); f.layoutVertically();
  txt(f, nombre + "  " + Math.round(v) + " / " + Math.round(obj), 10, { mono: true, op: 0.9 });
  f.addSpacer(3);
  const ctx = new DrawContext(); ctx.size = new Size(ancho, 6); ctx.opaque = false; ctx.respectScreenScale = true;
  const fondoB = new Path(); fondoB.addRoundedRect(new Rect(0, 0, ancho, 6), 3, 3); ctx.addPath(fondoB); ctx.setFillColor(new Color("#FFFFFF", 0.28)); ctx.fillPath();
  const w = Math.max(6, Math.min(1, obj ? v / obj : 0) * ancho), lleno = new Path(); lleno.addRoundedRect(new Rect(0, 0, w, 6), 3, 3);
  ctx.addPath(lleno); ctx.setFillColor(C.blanco); ctx.fillPath();
  f.addImage(ctx.getImage()).imageSize = new Size(ancho, 6);
}

function widget(M, ahora, lista, err) {
  const fam = config.widgetFamily || "medium", w = new ListWidget();
  w.url = APP + "?tab=hoy";
  const sig = lista[0];
  w.refreshAfterDate = new Date(Math.min(ahora.getTime() + 30 * 60e3, sig ? sig.t.getTime() + 60e3 : Infinity));

  if (fam.indexOf("accessory") === 0) {
    if (fam === "accessoryInline") { w.addText(sig ? sig.x.hora + " " + sig.x.ref.n : "Sofrito: sin plan"); return w; }
    const st = w.addStack(); st.layoutVertically();
    if (!sig) { txt(st, "Sofrito", 13, { bold: true, color: Color.white() }); txt(st, err || "Sin comidas pendientes", 12, { lines: 2 }); return w; }
    txt(st, NOMBRE[sig.x.key] + " · " + sig.x.hora, 12, { bold: true });
    txt(st, sig.x.ref.n, 12, { lines: 2 });
    return w;
  }

  fondo(w); w.setPadding(14, 14, 14, 14);
  const cab = w.addStack(); cab.centerAlignContent();
  txt(cab, "SOFRITO", 10, { mono: true, op: 0.85 }); cab.addSpacer();
  if (sig) txt(cab, sig.x.trabajo ? "TÁPER" : sig.x.tipo === "plato" && sig.x.ref.batch ? "TANDA" : "", 10, { mono: true, op: 0.85 });
  w.addSpacer(6);
  if (err && !sig) { txt(w, "Sin datos", 22, { serif: true }); txt(w, err, 12, { lines: 3, op: 0.9 }); return w; }
  if (!sig) { txt(w, "Día completo", 24, { serif: true }); txt(w, "No queda nada pendiente.", 12, { op: 0.9 }); return w; }

  txt(w, sig.x.hora + " · " + NOMBRE[sig.x.key], 13, { bold: true, op: 0.95 });
  txt(w, sig.x.ref.n, fam === "small" ? 17 : 20, { serif: true, lines: fam === "small" ? 3 : 2 });
  w.addSpacer(4);
  txt(w, Math.round(sig.x.mac.k) + " kcal · P " + Math.round(sig.x.mac.p) + " · HC " + Math.round(sig.x.mac.c), 11, { mono: true, op: 0.9 });

  if (fam !== "small") {
    const cd = comidasDe(M, diaActivo(M, ahora));
    if (cd) {
      w.addSpacer();
      const fila = w.addStack(); fila.spacing = 14;
      const ancho = fam === "large" ? 140 : 135;
      barra(fila, "PROT", cd.com.p, M.S.cfg.prot, ancho);
      barra(fila, "KCAL", cd.com.k, M.S.cfg.kcal, ancho);
    }
  }
  if (fam === "large") {
    w.addSpacer(10);
    lista.slice(1, 4).forEach(p => { txt(w, p.x.hora + "  " + NOMBRE[p.x.key] + " · " + p.x.ref.n, 12, { op: 0.92 }); w.addSpacer(3); });
  }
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
    avisos = await programarAvisos(lista, ahora);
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
