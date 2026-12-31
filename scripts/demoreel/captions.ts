import { readFileSync } from 'node:fs'
import { create, type Font } from 'fontkit'
import sharp from 'sharp'
import { fps, type Cut, type Edit } from './score.ts'

const font = (file: string) => create(readFileSync(`node_modules/${file}`)) as Font
const body = font('@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-normal.woff2')
  .getVariation({ wght: 630 })
const caps = font('@fontsource/cinzel/files/cinzel-latin-600-normal.woff2')

// Outlined lettering, as on the bindings: same kerning on every machine,
// no system fonts, and no book text interpreted as SVG or filter commands.
function lettering(font: Font, text: string, size: number, spacing = 0) {
  const { glyphs, positions } = font.layout(text)
  let advance = 0
  const paths = glyphs.map((g, i) => {
    if (!g.id) throw new Error(`Missing glyph in caption: ${text}`)
    const { xAdvance, xOffset, yOffset } = positions[i]
    const x = advance + xOffset
    advance += xAdvance + spacing
    return `<path transform="translate(${x} ${yOffset})" d="${g.path.toSVG()}"/>`
  })
  advance -= spacing
  const scale = Math.min(size / font.unitsPerEm, 848 / advance)
  if (scale * font.unitsPerEm < size * .84) throw new Error(`Rebreak caption: ${text}`)
  const width = advance * scale
  return { width, svg: `<g transform="translate(${-width/2} 0) scale(${scale} ${-scale})">${paths.join('')}</g>` }
}

// Reserve the bottom 22% and the reaction rail for social player chrome.
// The ink wash is transparent above the caption, even in bright scenes.
export function caption(heading: string, text: string) {
  const label = lettering(caps, heading.toUpperCase(), 34, 93)
  const lines = text.split('\n')
  const copy = lines.map((line, i) =>
    `<g transform="translate(0 ${i * 76})">${lettering(body, line.trim(), 68).svg}</g>`).join('')
  const rule = `<g transform="translate(${label.width/2 + 26} -13)">
    <path d="M0 0l6 -6 6 6 -6 6z M22 -1h72v2h-72z"/></g>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="960">
    <defs>
      <linearGradient id="ink" x2="0" y2="1">
        <stop stop-color="#040f1b" stop-opacity="0"/>
        <stop offset=".13" stop-color="#040f1b" stop-opacity=".17"/>
        <stop offset=".33" stop-color="#040f1b" stop-opacity=".73"/>
        <stop offset=".52" stop-color="#040f1b" stop-opacity=".8"/>
        <stop offset="1" stop-color="#040f1b" stop-opacity=".42"/>
      </linearGradient>
    </defs>
    <rect width="1080" height="960" fill="url(#ink)"/>
    <g transform="translate(516 312)" fill="#ffdc96">
      ${label.svg}${rule}<g transform="scale(-1 1)">${rule}</g>
      <g transform="translate(0 ${lines.length === 1 ? 114 : 91})">
        <g transform="translate(1 4)" fill="#000" opacity=".65">${copy}</g>
        <g fill="#fffaf1">${copy}</g>
      </g>
    </g>
  </svg>`
  return sharp(Buffer.from(svg)).png()
}

export function captions(cut: Cut) {
  let i = 0
  const pages = cut.pages.map(text => {
    const frame = i ? Math.round((cut.words[i].at - .1) * fps) : 0
    i += text.trim().split(/\s+/).length
    return { frame, text }
  })
  return pages.map((page, j) => {
    const end = pages[j + 1]?.frame ?? Math.round(cut.seconds * fps)
    if (end <= page.frame) throw new Error(`${cut.key}: captions overlap`)
    return { ...page, end }
  })
}

export function subtitles(edit: Edit) {
  const stamp = (seconds: number) => new Date(Math.round(seconds * 1000)).toISOString().slice(11, 23).replace('.', ',')
  return edit.shots.flatMap(cut => captions(cut).map(({ frame, text, end }) =>
    `${stamp(cut.start + frame / fps)} --> ${stamp(cut.start + end / fps)}\n${text}\n`))
    .map((cue, i) => `${i + 1}\n${cue}`).join('\n')
}
