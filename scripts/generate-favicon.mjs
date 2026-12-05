// Generates public/favicon.ico, public/favicon.png, and apple-touch-icon at build time.

import { writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { Resvg } from '@resvg/resvg-js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const svg = `
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#0f0c29"/>
    </linearGradient>
    <linearGradient id="text" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"   stop-color="#818cf8"/>
      <stop offset="50%"  stop-color="#c084fc"/>
      <stop offset="100%" stop-color="#f472b6"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#bg)"/>
  <text x="32" y="44" text-anchor="middle"
    font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="28"
    fill="url(#text)">MP</text>
</svg>
`.trim()

const opts = { font: { loadSystemFonts: true } }

const png32 = new Resvg(svg, { ...opts, fitTo: { mode: 'width', value: 32 } }).render().asPng()
writeFileSync(join(root, 'public', 'favicon.ico'), png32)
writeFileSync(join(root, 'public', 'favicon.png'), png32)
console.log('favicon.ico + favicon.png written (32×32)')

const png180 = new Resvg(svg, { ...opts, fitTo: { mode: 'width', value: 180 } }).render().asPng()
writeFileSync(join(root, 'public', 'apple-touch-icon.png'), png180)
console.log('apple-touch-icon.png written (180×180)')

// Preview for verification
writeFileSync(join(root, 'public', 'favicon-preview.png'),
  new Resvg(svg, { ...opts, fitTo: { mode: 'width', value: 128 } }).render().asPng())
console.log('favicon-preview.png written (128×128)')
