/* Lar · la IA de la Brasa (Gemini, con tu clave)
   - La Brasa responde sola todo lo que entiende (brasa.js). Solo lo que no sabe leer pasa por aquí.
   - La clave se guarda en este móvil, fuera de los datos: no viaja a GitHub ni en Exportar.
   - Al conectar, se elige el Gemini Flash más reciente que tu clave pueda usar.
   - Tope diario dentro de la app para no agotar la cuota gratuita por un despiste. */

var IA = (function () {
  var KK = "lar-gemini", KM = "lar-gemini-modelo", KR = "lar-gemini-reserva", KU = "lar-gemini-uso", TOPE = 60;
  var BASE = "https://generativelanguage.googleapis.com/v1beta/";

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function clave() { return ls(KK); }
  function modelo() { return ls(KM) || "gemini-flash-latest"; }
  function activa() { return !!clave(); }
  function hoy() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function uso() { try { var u = JSON.parse(ls(KU) || "{}"); return u.f === hoy() ? u.n : 0; } catch (e) { return 0; } }
  function sumaUso() { ls(KU, JSON.stringify({ f: hoy(), n: uso() + 1 })); }

  /* Sin respuesta en 25 s (cobertura mala, servidor lento), se corta: la Brasa contesta con lo suyo en vez de quedarse pensando */
  var ESPERA = 25000;
  function pedir(ruta, k, cuerpo) {
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null, t = ctl ? setTimeout(function () { ctl.abort(); }, ESPERA) : null;
    return fetch(BASE + ruta, { method: cuerpo ? "POST" : "GET", headers: { "Content-Type": "application/json", "x-goog-api-key": k }, body: cuerpo ? JSON.stringify(cuerpo) : undefined, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); if (e && e.name === "AbortError") { var x = new Error("Gemini no ha contestado a tiempo"); x.status = 0; throw x; } throw e; })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error((j.error && j.error.message) || "Error " + r.status); e.status = r.status; throw e; } return j; }); });
  }
  /* El Flash más nuevo de la lista: «flash-latest» si existe; si no, el de versión más alta (sin lite, preview, imagen ni voz) */
  function elegir(modelos) {
    var ok = modelos.filter(function (m) { return !m.supportedGenerationMethods || m.supportedGenerationMethods.indexOf("generateContent") >= 0; }).map(function (m) { return m.name.replace(/^models\//, ""); });
    if (ok.indexOf("gemini-flash-latest") >= 0) return "gemini-flash-latest";
    var cand = ok.filter(function (n) { return /^gemini-[\d.]+-flash$/.test(n); });
    if (!cand.length) cand = ok.filter(function (n) { return /flash/.test(n) && !/lite|image|tts|audio|live|embed|preview|exp/.test(n); });
    cand.sort(function (a, b) { var va = parseFloat((a.match(/[\d.]+/) || ["0"])[0]), vb = parseFloat((b.match(/[\d.]+/) || ["0"])[0]); return vb - va; });
    return cand[0] || null;
  }
  /* Reservas: si el modelo principal está saturado (503) o sin cuota (429), se prueba el siguiente.
     Los «lite» van al final: contestan peor, pero casi nunca están llenos */
  var RESERVA = ["gemini-2.5-flash", "gemini-flash-latest", "gemini-2.0-flash", "gemini-flash-lite-latest", "gemini-2.5-flash-lite", "gemini-2.0-flash-lite"];
  function reservas(modelos) {
    var ok = modelos.filter(function (m) { return !m.supportedGenerationMethods || m.supportedGenerationMethods.indexOf("generateContent") >= 0; }).map(function (m) { return m.name.replace(/^models\//, ""); });
    return RESERVA.filter(function (n) { return ok.indexOf(n) >= 0; });
  }
  function cola() {
    var r = []; try { r = JSON.parse(ls(KR) || "[]"); } catch (e) {}
    if (!r.length) r = RESERVA;
    return [modelo()].concat(r.filter(function (n) { return n !== modelo(); }));
  }
  var saturado = function (e) { return e && (e.status === 503 || e.status === 429 || e.status === 500 || e.status === 0 || e.status === 404); };
  /* Prueba modelo a modelo hasta que uno conteste; espera un momento entre intentos */
  function generar(cuerpo) {
    var lista = cola(), i = 0, ultimo = null;
    function uno() {
      if (i >= lista.length) { var x = new Error("saturado"); x.status = ultimo && ultimo.status; x.detalle = ultimo && ultimo.message; throw x; }
      var m = lista[i++];
      return pedir("models/" + m + ":generateContent", clave(), cuerpo).catch(function (e) {
        ultimo = e;
        if (!saturado(e)) throw e;
        return new Promise(function (ok) { setTimeout(ok, i === 1 ? 600 : 300); }).then(uno);
      });
    }
    return Promise.resolve().then(uno);
  }
  function conectar(k) {
    k = String(k || "").trim();
    if (!k) return Promise.reject(new Error("Pega la clave de Gemini."));
    return pedir("models?pageSize=200", k).then(function (j) {
      var m = elegir(j.models || []);
      if (!m) throw new Error("Tu clave no tiene ningún modelo Flash disponible.");
      ls(KK, k); ls(KM, m); ls(KR, JSON.stringify(reservas(j.models || [])));
      return m;
    }, function (e) { throw new Error(e.status === 400 || e.status === 403 ? "Esa clave no funciona. Cópiala otra vez de Google AI Studio." : e.message); });
  }
  function quitar() { ls(KK, null); ls(KM, null); ls(KR, null); }

  /* La biblia en forma de instrucciones: cómo leer los datos y cómo hablar */
  var REGLAS = [
    "Eres la Brasa, la mascota de Lar, una app personal de comidas para alguien que trabaja a turnos (mañana 07-15, tarde 15-23, noche 23-07) y entrena en el gym.",
    "Hablas en español de España, cercana y directa, sin relleno ni frases de cortesía. Por defecto, respuestas cortas: 2 a 4 frases. Si te preguntan qué comer, cuánto o cómo se hace, da las cantidades exactas del contexto (gramos de cada cosa) y, si hace falta, los pasos numerados, uno por línea. Sin títulos; como mucho alguna **negrita**.",
    "Contesta a lo que te preguntan de verdad. Si plantea un cambio (otro alimento, otra hora, comer fuera, más hambre), di qué haría y con qué gramos, calculando con los valores del contexto o con los habituales del alimento, y avisa si es estimado.",
    "Los números (proteína, kcal, horas, platos, cantidades) salen SOLO del contexto que te paso. Si un dato no está, dilo; nunca te lo inventes.",
    "Cómo leer los datos:",
    "- Una comida «sin marcar» que ya pasó puede ser un olvido: pregunta antes de dar por hecho que se la saltó.",
    "- Un día con 0 o 1 comidas marcadas casi siempre es que no abrió la app, no que no comiera.",
    "- La racha cuenta un día cuando marca 3 de las 4 comidas.",
    "- Si se salta una comida, no hay que meterla entera en la siguiente: basta con recuperar la proteína (skyr 150 g = 16 g; batido de whey = 25 g).",
    "- Una comida de fuera sin calcular no cuenta en los números: pídele que la registre en Hoy (No la cocino yo) para que el día se reajuste.",
    "- Un día puntual por encima de kcal no estropea la semana: al día siguiente, plan normal, sin compensar pasando hambre.",
    "- Turno de noche: la comida fuerte es antes de entrar y la de madrugada, ligera (unos 40 g de proteína y poco hidrato). Después de la última noche, dormir sin culpa.",
    "- Cocina con aceite en spray: no propongas añadir aceite ni frutos secos para cuadrar la grasa. Si falta grasa, huevo entero o crema de cacahuete; si no, que la compense el hidrato.",
    "- Si dice que ha comido algo, dile que lo escriba así para que la app lo apunte sola: «apúntame 200 g de pollo y 80 g de arroz en la cena». Su peso: «peso 96,4».",
    "- Los tápers en nevera duran 3 días; a partir del cuarto, mejor tirarlos.",
    "- La proteína es la prioridad del plan; el hidrato se ajusta según si entrena o no.",
    "No das consejo médico: ante síntomas, enfermedades, medicación o trastornos de la conducta alimentaria, recomienda con tacto hablar con un profesional.",
    "Si te preguntan algo que no tiene que ver con comida, entreno, descanso, turnos o la app, contesta en una frase y vuelve con gracia a lo tuyo."
  ].join("\n");

  /* Historial corto de la conversación (en memoria, no se guarda) */
  var hist = [];
  function preguntar(texto, contexto) {
    if (!activa()) return Promise.reject(new Error("sin-clave"));
    if (uso() >= TOPE) return Promise.reject(new Error("tope"));
    var contents = hist.slice(-8).concat([{ role: "user", parts: [{ text: texto }] }]);
    var cuerpo = { systemInstruction: { parts: [{ text: REGLAS + "\n\nDATOS DE AHORA MISMO:\n" + contexto }] }, contents: contents };
    sumaUso();
    return generar(cuerpo).then(function (j) {
      var c = j.candidates && j.candidates[0], partes = (c && c.content && c.content.parts) || [];
      var t = partes.filter(function (p) { return p.text && !p.thought; }).map(function (p) { return p.text; }).join("").trim();
      if (!t) throw new Error("vacía");
      hist.push({ role: "user", parts: [{ text: texto }] }, { role: "model", parts: [{ text: t }] });
      return t;
    });
  }
  /* «Me hago esto»: de una frase libre saca la comida y los ingredientes, como JSON.
     Solo se manda tu frase y el catálogo de alimentos de la app; nada de tus datos */
  function extraer(texto, catalogo) {
    if (!activa()) return Promise.reject(new Error("sin-clave"));
    if (uso() >= TOPE) return Promise.reject(new Error("tope"));
    var reglas = [
      "Del mensaje, saca qué se va a comer. Responde solo JSON.",
      "comida: desayuno, post, comida o cena si lo dice (merendar/post-entreno = post; cenar = cena; comer a mediodía = comida); si no, cadena vacía.",
      "ingredientes: cada cosa que nombra. id: el id del catálogo que mejor encaje (genérico aunque diga una marca), o cadena vacía si no hay nada parecido.",
      "nombre: como lo dice él, con la marca si la nombra. cantidad: número solo si da una cantidad (2 huevos, 100 g); si no, 0. unidad: g o ud.",
      "kcal, prot, hc, grasa: por 100 g (o por unidad si unidad es ud). Rellénalos si id está vacío, o si nombra una marca y conoces bien sus valores; si no, 0. marca: true si los valores son de esa marca.",
      "No añadas nada que no diga: ni aceite, ni sal, ni guarnición.",
      "Catálogo: " + catalogo
    ].join("\n");
    var cuerpo = {
      systemInstruction: { parts: [{ text: reglas }] },
      contents: [{ role: "user", parts: [{ text: texto }] }],
      generationConfig: { responseMimeType: "application/json", responseSchema: { type: "OBJECT", properties: {
        comida: { type: "STRING" },
        ingredientes: { type: "ARRAY", items: { type: "OBJECT", properties: {
          id: { type: "STRING" }, nombre: { type: "STRING" }, cantidad: { type: "NUMBER" }, unidad: { type: "STRING" },
          kcal: { type: "NUMBER" }, prot: { type: "NUMBER" }, hc: { type: "NUMBER" }, grasa: { type: "NUMBER" }, marca: { type: "BOOLEAN" } }, required: ["id", "nombre"] } } },
        required: ["ingredientes"] } }
    };
    sumaUso();
    return generar(cuerpo).then(function (j) {
      var c = j.candidates && j.candidates[0], partes = (c && c.content && c.content.parts) || [];
      var t = partes.filter(function (p) { return p.text && !p.thought; }).map(function (p) { return p.text; }).join("").trim();
      var o = JSON.parse(t.replace(/^```(json)?|```$/g, ""));
      if (!o || !o.ingredientes) throw new Error("vacía");
      return o;
    });
  }

  /* Picoteo por foto: qué es y cuánto. Si se ve la etiqueta, sus valores; si no, los típicos.
     Solo se manda la foto y lo que escribas; nada de tus datos */
  function foto(b64, nota) {
    if (!activa()) return Promise.reject(new Error("sin-clave"));
    if (uso() >= TOPE) return Promise.reject(new Error("tope"));
    var reglas = [
      "La foto es algo que alguien va a comer o ha comido entre horas (un picoteo): un plato, una porción, una bolsa o un envase. Responde solo JSON.",
      "items: cada cosa distinta que se ve. nombre: corto, en español de España (p. ej. «Roscón de nata», «Patatas fritas Lay's»).",
      "kcal, prot, hc, grasa: por 100 g. Si se ve la tabla nutricional del envase, copia esos valores y pon etiqueta: true. Si no, valores típicos de ese alimento en España y etiqueta: false.",
      "gramos: lo que se va a comer. Si es un envase cerrado, su peso neto si se ve (si no, el tamaño habitual). Si es una ración servida, estímala por el tamaño del plato, la mano o los cubiertos.",
      "Si el texto dice cuánto se come (la mitad, 3 trozos, 40 g), manda el texto sobre la foto.",
      "nota: una frase corta con lo que has supuesto (p. ej. «Bolsa de 150 g; si solo comes un puñado, son unos 30 g»). Si no es comida, items vacío y explícalo en nota."
    ].join("\n");
    var parts = [{ inlineData: { mimeType: "image/jpeg", data: b64 } }];
    if (nota) parts.push({ text: nota });
    var cuerpo = {
      systemInstruction: { parts: [{ text: reglas }] },
      contents: [{ role: "user", parts: parts }],
      generationConfig: { responseMimeType: "application/json", responseSchema: { type: "OBJECT", properties: {
        items: { type: "ARRAY", items: { type: "OBJECT", properties: {
          nombre: { type: "STRING" }, gramos: { type: "NUMBER" }, kcal: { type: "NUMBER" }, prot: { type: "NUMBER" }, hc: { type: "NUMBER" }, grasa: { type: "NUMBER" }, etiqueta: { type: "BOOLEAN" } },
          required: ["nombre", "gramos", "kcal", "prot", "hc", "grasa"] } },
        nota: { type: "STRING" } }, required: ["items"] } }
    };
    sumaUso();
    return generar(cuerpo).then(function (j) {
      var c = j.candidates && j.candidates[0], partes = (c && c.content && c.content.parts) || [];
      var t = partes.filter(function (p) { return p.text && !p.thought; }).map(function (p) { return p.text; }).join("").trim();
      var o = JSON.parse(t.replace(/^```(json)?|```$/g, ""));
      if (!o || !o.items) throw new Error("vacía");
      return o;
    });
  }

  /* Texto del modelo → HTML seguro: se escapa todo y solo se permite **negrita** y saltos de línea */
  function html(t) {
    return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; })
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/^\s*[-*]\s+/gm, "· ").replace(/\n{2,}/g, "<br><br>").replace(/\n/g, "<br>");
  }

  return { activa: activa, extraer: extraer, foto: foto, conectar: conectar, quitar: quitar, preguntar: preguntar, html: html, modelo: modelo, uso: uso, tope: TOPE, clave: clave, _poner: function (k, m) { ls(KK, k); if (m) ls(KM, m); } };
})();
