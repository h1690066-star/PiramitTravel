import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'
import { build } from 'vite'
import { destinations } from '../src/content.js'

// Separate file:// demo. Keep the normal build split for caching and lazy loading.
const types = {
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.glb': 'model/gltf-binary',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}
const read = (path) => readFileSync('dist' + path, 'utf8')
function dataURI(path) {
  const mime = types[extname(path)]
  if (!mime) throw new Error('Unknown asset ' + path)
  return 'data:' + mime + ';base64,' + readFileSync('dist' + path, 'base64')
}
const photos = Object.fromEntries(
  destinations.map(({ image }) => [image, dataURI('/images/' + image + '.webp')]),
)
const output = await build({
  configFile: false,
  publicDir: false,
  define: { __TOUR_IMAGES__: JSON.stringify(photos) },
  build: {
    write: false,
    lib: { entry: 'src/main.js', formats: ['iife'], name: 'Piramit' },
    minify: 'oxc',
  },
})
let js = output[0].output.find((chunk) => chunk.type === 'chunk').code
js = js
  .replaceAll('/3d/LICENSE.txt', 'https://github.com/amvlab/aircraft-models')
  .replaceAll('/3d/airbus.glb', dataURI('/3d/airbus.glb'))
  .replaceAll('/mark.svg', dataURI('/mark.svg'))
  .replaceAll(/<\/script/gi, '<\\/script')
let page = read('/index.html')
  .replace(/<script type="module"[^>]*><\/script>/g, '')
  .replace(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
    (_, path) => '<style>' + read(path) + '</style>',
  )
  .replace(/\/(?:assets|images)\/[\w.-]+\.(?:woff2?|png|webp)|\/mark\.svg/g, (path) =>
    dataURI(path),
  )
const licenses = [
  '/3d/LICENSE.txt',
  ...readdirSync('dist/licenses').map((name) => '/licenses/' + name),
]
  .map(read)
  .join('\n')
page = page.replace(
  '</body>',
  () => '<script>' + js + '</script>\n<!--\n' + licenses + '\n-->\n</body>',
)
writeFileSync('Piramit Travel.html', page)
