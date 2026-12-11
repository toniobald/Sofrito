/* Sofrito · copia en un repositorio privado de GitHub (mismo esquema que Okane)
   - Este repo público es solo la carcasa: no lleva datos.
   - La conexión (repo + token) se guarda en este móvil, fuera del estado: no viaja en cocina.json ni en Exportar.
   - cocina.json en el repo privado = todo el estado. Archivo propio: no toca nada más del repo.
   - Contenido: (ajustes, objetivo, turnos, semanas, marcas, favoritos, etiquetas). */

var NUBE = (function () {
  var KC = "sofrito-conexion", KS = "sofrito-sha", KP = "sofrito-pendiente", ARCH = "cocina.json";
  var est = { fase: "sin", msg: "", hora: null }, ocupado = false, tm = null, aviso = function () {};
  /* gen cuenta los guardados: si llega uno mientras se sube otro, al acabar se vuelve a subir */
  var gen = 0, otraVez = false, conflictos = 0;

  function conexion() { try { return JSON.parse(localStorage.getItem(KC)); } catch (e) { return null; } }
  function url(c) { return "https://api.github.com/repos/" + c.repo + "/contents/" + ARCH; }
  function cab(c) { return { Authorization: "Bearer " + c.token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }; }
  function b64e(s) { return btoa(unescape(encodeURIComponent(s))); }
  function b64d(s) { return decodeURIComponent(escape(atob(s.replace(/\s/g, "")))); }
  function fase(f, m) { est.fase = f; est.msg = m || ""; if (f === "ok") est.hora = new Date(); aviso(); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }

  function leer(c) {
    return fetch(url(c), { headers: cab(c), cache: "no-store" }).then(function (r) {
      if (r.status === 404) return null;
      if (r.status === 401 || r.status === 403) throw new Error("El token no es válido o no tiene acceso a ese repositorio.");
      if (!r.ok) throw new Error("GitHub respondió " + r.status + ".");
      return r.json().then(function (j) {
        var d = JSON.parse(b64d(j.content));
        if (!d || !d.cfg || !d.semanas) throw new Error(ARCH + " no tiene el formato de Sofrito. No lo toco.");
        return { datos: d, sha: j.sha };
      });
    });
  }
  function escribir(c, sha) {
    var cuerpo = { message: "sofrito: actualización", content: b64e(JSON.stringify(S, null, 1)) };
    if (sha) cuerpo.sha = sha;
    return fetch(url(c), { method: "PUT", headers: Object.assign({ "Content-Type": "application/json" }, cab(c)), body: JSON.stringify(cuerpo) }).then(function (r) {
      if (r.status === 409 || r.status === 422) throw new Error("conflicto");
      if (r.status === 404) throw new Error("No encuentro ese repositorio. Revisa el nombre (usuario/repositorio).");
      if (r.status === 401 || r.status === 403) throw new Error("El token no puede escribir en ese repositorio (permiso Contents: lectura y escritura).");
      if (!r.ok) throw new Error("GitHub respondió " + r.status + ".");
      return r.json().then(function (j) { return j.content.sha; });
    });
  }
  function aplicar(d) {
    /* Antes de sustituir lo de este móvil, se guarda una copia por si acaso */
    try { localStorage.setItem("sofrito-respaldo", localStorage.getItem(KEY) || ""); localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    cargar();
    aviso(true);
  }

  /* Sincroniza: sube lo pendiente o baja lo que haya cambiado en otro dispositivo.
     Si ambos cambiaron, gana el más reciente (S.actualizado). */
  function sync() {
    var c = conexion();
    if (!c || ocupado) return Promise.resolve();
    if (!navigator.onLine) { fase("offline"); return Promise.resolve(); }
    ocupado = true; otraVez = false; fase("subiendo");
    var g = gen;
    function subido(sha) { ls(KS, sha); if (gen === g) ls(KP, null); }
    return leer(c).then(function (r) {
      var pend = ls(KP) === "1", ultimo = ls(KS);
      if (!r) return escribir(c, null).then(subido);
      var remotoNuevo = r.sha !== ultimo;
      if (pend && (!remotoNuevo || (S.actualizado || 0) >= (r.datos.actualizado || 0)))
        return escribir(c, r.sha).then(subido);
      if (remotoNuevo) { aplicar(r.datos); ls(KS, r.sha); ls(KP, null); }
    }).then(function () {
      ocupado = false; conflictos = 0; fase("ok");
      if (otraVez || gen !== g) return sync();
    }, function (e) {
      ocupado = false;
      if (e.message === "conflicto" && ++conflictos <= 3) return new Promise(function (ok) { setTimeout(function () { ok(sync()); }, 800); });
      conflictos = 0;
      fase("error", e.message === "conflicto" ? "GitHub no deja guardar (conflicto). Prueba «Sincronizar ahora»." : e.message || "Error de conexión.");
    });
  }

  /* Cada guardado deja la copia pendiente y sube a los 1,5 s */
  function marcar() {
    if (!conexion()) return;
    gen++; if (ocupado) otraVez = true;
    ls(KP, "1"); clearTimeout(tm); tm = setTimeout(sync, 1500);
  }

  /* Primera conexión: si GitHub ya tiene datos, se usan esos (móvil nuevo); si no, se sube lo de este móvil */
  function conectar(repo, token) {
    repo = String(repo || "").trim().replace(/^https?:\/\/github\.com\//, "").replace(/\.git$|\/$/g, "");
    token = String(token || "").trim();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return Promise.reject(new Error("Escribe el repositorio como usuario/nombre."));
    if (!token) return Promise.reject(new Error("Falta el token."));
    var c = { repo: repo, token: token };
    fase("subiendo");
    return leer(c).then(function (r) {
      ls(KC, JSON.stringify(c));
      if (r) {
        var hayLocal = Object.keys(S.semanas || {}).length > 0;
        var usarRemoto = !hayLocal || confirm("Ya hay datos de Sofrito en " + repo + ". ¿Cargar esos en este móvil?\n\nAceptar: usar los de GitHub.\nCancelar: subir los de este móvil y sustituirlos.");
        if (usarRemoto) { aplicar(r.datos); ls(KS, r.sha); ls(KP, null); return "bajado"; }
        return escribir(c, r.sha).then(function (sha) { ls(KS, sha); ls(KP, null); return "subido"; });
      }
      return escribir(c, null).then(function (sha) { ls(KS, sha); ls(KP, null); return "subido"; });
    }).then(function (x) { fase("ok"); return x; }, function (e) { ls(KC, null); fase("sin"); throw e; });
  }
  function desconectar() { ls(KC, null); ls(KS, null); ls(KP, null); ls("sofrito-conexion-v1", null); clearTimeout(tm); fase("sin"); }

  function iniciar(cb) {
    aviso = cb || aviso;
    addEventListener("online", function () { sync(); });
    if (conexion()) { est.fase = "ok"; return sync(); }
    return Promise.resolve();
  }
  /* La Sofrito antigua guardaba su conexión en otra clave de este mismo móvil: se reutiliza si existe */
  function antigua() {
    try { var c = JSON.parse(localStorage.getItem("sofrito-conexion-v1")); return c && c.repo && c.token ? { repo: c.repo, token: c.token } : null; } catch (e) { return null; }
  }
  function repo() { var c = conexion(); return c ? c.repo : null; }

  /* Archivos sueltos del repo privado (comidas de fuera): pedido, foto y resultado */
  function urlA(c, ruta) { return "https://api.github.com/repos/" + c.repo + "/contents/" + ruta; }
  function subirArchivo(ruta, b64, msg) {
    var c = conexion(); if (!c) return Promise.reject(new Error("Conecta antes el repositorio en Ajustes › Copia en GitHub."));
    return fetch(urlA(c, ruta), { method: "PUT", headers: Object.assign({ "Content-Type": "application/json" }, cab(c)), body: JSON.stringify({ message: msg || "sofrito: " + ruta, content: b64 }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? "El token no puede escribir en el repositorio." : "GitHub respondió " + r.status + "."); });
  }
  function leerArchivo(ruta) {
    var c = conexion(); if (!c) return Promise.resolve(null);
    return fetch(urlA(c, ruta), { headers: cab(c), cache: "no-store" }).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error("GitHub respondió " + r.status + ".");
      return r.json().then(function (j) { return { texto: b64d(j.content), sha: j.sha }; });
    });
  }
  function borrarArchivo(ruta, sha) {
    var c = conexion(); if (!c) return Promise.resolve();
    return fetch(urlA(c, ruta), { method: "DELETE", headers: Object.assign({ "Content-Type": "application/json" }, cab(c)), body: JSON.stringify({ message: "sofrito: recogido " + ruta, sha: sha }) }).catch(function () {});
  }
  function textoB64(s) { return b64e(s); }

  /* La conexión en un texto para copiar y pegar en otra instalación (lleva el token: solo para Sofrito) */
  function clave() {
    var c = conexion(); if (!c) return null;
    var o = { repo: c.repo, token: c.token };
    /* Si hay clave de Gemini, viaja también: así una reinstalación lo recupera todo de un pegado */
    try { var g = localStorage.getItem("lar-gemini"); if (g) { o.g = g; o.gm = localStorage.getItem("lar-gemini-modelo") || ""; } } catch (e) {}
    return "sofrito1:" + b64e(JSON.stringify(o));
  }
  function leerClave(t) {
    t = String(t || "").trim(); if (t.indexOf("sofrito1:") !== 0) return null;
    try { var c = JSON.parse(b64d(t.slice(9))); return c && c.repo && c.token ? c : null; } catch (e) { return null; }
  }
  return { clave: clave, leerClave: leerClave, iniciar: iniciar, sync: sync, marcar: marcar, conectar: conectar, desconectar: desconectar, estado: function () { return est; }, antigua: antigua, repo: repo, subirArchivo: subirArchivo, leerArchivo: leerArchivo, borrarArchivo: borrarArchivo, textoB64: textoB64, pendiente: function () { return ls(KP) === "1"; } };
})();
