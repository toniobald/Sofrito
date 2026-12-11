/* El sueño: lo apunta un Atajo de iOS que lee la app Salud y sube un archivo a tu repositorio privado,
   sueno/AAAA-MM-DD.json con { "inicio": "...", "fin": "..." } (fechas ISO 8601).
   Aquí se trae el de hoy o el de ayer y se guarda en este móvil. Solo lo usa la Brasa para saber
   cuánto has dormido y cuánto llevas despierto. Sin Atajo no pasa nada: se calcula por el turno. */
var SUENO = (function () {
  var K = "lar-sueno";
  function guardado() { try { return JSON.parse(localStorage.getItem(K)); } catch (e) { return null; } }
  function fecha(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function leerTexto(t) {
    try {
      var j = JSON.parse(t), a = new Date(j.inicio), b = new Date(j.fin), h = (b - a) / 36e5;
      if (isNaN(h) || h < 0.5 || h > 16 || b - Date.now() > 36e5) return null;
      return { inicio: a.toISOString(), fin: b.toISOString(), h: Math.round(h * 10) / 10 };
    } catch (e) { return null; }
  }
  /* Trae el de hoy y el de ayer y se queda con el que acabó más tarde */
  function traer() {
    if (typeof NUBE === "undefined" || !NUBE.repo()) return Promise.resolve(guardado());
    var hoy = new Date(), ayer = new Date(Date.now() - 864e5);
    return Promise.all([fecha(hoy), fecha(ayer)].map(function (f) {
      return NUBE.leerArchivo("sueno/" + f + ".json").catch(function () { return null; });
    })).then(function (rs) {
      var mejor = guardado();
      rs.forEach(function (r) {
        var s = r && leerTexto(r.texto);
        if (s && (!mejor || new Date(s.fin) > new Date(mejor.fin))) mejor = s;
      });
      if (mejor) try { localStorage.setItem(K, JSON.stringify(mejor)); } catch (e) {}
      return mejor;
    });
  }
  /* El último sueño si acabó hace menos de 20 horas: { h, fin, despierto (minutos) } */
  function ultimo() {
    var s = guardado(); if (!s) return null;
    var fin = new Date(s.fin), min = ((typeof ahora === "function" ? ahora() : new Date()) - fin) / 6e4;
    if (min < 0 || min > 20 * 60) return null;
    return { h: s.h, fin: fin, despierto: min };
  }
  return { traer: traer, ultimo: ultimo, guardado: guardado, _leer: leerTexto };
})();
