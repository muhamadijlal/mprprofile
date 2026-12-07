import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const LINE = 0xbee1ff
const MARK = 0xffd23f
const COPPER = 0xe0905a
const FILL = 0x1a5aa8

// Dimensi unit outdoor (satuan bebas)
const W = 2.0
const H = 2.3
const D = 1.5

const clamp01 = (v) => Math.min(1, Math.max(0, v))

function buildUnit() {
  const unit = new THREE.Group()
  const parts = {}

  const addPart = (name, dir, dist, anchor = [0, 0, 0]) => {
    const group = new THREE.Group()
    unit.add(group)
    parts[name] = {
      group, dir: new THREE.Vector3(...dir).normalize(), dist,
      anchor: new THREE.Vector3(...anchor), mats: [], f: 0, dim: 0, key: name,
    }
    return parts[name]
  }
  const line = (part, geo, parent, color = LINE, opacity = 0.95) => {
    const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
    const l = new THREE.LineSegments(geo, m)
    ;(parent || part.group).add(l)
    part.mats.push({ m, base: new THREE.Color(color), kind: 'l', op: opacity })
    return l
  }
  const fill = (part, geo, parent, opacity = 0.14) => {
    const m = new THREE.MeshBasicMaterial({ color: FILL, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(geo, m)
    ;(parent || part.group).add(mesh)
    part.mats.push({ m, base: new THREE.Color(FILL), kind: 'f', op: opacity })
    return mesh
  }
  const holderAt = (part, x, y, z) => {
    const h = new THREE.Group()
    h.position.set(x, y, z)
    part.group.add(h)
    return h
  }
  const box = (part, w, h, d, x, y, z, fo = 0.14) => {
    const g = new THREE.BoxGeometry(w, h, d)
    const holder = holderAt(part, x, y, z)
    line(part, new THREE.EdgesGeometry(g), holder)
    fill(part, g, holder, fo)
    return holder
  }
  const cyl = (part, r, h, x, y, z, fo = 0.2) => {
    const g = new THREE.CylinderGeometry(r, r, h, 24)
    const holder = holderAt(part, x, y, z)
    line(part, new THREE.EdgesGeometry(g, 30), holder)
    fill(part, g, holder, fo)
    return holder
  }
  const segs = (flat) => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(flat, 3))
    return g
  }
  const circle = (part, r, y, parent, seg = 56) => {
    const pts = []
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2, b = ((i + 1) / seg) * Math.PI * 2
      pts.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(b) * r, y, Math.sin(b) * r)
    }
    return line(part, segs(pts), parent)
  }

  // --- base ---
  const base = addPart('base', [0, -1, 0], 1.0, [W / 2, 0.06, D / 2])
  box(base, W + 0.2, 0.12, D + 0.2, 0, 0.06, 0, 0.2)
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(base, 0.14, 0.1, 0.14, x * (W / 2 - 0.05), -0.04, z * (D / 2 - 0.05), 0.3)

  // --- koil kondensor (bentuk U) + sirip ---
  const coil = addPart('coil', [0, 0, -1], 0.9, [-W / 2 + 0.2, H * 0.55, 0])
  const coilH = H * 0.74
  const cy = 0.12 + coilH / 2 + 0.05
  const fins = (holder, axis, len, h, n) => {
    const pts = []
    for (let i = 1; i < n; i++) {
      const y = -h / 2 + (h * i) / n
      if (axis === 'x') pts.push(-len / 2, y, 0.05, len / 2, y, 0.05)
      else pts.push(0.05, y, -len / 2, 0.05, y, len / 2)
    }
    line(coil, segs(pts), holder, 0x8fc3f0, 0.7)
  }
  const back = box(coil, W - 0.3, coilH, 0.1, 0, cy, -D / 2 + 0.2, 0.18)
  fins(back, 'x', W - 0.3, coilH, 18)
  const left = box(coil, 0.1, coilH, D - 0.4, -W / 2 + 0.2, cy, 0, 0.18)
  fins(left, 'z', D - 0.4, coilH, 18)
  const right = box(coil, 0.1, coilH, D - 0.4, W / 2 - 0.2, cy, 0, 0.18)
  fins(right, 'z', D - 0.4, coilH, 18)

  // --- kompresor + akumulator ---
  const comp = addPart('compressor', [0, 0, 1], 1.0, [0.3, 0.55, 0.1])
  cyl(comp, 0.3, 0.78, 0, 0.55, 0.1, 0.26)
  cyl(comp, 0.14, 0.56, 0.58, 0.46, 0.05, 0.26)
  cyl(comp, 0.1, 0.3, -0.5, 0.33, 0.15, 0.26)

  // --- pipa tembaga ---
  const pipes = addPart('pipes', [0, 0.25, 0.7], 0.9, [0.3, 1.35, 0.1])
  const mkPipe = (pts, r = 0.03) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)))
    const g = new THREE.TubeGeometry(curve, 40, r, 8, false)
    const m = new THREE.MeshBasicMaterial({ color: COPPER, transparent: true, opacity: 0.95 })
    pipes.group.add(new THREE.Mesh(g, m))
    pipes.mats.push({ m, base: new THREE.Color(COPPER), kind: 'p', op: 0.95 })
  }
  mkPipe([[0, 0.95, 0.1], [0.1, 1.3, 0.2], [-0.3, 1.5, -0.2], [-0.6, 1.3, -0.5]])
  mkPipe([[0.58, 0.76, 0.05], [0.6, 1.2, -0.1], [0.5, 1.5, -0.45], [0.2, 1.55, -0.6]])
  mkPipe([[-0.5, 0.48, 0.15], [-0.62, 0.8, 0.0], [-0.7, 1.0, -0.3]], 0.025)

  // --- kipas + motor ---
  const fan = addPart('fan', [0, 1, 0], 1.3, [0.5, H - 0.1, 0])
  const fanG = new THREE.Group()
  fanG.position.y = H - 0.15
  fan.group.add(fanG)
  circle(fan, 0.66, 0, fanG)
  circle(fan, 0.66, 0.1, fanG)
  const rim = []
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    rim.push(Math.cos(a) * 0.66, 0, Math.sin(a) * 0.66, Math.cos(a) * 0.66, 0.1, Math.sin(a) * 0.66)
  }
  line(fan, segs(rim), fanG, LINE, 0.6)
  const blades = new THREE.Group()
  fanG.add(blades)
  for (let i = 0; i < 5; i++) {
    const bg = new THREE.Group()
    bg.rotation.y = (i / 5) * Math.PI * 2
    const geo = new THREE.BoxGeometry(0.52, 0.014, 0.2)
    const h = new THREE.Group()
    h.position.x = 0.4
    h.rotation.x = 0.45
    h.add(new THREE.Group())
    bg.add(h)
    blades.add(bg)
    line(fan, new THREE.EdgesGeometry(geo), h)
    fill(fan, geo, h, 0.35)
  }
  const hub = cyl(fan, 0.13, 0.12, 0, 0.04, 0, 0.4)
  fanG.add(hub)
  const motor = cyl(fan, 0.1, 0.5, 0, -0.28, 0, 0.3)
  fanG.add(motor)
  const stay = []
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5
    stay.push(Math.cos(a) * 0.1, -0.2, Math.sin(a) * 0.1, Math.cos(a) * 0.66, -0.0, Math.sin(a) * 0.66)
  }
  line(fan, segs(stay), fanG, LINE, 0.7)

  // --- panel atas (grille) ---
  const top = addPart('top', [0, 1, 0], 2.4, [-0.5, H + 0.02, 0.45])
  box(top, W, 0.04, D, 0, H + 0.02, 0, 0.1)
  const tg = holderAt(top, 0, H + 0.04, 0)
  for (const r of [0.12, 0.26, 0.4, 0.54, 0.66]) circle(top, r, 0, tg, 48)
  const rad = []
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    rad.push(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12, Math.cos(a) * 0.66, 0, Math.sin(a) * 0.66)
  }
  line(top, segs(rad), tg, LINE, 0.8)

  // --- dinding casing ---
  const hc = H - 0.12
  const cyc = 0.12 + hc / 2
  const front = addPart('front', [0, 0, 1], 2.2, [0, 1, D / 2])
  box(front, W, hc, 0.04, 0, cyc, D / 2, 0.07)
  const lv = []
  for (let i = 1; i < 16; i++) lv.push(-W / 2 + 0.18, 0.12 + (hc * i) / 16, D / 2 + 0.03, W / 2 - 0.18, 0.12 + (hc * i) / 16, D / 2 + 0.03)
  line(front, segs(lv), null, 0x8fc3f0, 0.6)
  const backW = addPart('back', [0, 0, -1], 2.2, [0, 1, -D / 2])
  box(backW, W, hc, 0.04, 0, cyc, -D / 2, 0.07)
  const lw = addPart('left', [-1, 0, 0], 2.0, [-W / 2, 1, 0])
  box(lw, 0.04, hc, D, -W / 2, cyc, 0, 0.07)
  const rw = addPart('right', [1, 0, 0], 2.0, [W / 2, 1, 0])
  box(rw, 0.04, hc, D, W / 2, cyc, 0, 0.07)

  // lantai
  const grid = new THREE.GridHelper(9, 18, 0x7fb4e8, 0x3b78c0)
  grid.position.y = -0.1
  grid.material.transparent = true
  grid.material.opacity = 0.32
  grid.material.depthWrite = false

  // --- garis dimensi (skema, 1 satuan = 500 mm) ---
  const dims = []
  const V = (x, y, z) => new THREE.Vector3(x, y, z)
  const addDim = (key, parent, a, b, tick, ext = []) => {
    const pts = [a.x, a.y, a.z, b.x, b.y, b.z]
    for (const e of [a, b]) pts.push(e.x - tick.x, e.y - tick.y, e.z - tick.z, e.x + tick.x, e.y + tick.y, e.z + tick.z)
    for (const [f, t] of ext) pts.push(f.x, f.y, f.z, t.x, t.y, t.z)
    const mat = new THREE.LineBasicMaterial({ color: MARK, transparent: true, opacity: 0 })
    parent.add(new THREE.LineSegments(segs(pts), mat))
    dims.push({ key, mat, parent, anchor: a.clone().add(b).multiplyScalar(0.5) })
  }
  const off = 0.5
  addDim('w', unit, V(-W / 2, -0.1, D / 2 + off), V(W / 2, -0.1, D / 2 + off), V(0, 0, 0.1),
    [[V(-W / 2, -0.1, D / 2), V(-W / 2, -0.1, D / 2 + off + 0.08)], [V(W / 2, -0.1, D / 2), V(W / 2, -0.1, D / 2 + off + 0.08)]])
  addDim('h', unit, V(W / 2 + off, -0.1, D / 2), V(W / 2 + off, H, D / 2), V(0.1, 0, 0),
    [[V(W / 2, H, D / 2), V(W / 2 + off + 0.08, H, D / 2)], [V(W / 2, -0.1, D / 2), V(W / 2 + off + 0.08, -0.1, D / 2)]])
  addDim('d', unit, V(-W / 2 - off, -0.1, -D / 2), V(-W / 2 - off, -0.1, D / 2), V(0.1, 0, 0),
    [[V(-W / 2, -0.1, -D / 2), V(-W / 2 - off - 0.08, -0.1, -D / 2)], [V(-W / 2, -0.1, D / 2), V(-W / 2 - off - 0.08, -0.1, D / 2)]])
  addDim('fan', fan.group, V(-0.66, H + 0.05, 0), V(0.66, H + 0.05, 0), V(0, 0, 0.1),
    [[V(-0.66, H - 0.15, 0), V(-0.66, H + 0.13, 0)], [V(0.66, H - 0.15, 0), V(0.66, H + 0.13, 0)]])

  return { unit, parts, blades, grid, dims }
}

export const DIM_TEXT = { w: '1.000 mm', h: '1.150 mm', d: '750 mm', fan: 'Ø 660 mm' }

/**
 * Unit outdoor HVAC 3D bergaya blueprint.
 * `stateRef.current` = { explode: 0..1, focus: ['coil', ...], yaw: rad, auto?: bool }
 * Dibaca tiap frame, jadi scroll tidak memicu render ulang React.
 */
export default function HvacScene({ stateRef, labels = [], className = '', autoRotate = true, tilt = true, airflow = false }) {
  const mount = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = mount.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    const canvas = renderer.domElement
    Object.assign(canvas.style, { width: '100%', height: '100%', display: 'block', touchAction: 'pan-y' })
    el.prepend(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    const { unit, parts, blades, grid, dims } = buildUnit()
    scene.add(grid, unit)
    unit.position.y = 0

    const labelEls = [...el.querySelectorAll('[data-label]')]
    const dimEls = [...el.querySelectorAll('[data-dim]')]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // aliran udara: partikel naik dari kipas
    let flow = null
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (airflow && !reduceMotion) {
      const N = 64
      const pos = new Float32Array(N * 3)
      const alpha = new Float32Array(N)
      const sd = Array.from({ length: N }, () => ({}))
      const spawn = (s, spread) => {
        const a = Math.random() * Math.PI * 2
        const r = Math.sqrt(Math.random()) * 0.55
        s.x = Math.cos(a) * r; s.z = Math.sin(a) * r
        s.v = 0.16 + Math.random() * 0.16
        s.ph = Math.random() * 6.28
        s.life = spread ? Math.random() : 0
      }
      sd.forEach((s) => spawn(s, true))
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1))
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false,
        uniforms: { uSize: { value: 8 }, uColor: { value: new THREE.Color(LINE) } },
        vertexShader: 'attribute float aAlpha; varying float vA; uniform float uSize; void main(){ vA=aAlpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=uSize/-mv.z; gl_Position=projectionMatrix*mv; }',
        fragmentShader: 'varying float vA; uniform vec3 uColor; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(uColor, vA*smoothstep(.5,.05,d)); }',
      })
      const points = new THREE.Points(geo, mat)
      points.frustumCulled = false
      parts.fan.group.add(points)
      flow = { N, pos, alpha, sd, spawn, geo, mat }
    }

    let w = 1, h = 1, fit = 1
    const resize = () => {
      w = el.clientWidth || 1
      h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      fit = Math.max(1, 0.95 / camera.aspect)
      camera.updateProjectionMatrix()
      if (flow) flow.mat.uniforms.uSize.value = (0.07 * canvas.height) / (2 * Math.tan((34 / 2) * Math.PI / 180))
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '100px' })
    io.observe(el)

    let px = 0, py = 0
    const onMove = (e) => {
      px = (e.clientX / window.innerWidth) * 2 - 1
      py = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (tilt) window.addEventListener('pointermove', onMove, { passive: true })

    const clock = new THREE.Clock()
    let raf = 0
    let ex = 0, tx = 0, ty = 0, yawS = 0, autoYaw = 0
    const tmp = new THREE.Vector3()
    const markC = new THREE.Color(MARK)
    const names = Object.keys(parts)

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) { clock.getDelta(); return }
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime
      const st = stateRef.current
      let explode = st.explode || 0
      let focus = st.focus || []
      let yawT = st.yaw || 0

      if (st.auto) {
        const cyc = (t / 3.2) % 4
        const i = Math.floor(cyc)
        const k = cyc - i
        explode = Math.sin(Math.min(1, k * 1.2) * Math.PI) * 0.95
        focus = [['compressor', 'pipes'], ['coil'], ['fan', 'top'], []][i]
        yawT = Math.floor(t / 3.2) * 0.5
      }

      const k1 = 1 - Math.exp(-dt * 5)
      ex += (explode - ex) * k1
      tx += (px - tx) * k1
      ty += (py - ty) * k1
      yawS += (yawT - yawS) * k1
      if (autoRotate && !reduce) autoYaw += dt * 0.22

      unit.rotation.y = 0.62 + autoYaw + yawS + tx * 0.5
      unit.rotation.x = ty * 0.1

      const dist = (6.1 + ex * 4.6) * fit
      camera.position.set(0, 2.5 + ex * 0.8, dist)
      camera.lookAt(0, 1.35 + ex * 1.05, 0)

      if (!reduce) blades.rotation.y -= dt * 2.4

      if (flow) {
        for (let i = 0; i < flow.N; i++) {
          const s = flow.sd[i]
          s.life += dt * s.v
          if (s.life >= 1) flow.spawn(s, false)
          const k = s.life
          flow.pos[i * 3] = s.x * (1 + k * 0.7) + Math.sin(t * 1.4 + s.ph) * 0.06 * k
          flow.pos[i * 3 + 1] = H - 0.05 + k * 2.6
          flow.pos[i * 3 + 2] = s.z * (1 + k * 0.7) + Math.cos(t * 1.2 + s.ph) * 0.06 * k
          flow.alpha[i] = Math.sin(Math.PI * k) * 0.7
        }
        flow.geo.attributes.position.needsUpdate = true
        flow.geo.attributes.aAlpha.needsUpdate = true
      }

      // garis dimensi: tampak utuh saat terakit, bergeser ke ukuran kipas saat dibongkar
      for (const d of dims) {
        d.mat.opacity = d.key === 'fan' ? clamp01(ex * 2.2 - 0.5) * 0.95 : clamp01(1 - ex * 1.4) * 0.85
      }

      const anyFocus = focus.length > 0 ? 1 : 0
      for (const n of names) {
        const p = parts[n]
        p.group.position.copy(p.dir).multiplyScalar(p.dist * ex)
        const tgt = focus.includes(n) ? 1 : 0
        p.f += (tgt - p.f) * (1 - Math.exp(-dt * 8))
        const dimT = anyFocus * (1 - tgt) * ex
        p.dim += (dimT - p.dim) * (1 - Math.exp(-dt * 8))
        for (const mm of p.mats) {
          if (mm.kind === 'l') {
            mm.m.color.copy(mm.base).lerp(markC, p.f)
            mm.m.opacity = mm.op * (1 - 0.6 * p.dim)
          } else if (mm.kind === 'f') {
            mm.m.color.copy(mm.base).lerp(markC, p.f * 0.5)
            mm.m.opacity = mm.op * (1 - 0.5 * p.dim) + p.f * 0.22
          } else {
            mm.m.color.copy(mm.base).lerp(markC, p.f * 0.7)
            mm.m.opacity = mm.op * (1 - 0.55 * p.dim)
          }
        }
      }

      renderer.render(scene, camera)

      for (const de of dimEls) {
        const d = dims.find((x) => x.key === de.dataset.dim)
        if (!d) continue
        tmp.copy(d.anchor)
        d.parent.localToWorld(tmp)
        tmp.project(camera)
        de.style.transform = `translate3d(${((tmp.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-tmp.y * 0.5 + 0.5) * h).toFixed(1)}px, 0)`
        de.style.opacity = (d.mat.opacity > 0.05 ? Math.min(1, d.mat.opacity * 1.2) : 0).toFixed(2)
      }

      for (const le of labelEls) {
        const p = parts[le.dataset.label]
        if (!p) continue
        tmp.copy(p.anchor)
        p.group.localToWorld(tmp)
        tmp.project(camera)
        const x = (tmp.x * 0.5 + 0.5) * w
        const y = (-tmp.y * 0.5 + 0.5) * h
        le.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
        le.style.opacity = clamp01(p.f * (ex * 1.6 - 0.2)).toFixed(2)
      }
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) o.material.dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [stateRef, autoRotate, tilt, airflow])

  return (
    <div ref={mount} className={`relative overflow-hidden ${className}`} role="img" aria-label="Model 3D unit outdoor HVAC bergaya blueprint">
      {failed && (
        <div className="absolute inset-0 grid place-items-center p-6 text-center font-mono text-xs text-dim">
          Browser ini tidak mendukung WebGL, sehingga model 3D tidak ditampilkan.
        </div>
      )}
      {Object.entries(DIM_TEXT).map(([k, text]) => (
        <div key={k} data-dim={k} className="pointer-events-none absolute left-0 top-0 opacity-0" style={{ willChange: 'transform' }}>
          <span className={`block -translate-y-1/2 ${k === 'h' ? '-translate-x-[115%]' : '-translate-x-1/2'} whitespace-nowrap border border-mark/60 bg-bp-deep/85 px-1.5 py-0.5 font-mono text-[11.5px] text-mark`}>{text}</span>
        </div>
      ))}
      {labels.map((l) => (
        <div key={l.part} data-label={l.part} className="pointer-events-none absolute left-0 top-0 opacity-0" style={{ willChange: 'transform' }}>
          <span className="flex -translate-y-1/2 items-center">
            <i className="block size-2 -translate-x-1 rounded-full bg-mark" />
            <i className="block h-px w-8 bg-mark" />
            <b className="whitespace-nowrap border border-mark bg-bp-deep/85 px-2 py-1 font-mono text-xs font-medium text-white">{l.text}</b>
          </span>
        </div>
      ))}
    </div>
  )
}
