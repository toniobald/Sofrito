// Sofrito · pega esto en un script nuevo de Scriptable llamado "Sofrito".
// Descarga la última versión del script cada vez (y usa la guardada si no hay red).
const fm = FileManager.local(), f = fm.joinPath(fm.documentsDirectory(), "sofrito-script.js");
let code;
try { code = await new Request("https://toniobald.github.io/Sofrito/scriptable/Sofrito.js?v=" + Date.now()).loadString(); fm.writeString(f, code); }
catch (e) { code = fm.readString(f); }
await eval("(async () => {\n" + code + "\n})()");
