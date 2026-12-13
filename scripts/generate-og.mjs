// Generates public/images/og-maitri-patel.png at build time using @resvg/resvg-js.
// Run via: node scripts/generate-og.mjs  (called from package.json prebuild)
// Centered layout (no photo) so it still reads well when chat apps crop the preview.

import { writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { Resvg } from '@resvg/resvg-js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
// File name was changed from og-image.png so chat apps (Teams, LinkedIn…) that cached
// the old share image fetch the new one. Bump the name again if you ever need to force it.
const out = join(root, 'public', 'images', 'og-maitri-patel.png')

const tags = ['React', 'Next.js', 'Node.js', 'Django', 'PostgreSQL']
const tagW = 150
const tagGap = 20
const totalW = tags.length * tagW + (tags.length - 1) * tagGap
const tagsStartX = (1200 - totalW) / 2

const tagRects = tags
  .map((tag, i) => {
    const x = tagsStartX + i * (tagW + tagGap)
    return `
    <rect x="${x}" y="430" width="${tagW}" height="40" rx="20"
      fill="rgba(99,102,241,0.15)" stroke="rgba(129,140,248,0.55)" stroke-width="1"/>
    <text x="${x + tagW / 2}" y="456" fill="#c7d2fe" font-family="sans-serif"
      font-size="18" text-anchor="middle">${tag}</text>`
  })
  .join('')

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630"
     xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"  stop-color="#0f0c29"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#0f0c29"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#6366f1"/>
      <stop offset="50%"  stop-color="#a855f7"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
    <linearGradient id="mono" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"  stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#c084fc"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.35" r="0.55">
      <stop offset="0%" stop-color="#818cf8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#818cf8" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="0" y="0" width="1200" height="6" fill="url(#bar)"/>

  <!-- Monogram -->
  <rect x="540" y="86" width="120" height="120" rx="30" fill="url(#mono)"/>
  <text x="600" y="168" fill="#0f0c29" font-family="sans-serif" font-size="64"
    font-weight="bold" text-anchor="middle" letter-spacing="-2">MP</text>

  <!-- Name -->
  <text x="600" y="320" fill="#ffffff" font-family="sans-serif"
    font-size="92" font-weight="bold" text-anchor="middle" letter-spacing="-2">Maitri Patel</text>

  <!-- Title -->
  <text x="600" y="382" fill="#a5b4fc" font-family="sans-serif"
    font-size="28" text-anchor="middle" letter-spacing="6">SOFTWARE DEVELOPER</text>

  <!-- Tag pills -->
  ${tagRects}

  <!-- URL -->
  <text x="600" y="548" fill="#64748b" font-family="sans-serif"
    font-size="22" text-anchor="middle" letter-spacing="1">github.com/MaitriPatel242</text>
</svg>
`.trim()

const resvg = new Resvg(svg, {
  fitTo: { mode: 'width', value: 1200 },
  font: { loadSystemFonts: true },
})
writeFileSync(out, resvg.render().asPng())
console.log('OG image written to', out)
