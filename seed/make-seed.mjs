// Builds seed/seed.ndjson from lib/fallback.ts.
// Load into Sanity: npx sanity dataset import seed/seed.ndjson production --replace
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const src = readFileSync(resolve('lib/fallback.ts'), 'utf8')
const body = src.replace(/^import.*$/m, '').replace(/export const (\w+): [\w[\]]+ =/g, 'out.$1 =')
const out = {}
new Function('out', body)(out)

const img = (p) => ({ _type: 'image', _sanityAsset: 'image@file:///' + resolve('public' + p).split('\\').join('/') })

const s = out.fallbackSettings
const docs = [
  {
    _id: 'truckSettings',
    _type: 'truckSettings',
    ...Object.fromEntries(Object.entries(s).filter(([k]) => !k.endsWith('Image'))),
    heroImage: img(s.heroImage),
    aboutImage: img(s.aboutImage),
  },
]
out.fallbackStops.forEach(({ _id, ...rest }) => docs.push({ _id: 'truck-stop-' + _id, _type: 'truckStop', ...rest }))
out.fallbackMenu.forEach((m, i) => {
  const { _id, image, ...rest } = m
  docs.push({ _id: 'truck-menu-' + _id, _type: 'truckMenuItem', ...rest, order: (i + 1) * 10, image: img(image) })
})

writeFileSync('seed/seed.ndjson', docs.map((d) => JSON.stringify(d)).join('\n') + '\n')
console.log('wrote', docs.length, 'documents')
