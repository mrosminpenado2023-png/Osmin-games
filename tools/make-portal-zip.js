// Empaqueta el cliente del juego para CrazyGames: crea la carpeta portal/ (contenido de public/)
// y un ZIP listo para subir. Uso: bun tools/make-portal-zip.js
import { cpSync, rmSync, mkdirSync, statSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dir, '..');
const pub = path.join(root, 'public');
const out = path.join(root, 'portal');
const zip = path.join(root, 'rescue-your-shoe-crazygames.zip');

rmSync(out, { recursive: true, force: true });
rmSync(zip, { force: true });
mkdirSync(out, { recursive: true });

// No se incluyen archivos de PWA (sw.js, manifest) ni iconos de instalación: no se usan dentro del portal
const skipTop = new Set(['sw.js', 'manifest.webmanifest']);
cpSync(pub, out, {
  recursive: true,
  filter: (src) => {
    const rel = path.relative(pub, src).replace(/\\/g, '/');
    if (!rel) return true;
    if (skipTop.has(rel)) return false;
    if (rel === 'assets/icons' || rel.startsWith('assets/icons/')) return false;
    return true;
  },
});

// El paquete del portal no lleva los archivos de PWA (manifest e iconos).
// Se quitan sus etiquetas del index.html del portal para que el juego no pida archivos que no existen.
const htmlPath = path.join(out, 'index.html');
const html = readFileSync(htmlPath, 'utf8').replace(/^[ \t]*<link[^>]+rel="(?:manifest|icon|apple-touch-icon)"[^>]*>\r?\n/gm, '');
writeFileSync(htmlPath, html);

const walk = (dir, base = dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? walk(p, base) : [p];
});
const files = walk(out);
const total = files.reduce((a, f) => a + statSync(f).size, 0);
console.log('Archivos:', files.length, '| Tamaño:', (total / 1048576).toFixed(2), 'MB (index.html en la raíz de portal/)');

// ZIP con PowerShell (Windows). En otros sistemas se puede comprimir la carpeta portal/ a mano.
let ok = false;
if (process.platform === 'win32') {
  const ps = `Compress-Archive -Path '${out}\\*' -DestinationPath '${zip}' -Force`;
  const r = Bun.spawnSync(['powershell.exe', '-NoProfile', '-Command', ps], { stdout: 'pipe', stderr: 'pipe' });
  ok = r.exitCode === 0;
  if (!ok) console.log('No se pudo crear el ZIP:', r.stderr.toString().slice(0, 300));
}
if (ok) console.log('ZIP listo:', zip.split(/[\\/]/).pop(), '|', (statSync(zip).size / 1048576).toFixed(2), 'MB');
else console.log('Comprime la carpeta portal/ en un ZIP y sube su contenido a CrazyGames.');
