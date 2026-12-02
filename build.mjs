/**
 * Compile le site (React + Tailwind) vers le dossier dist/, sans Vite.
 *   npm run build   -> dist/ prêt à publier
 *   npm run dev     -> compile, sert http://localhost:5173 et recompile à chaque modification
 *
 * Tailwind est utilisé via son moteur JavaScript : aucun binaire natif à installer.
 */
import { build } from 'esbuild'
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = path.dirname(fileURLToPath(import.meta.url))
const src = path.join(root, 'src')
const dist = path.join(root, 'dist')
const serve = process.argv.includes('--serve')

function* files(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* files(p)
    else yield p
  }
}

async function compile() {
  const t0 = Date.now()
  fs.mkdirSync(dist, { recursive: true })

  // 1) JavaScript (React, JSX)
  await build({
    entryPoints: [path.join(src, 'main.jsx')],
    bundle: true,
    minify: !serve,
    sourcemap: serve,
    outfile: path.join(dist, 'app.js'),
    jsx: 'automatic',
    loader: { '.css': 'empty' }, // le CSS est produit à part, par Tailwind
    define: { 'import.meta.env.BASE_URL': '"./"', 'process.env.NODE_ENV': serve ? '"development"' : '"production"' },
    logLevel: 'warning',
  })

  // 2) CSS : Tailwind génère les classes trouvées dans le code source
  const tw = require('tailwindcss')
  const candidates = new Set()
  for (const f of files(src)) {
    if (!/\.(jsx?|html)$/.test(f)) continue
    const text = fs.readFileSync(f, 'utf8')
    for (const m of text.matchAll(/[^\s"'`]+/g)) candidates.add(m[0])
    for (const m of text.matchAll(/[^\s"'`<>{}=,;]+/g)) candidates.add(m[0])
  }
  const css = fs.readFileSync(path.join(src, 'index.css'), 'utf8')
  const compiler = await tw.compile(css, {
    base: src,
    loadStylesheet: async (id, base) => {
      const p = id === 'tailwindcss' ? require.resolve('tailwindcss/index.css') : path.resolve(base, id)
      return { path: p, base: path.dirname(p), content: fs.readFileSync(p, 'utf8') }
    },
  })
  fs.writeFileSync(path.join(dist, 'app.css'), compiler.build([...candidates]))

  // 3) Page et fichiers statiques (logo, dossier downloads…)
  fs.copyFileSync(path.join(root, 'index.html'), path.join(dist, 'index.html'))
  const pub = path.join(root, 'public')
  for (const f of files(pub)) {
    const to = path.join(dist, path.relative(pub, f))
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.copyFileSync(f, to)
  }
  console.log(`✓ Site compilé dans dist/ (${Date.now() - t0} ms)`)
}

await compile()

if (serve) {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.apk': 'application/vnd.android.package-archive', '.txt': 'text/plain; charset=utf-8', '.map': 'application/json' }
  http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0])
    if (p.endsWith('/')) p += 'index.html'
    // dist/ d'abord, puis public/ : les APK ajoutés après le démarrage sont servis sans relancer
    const rel = path.normalize(p).replace(/^[\\/]+/, '')
    const ok = (f, base) => f.startsWith(base) && fs.existsSync(f) && fs.statSync(f).isFile()
    let f = path.join(dist, rel)
    if (!ok(f, dist)) f = path.join(root, 'public', rel)
    if (!ok(f, path.join(root, 'public'))  && !ok(f, dist)) { res.writeHead(404); return res.end('404') }
    res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' })
    fs.createReadStream(f).pipe(res)
  }).listen(5173, () => console.log('→ http://localhost:5173  (Ctrl+C pour arrêter)'))
  let timer
  fs.watch(src, { recursive: true }, () => {
    clearTimeout(timer)
    timer = setTimeout(() => compile().catch((e) => console.error(e.message)), 200)
  })
}
