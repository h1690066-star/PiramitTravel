import * as THREE from 'three'
import { buildJet } from './jet.js'

export async function startFlight(container, reduced) {
  const canvas = document.querySelector('#flight')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 300)
  const jet = await buildJet()
  scene.add(jet)
  const distance = 94
  camera.position.z = distance
  let w,
    h,
    viewportHeight,
    viewportWidth,
    progress = 0
  let mouseX = 0,
    mouseY = 0,
    lean = 0,
    pitch = 0
  let visible = true,
    frame = 0,
    time = 0,
    previous = 0,
    pose = 0
  const render = (now) => {
    frame = 0
    if (!visible || document.hidden) return
    const dt = Math.min(75, now - previous)
    if (!reduced.matches && dt < 15 && Math.abs(progress - pose) < 0.001) {
      schedule()
      return
    }
    previous = now
    const step = 1 - Math.exp(-dt * 0.005)
    lean += (mouseX - lean) * step
    pitch += (mouseY - pitch) * step
    time += dt * 0.001
    pose += (progress - pose) * (1 - Math.exp(-dt * 0.012))
    const p = reduced.matches ? Math.round(progress) : pose
    const turn = Math.sin(p * Math.PI)
    const mobile = w / h < 1.04
    const motion = reduced.matches ? 0 : 1
    const width0 = Math.min(w * (mobile ? 1.01 : 0.76), h * 1.32)
    const width1 = Math.min(w * (mobile ? 0.88 : 0.48), h * 0.84)
    const size = THREE.MathUtils.lerp(width0, width1, p) * (1 + 0.15 * turn)
    jet.scale.setScalar((viewportWidth * size) / w / 36)
    jet.rotation.set(
      -0.05 + 0.24 * turn + 0.46 * p + motion * (Math.sin(time * 0.68) * 0.018 + pitch * 0.055),
      -0.87 - 1.58 * p + motion * (lean * 0.06 + 0.012 * Math.sin(time * 0.41)),
      0.231 + 0.134 * turn - 0.43 * p + motion * Math.sin(time * 0.57) * 0.012,
      'ZYX',
    )
    const x = THREE.MathUtils.lerp(mobile ? 0.54 : 0.52, mobile ? 0.5 : 0.74, p)
    const y = THREE.MathUtils.lerp(mobile ? 0.545 : 0.563, mobile ? 0.3 : 0.51, p)
    jet.position.set(
      (x - 0.5) * viewportWidth,
      (0.5 - y + 0.005 * motion * Math.sin(time * 0.88)) * viewportHeight,
      0,
    )
    renderer.render(scene, camera)
    container.classList.add('ready')
    if (!reduced.matches) schedule()
  }
  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render)
  }
  function resize() {
    w = container.clientWidth
    h = container.clientHeight
    renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.45), w < 700 ? 2 : 1.6, 2300 / w))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    viewportHeight = 2 * distance * Math.tan((camera.fov * Math.PI) / 360)
    viewportWidth = viewportHeight * camera.aspect
    camera.updateProjectionMatrix()
    schedule()
  }
  new ResizeObserver(resize).observe(container)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }).observe(container)
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse') {
        mouseX = e.clientX / w - 0.5
        mouseY = e.clientY / h - 0.5
      }
    },
    { passive: true },
  )
  document.addEventListener('visibilitychange', schedule)
  reduced.addEventListener('change', schedule)
  canvas.addEventListener('webglcontextlost', () => {
    visible = false
    container.classList.remove('ready')
  })
  canvas.addEventListener('webglcontextrestored', () => {
    visible = true
    resize()
  })
  resize()
  return (value) => {
    progress = value
    if (!visible || !previous) pose = value
    schedule()
  }
}
