import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import vertexShader from './jet.vert?raw'
import fragmentShader from './jet.frag?raw'

// Side projection in metres. The artwork is independent of the original UV atlas.
async function paint() {
  const logo = new Image()
  logo.src = '/mark.svg'
  await Promise.all([logo.decode(), document.fonts.load('600 76px Cinzel')])
  const canvas = document.createElement('canvas')
  canvas.width = 4096
  canvas.height = 1280
  const ctx = canvas.getContext('2d')
  ctx.scale(102.4, 102.4)
  ctx.translate(23, 9)
  ctx.fillStyle = '#101115'
  ctx.fillRect(-23, -9, 40, 12.5)
  const gold = '#ffca66'
  function path(d, fill, stroke, width) {
    const s = new Path2D(d)
    ctx.fillStyle = fill
    ctx.fill(s)
    if (stroke) {
      ctx.lineWidth = width
      ctx.strokeStyle = stroke
      ctx.stroke(s)
    }
  }
  path(
    'M-22 -5 Q-16 -1.55 -11 -.53 C-5 .85 10 -.9 16 .25 C7 -.5 -6 1.5 -13 -.65 Q-17 -2 -22 -5',
    gold,
  )
  path(
    'M-22 -4.9 Q-17 -1.78 -13 -.49 C-6 1.68 7 -.35 16 .32 C9 -.22 -6 1.81 -13 -.41 Q-17 -1.62 -22 -4.9',
    gold,
  )
  ctx.drawImage(logo, -19.9, -6.34, 3.37, 2.24)
  ctx.fillStyle = gold
  ctx.fillRect(-23, -8.6, 5, 0.33)
  ctx.save()
  ctx.scale(0.01, 0.01)
  ctx.font = '600 83px Cinzel'
  ctx.letterSpacing = '5px'
  ctx.fillText('PIRAMIT TRAVEL', 151, -132, 845)
  ctx.restore()
  function rect(x, y, w, h, r, stroke, fill, line) {
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    ctx.lineWidth = line
    ctx.strokeStyle = stroke
    ctx.stroke()
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
  }
  for (const x of [-13.2, 10.45]) {
    rect(x, -1.65, 0.84, 1.98, 0.14, '#a79576', null, 0.029)
    rect(x + 0.28, -1.08, 0.24, 0.32, 0.1, '#efe2c8', '#ffdf9c', 0.025)
    rect(x + 0.54, -0.6, 0.16, 0.024, 0.01, '#928668', null, 0.015)
  }
  for (let i = 0; i < 37; i++) {
    const x = 9.68 - i * 0.59
    const shade = i % 7 === 2 || i % 13 === 6
    rect(x, -1.065, 0.198, 0.31, 0.11, '#080808', '#0d1116', 0.07)
    rect(x, -1.065, 0.198, 0.31, 0.11, '#b5a991', shade ? '#73634d' : '#d4c5aa', 0.022)
  }
  // Windshield
  const edge = '#978d7e'
  const glass = '#010206'
  path(
    'M11.96 -1.61 L12.53 -1.62 L12.6 -1.05 L12.25 -1.06 Q12 -1.07 11.96 -1.61',
    glass,
    edge,
    0.033,
  )
  path('M12.59 -1.62 L13.33 -1.57 L13.52 -1.05 L12.67 -1.05 Z', glass, edge, 0.034)
  path('M13.41 -1.57 L13.94 -1.47 L14.47 -1.04 L13.6 -1.05 Z', glass, edge, 0.035)
  const texture = new THREE.CanvasTexture(canvas)
  texture.flipY = false
  texture.anisotropy = 4
  return texture
}

export async function buildJet() {
  const [{ scene }, livery] = await Promise.all([
    new GLTFLoader().loadAsync('/3d/airbus.glb'),
    paint(),
  ])
  const original = scene.children[0]
  original.updateMatrix()
  const geometry = original.geometry.toNonIndexed().applyMatrix4(original.matrix)
  const { position: p, uv } = geometry.attributes
  // Tag complete triangles rather than cutting through polygons at the roots.
  const part = new Float32Array(p.count)
  const mean = (attr, i, fn) => (attr[fn](i) + attr[fn](i + 1) + attr[fn](i + 2)) / 3
  for (let i = 0; i < p.count; i += 3) {
    const x = mean(p, i, 'getX'),
      y = mean(p, i, 'getY'),
      z = Math.abs(mean(p, i, 'getZ') + 0.03)
    const v = mean(uv, i, 'getY') * 540
    const body = ((v > 116 && v < 215) || (v > 312 && v < 416)) && z < 2.05
    const fin = x < -11 && y > 1.95 && z < 0.5
    const turbine = z > 3.38 && z < 6.9 && y < -0.28 && x > -0.1
    const fan = turbine && Math.abs(x - 3.79) < 0.012
    part.fill(body || fin ? 1 : fan ? 3 : turbine ? 2 : 0, i, i + 3)
  }
  geometry.setAttribute('part', new THREE.BufferAttribute(part, 1))
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    side: THREE.DoubleSide,
    uniforms: {
      paintMap: { value: livery },
      detailMap: { value: original.material.map },
    },
  })
  const result = new THREE.Group()
  const plane = new THREE.Mesh(geometry, material)
  plane.position.x = 2.92
  result.add(plane)
  const glow = document.createElement('canvas')
  glow.width = glow.height = 128
  const ctx = glow.getContext('2d')
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  ;[
    [0, '#fffefa'],
    [0.065, '#fff9df'],
    [0.14, '#ffdf99ae'],
    [0.4, '#ffbc5e37'],
    [1, '#ff912800'],
  ].forEach(([pos, color]) => gradient.addColorStop(pos, color))
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  const glowMat = new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(glow),
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  for (const [x, y, z, size] of [
    [-7.25, 3.46, 17.69, 2.4],
    [-7.25, 3.46, -17.77, 2.4],
    [3.2, -0.26, 2.04, 1.8],
    [3.2, -0.26, -2.09, 1.8],
  ]) {
    const light = new THREE.Sprite(glowMat)
    light.scale.setScalar(size)
    light.position.set(x, y, z)
    plane.add(light)
  }
  original.geometry.dispose()
  original.material.dispose()
  return result
}
