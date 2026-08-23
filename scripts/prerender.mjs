import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const serverDir = path.join(dist, 'server')
const manifestPath = path.join(serverDir, '.vite', 'manifest.json')

// Find the server entry bundle
let entryFile
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
  const entry = manifest['src/entry-server.ts']
  if (entry?.file) entryFile = path.join(serverDir, entry.file)
}

if (!entryFile) {
  // fallback: look for entry-server.*.js
  const files = fs.existsSync(serverDir) ? fs.readdirSync(serverDir) : []
  const match = files.find((f) => f.startsWith('entry-server') && f.endsWith('.js'))
  if (match) entryFile = path.join(serverDir, match)
}

if (!entryFile || !fs.existsSync(entryFile)) {
  console.error('Prerender: server entry not found in dist/server')
  process.exit(1)
}

const mod = await import(pathToFileURL(entryFile).href)
const { renderApp } = mod
if (typeof renderApp !== 'function') {
  console.error('Prerender: renderApp export not found')
  process.exit(1)
}

const { body, head } = renderApp()

const indexPath = path.join(dist, 'index.html')
let html = fs.readFileSync(indexPath, 'utf-8')

if (head && head.trim()) {
  html = html.replace('</head>', `  ${head}\n  </head>`)
}

html = html.replace('<div id="app"></div>', `<div id="app">${body}</div>`)

fs.writeFileSync(indexPath, html)
fs.rmSync(serverDir, { recursive: true, force: true })

console.log('Prerendered index.html')
