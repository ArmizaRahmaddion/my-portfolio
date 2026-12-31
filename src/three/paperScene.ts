import * as THREE from 'three'

/**
 * Lembaran nota dan laporan beterbangan di sekitar foto, lalu tersusun menjadi satu layar
 * aplikasi. Sisi depan tiap lembar adalah dokumen, sisi belakangnya potongan
 * tangkapan layar. Semua gerak dihitung di vertex shader dari satu angka: uP.
 */

const COLS = 12
const ROWS = 4
const COUNT = COLS * ROWS
const VIEW_H = 10
const FOV = 35
const CAM_Z = VIEW_H / 2 / Math.tan((FOV * Math.PI) / 360)
const DOCS = 4

export interface PaperScene {
  setProgress(p: number): void
  setIntro(p: number): void
  setPointer(x: number, y: number): void
  setActive(on: boolean): void
  dispose(): void
}

const vertexShader = /* glsl */ `
  attribute vec3 aStart;
  attribute vec3 aRot;
  attribute vec2 aCell;
  attribute vec4 aLook; // tint index, doc index, delay, seed
  uniform float uP, uIntro, uTime, uSheet;
  uniform vec2 uGrid, uTile, uOrigin;
  uniform vec3 uEnd;
  varying vec2 vUv;
  varying vec2 vCell;
  varying vec3 vNormal;
  varying float vTint, vDoc, vP;

  mat3 rotXYZ(vec3 r) {
    vec3 c = cos(r), s = sin(r);
    return mat3(c.z, s.z, 0., -s.z, c.z, 0., 0., 0., 1.)
         * mat3(c.y, 0., -s.y, 0., 1., 0., s.y, 0., c.y)
         * mat3(1., 0., 0., 0., c.x, s.x, 0., -s.x, c.x);
  }

  void main() {
    float seed = aLook.w;
    float p = clamp((uP - aLook.z * 0.45) / 0.55, 0., 1.);
    p = p * p * (3. - 2. * p);
    float loose = 1. - p;

    vec2 size = mix(vec2(uSheet, uSheet * 1.414), uTile, p);
    vec3 pos = vec3(position.xy * size, 0.);

    // Lengkung kertas, hilang saat lembar sampai di tempatnya
    float a = (0.16 + 0.12 * sin(uTime * 0.8 + seed * 40.)) * loose;
    float b = 0.18 * sin(uTime * 0.6 + seed * 23.) * loose;
    pos.z = a * pos.x * pos.x + b * pos.x * pos.y;
    vec3 n = normalize(vec3(-(2. * a * pos.x + b * pos.y), -b * pos.x, 1.));

    vec3 drift = vec3(sin(uTime * 0.35 + seed * 11.), cos(uTime * 0.42 + seed * 17.), sin(uTime * 0.3 + seed * 29.));
    float intro = clamp(uIntro * 1.5 - seed * 0.5, 0., 1.);
    vec3 start = mix(vec3(uOrigin, -1.5), aStart, intro) + drift * 0.16;
    vec3 spin = aRot + drift.yzx * 0.18 + (1. - intro) * 2.5;

    vec3 end = uEnd + vec3((aCell.x + 0.5 - uGrid.x * 0.5) * uTile.x, (uGrid.y * 0.5 - aCell.y - 0.5) * uTile.y, 0.);
    mat3 r = rotXYZ(mix(spin, vec3(0., 3.14159265, 0.), p));
    vec3 center = mix(start, end, p);
    center.z += sin(p * 3.14159265) * (1.2 + seed * 1.6);

    vUv = uv;
    vCell = aCell;
    vNormal = r * n;
    vTint = aLook.x;
    vDoc = aLook.y;
    vP = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(r * pos + center, 1.);
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uDocs, uScreen;
  uniform vec2 uGrid;
  uniform vec3 uTints[5];
  varying vec2 vUv;
  varying vec2 vCell;
  varying vec3 vNormal;
  varying float vTint, vDoc, vP;

  void main() {
    vec3 color;
    vec3 n = normalize(vNormal);
    if (gl_FrontFacing) {
      vec3 paper = texture2D(uDocs, vec2((vDoc + vUv.x) / ${DOCS}., vUv.y)).rgb;
      color = paper * uTints[int(vTint + 0.5)];
    } else {
      n = -n;
      vec2 uv = vec2(vCell.x + 1. - vUv.x, uGrid.y - 1. - vCell.y + vUv.y) / uGrid;
      color = texture2D(uScreen, uv).rgb;
    }
    float light = 0.84 + 0.16 * clamp(dot(n, normalize(vec3(-0.35, 0.55, 0.8))) * 1.15, 0., 1.);
    gl_FragColor = vec4(color * mix(light, 1., smoothstep(0.8, 1., vP)), 1.);
  }
`

/** Empat contoh dokumen digambar di canvas, jadi tidak perlu file gambar tambahan */
function drawDocs() {
  const w = 512
  const h = 724
  const canvas = document.createElement('canvas')
  canvas.width = w * DOCS
  canvas.height = h
  const c = canvas.getContext('2d')!
  const titles = ['NOTA PENJUALAN', 'LAPORAN BULANAN', 'SURAT PERMOHONAN', 'KARTU STOK BARANG']
  const stamps = ['#1769ff', '#ff654a', '#1769ff', '#ff654a']
  for (let i = 0; i < DOCS; i++) {
    c.save()
    c.translate(i * w, 0)
    c.fillStyle = '#ffffff'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#151b26'
    c.beginPath()
    c.arc(72, 74, 24, 0, Math.PI * 2)
    c.fill()
    c.fillRect(116, 56, 270, 13)
    c.fillRect(116, 80, 190, 9)
    c.fillRect(44, 118, w - 88, 4)
    c.font = '700 27px "DM Sans Variable", sans-serif'
    c.textAlign = 'center'
    c.fillText(titles[i], w / 2, 176)
    c.fillStyle = '#a9adb8'
    const isForm = i === 3
    for (let row = 0; row < 11; row++) {
      const y = 222 + row * 28
      if (isForm) {
        c.fillRect(44, y, 110, 9)
        c.strokeStyle = '#a9adb8'
        c.lineWidth = 2
        c.strokeRect(180, y - 8, w - 224, 22)
      } else {
        c.fillRect(44, y, (row % 4 === 3 ? 0.52 : 0.94 + 0.06 * Math.sin(row * 5 + i)) * (w - 88), 9)
      }
    }
    c.strokeStyle = stamps[i]
    c.lineWidth = 6
    c.globalAlpha = 0.85
    c.beginPath()
    c.arc(330, 610, 48, 0, Math.PI * 2)
    c.stroke()
    c.lineWidth = 2
    c.beginPath()
    c.arc(330, 610, 36, 0, Math.PI * 2)
    c.stroke()
    c.globalAlpha = 1
    c.strokeStyle = '#151b26'
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(340, 630)
    c.bezierCurveTo(360, 560, 385, 560, 380, 620)
    c.bezierCurveTo(378, 650, 410, 570, 420, 612)
    c.bezierCurveTo(424, 632, 440, 604, 462, 600)
    c.stroke()
    c.restore()
  }
  return canvas
}

function roundedPlane(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0)
  s.lineTo(x + w, y + h - r)
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2)
  s.lineTo(x + r, y + h)
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI)
  s.lineTo(x, y + r)
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5)
  const g = new THREE.ShapeGeometry(s, 10)
  const pos = g.attributes.position
  const uv = g.attributes.uv
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5)
  return g
}

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

export async function createPaperScene(
  host: HTMLElement,
  src: { photo: string; screen: string },
): Promise<PaperScene> {
  const loader = new THREE.TextureLoader()
  const [photoTex, screenTex] = await Promise.all([loader.loadAsync(src.photo), loader.loadAsync(src.screen), document.fonts.ready])

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'
  host.appendChild(renderer.domElement)

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  photoTex.colorSpace = THREE.SRGBColorSpace
  photoTex.anisotropy = maxAniso
  screenTex.anisotropy = maxAniso
  const docsTex = new THREE.CanvasTexture(drawDocs())
  docsTex.anisotropy = maxAniso

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60)
  camera.position.z = CAM_Z

  // --- Lembaran dokumen ---
  const base = new THREE.PlaneGeometry(1, 1, 10, 10)
  const geo = new THREE.InstancedBufferGeometry()
  geo.index = base.index
  geo.setAttribute('position', base.attributes.position)
  geo.setAttribute('uv', base.attributes.uv)
  geo.instanceCount = COUNT
  const start = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 3), 3)
  const rot = new Float32Array(COUNT * 3)
  const cell = new Float32Array(COUNT * 2)
  const look = new Float32Array(COUNT * 4)
  const rnd = seeded(20261)
  for (let i = 0; i < COUNT; i++) {
    const col = i % COLS
    const row = Math.floor(i / COLS)
    rot.set([(rnd() - 0.5) * 1.5, (rnd() - 0.5) * 1.7, (rnd() - 0.5) * 2.2], i * 3)
    cell.set([col, row], i * 2)
    const t = rnd()
    const tint = t < 0.68 ? 0 : t < 0.78 ? 1 : t < 0.88 ? 2 : 3
    look.set([tint, Math.floor(rnd() * DOCS), (col / COLS) * 0.75 + rnd() * 0.25, rnd()], i * 4)
  }
  geo.setAttribute('aStart', start)
  geo.setAttribute('aRot', new THREE.InstancedBufferAttribute(rot, 3))
  geo.setAttribute('aCell', new THREE.InstancedBufferAttribute(cell, 2))
  geo.setAttribute('aLook', new THREE.InstancedBufferAttribute(look, 4))

  const uniforms = {
    uP: { value: 0 },
    uIntro: { value: 0 },
    uTime: { value: 0 },
    uSheet: { value: 1.1 },
    uGrid: { value: new THREE.Vector2(COLS, ROWS) },
    uTile: { value: new THREE.Vector2(1, 1) },
    uOrigin: { value: new THREE.Vector2() },
    uEnd: { value: new THREE.Vector3() },
    uDocs: { value: docsTex },
    uScreen: { value: screenTex },
    uTints: {
      value: ['#fffdf8', '#ffd45c', '#c5f558', '#ff8a74', '#ffffff'].map((h) => {
        const n = parseInt(h.slice(1), 16)
        return new THREE.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
      }),
    },
  }
  const paperMat = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: THREE.DoubleSide })
  const papers = new THREE.Mesh(geo, paperMat)
  papers.frustumCulled = false
  const tilt = new THREE.Group()
  tilt.add(papers)
  scene.add(tilt)

  // Layar utuh menutup sambungan antar lembar setelah semuanya tersusun
  const wholeTex = screenTex.clone()
  wholeTex.colorSpace = THREE.SRGBColorSpace
  const wholeMat = new THREE.MeshBasicMaterial({ map: wholeTex, transparent: true, opacity: 0 })
  const whole = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), wholeMat)
  tilt.add(whole)

  // --- Foto dan lingkaran warna, sama seperti sampul portofolio PDF ---
  const card = new THREE.Group()
  const PW = 3.7
  const PH = (PW * photoTex.image.height) / photoTex.image.width
  const cardGeo = roundedPlane(PW, PH, 0.16)
  const photoMat = new THREE.MeshBasicMaterial({ map: photoTex })
  const flat = (hex: string) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide })
  const photo = new THREE.Mesh(cardGeo, photoMat)
  const backing = new THREE.Mesh(cardGeo, flat('#ff654a'))
  backing.position.set(-0.28, -0.24, -0.25)
  backing.rotation.z = -0.07
  const discGeo = new THREE.CircleGeometry(1, 72)
  const sun = new THREE.Mesh(discGeo, flat('#ffd45c'))
  sun.position.set(PW / 2 - 0.1, PH / 2 - 0.25, 0.35)
  sun.scale.setScalar(0.55)
  card.add(backing, photo, sun)
  const lime = new THREE.Mesh(discGeo, flat('#c5f558'))
  scene.add(card, lime)

  let progress = 0
  let intro = 0
  let cardScale = 1
  const cardHome = new THREE.Vector2()
  const limeHome = new THREE.Vector3()

  function layout() {
    const w = host.clientWidth || 1
    const h = host.clientHeight || 1
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const viewW = VIEW_H * camera.aspect
    const narrow = camera.aspect < 0.95

    if (narrow) {
      cardHome.set(viewW * 0.06, 1.75)
      cardScale = Math.min(0.92, (viewW * 0.52) / PW)
      limeHome.set(-viewW * 0.36, 0.2, -1)
      lime.scale.setScalar(0.5)
    } else {
      cardHome.set(viewW * 0.25, -0.2)
      cardScale = Math.min(1.25, (viewW * 0.25) / PW)
      limeHome.set(viewW * 0.02, 2.6, -2)
      lime.scale.setScalar(0.8)
    }
    uniforms.uSheet.value = narrow ? 0.72 : 1.15
    uniforms.uOrigin.value.copy(cardHome)

    // Sebar lembar di sekitar foto, jauh dari wajah dan dari judul
    const r = seeded(77)
    const halfW = (PW * cardScale) / 2
    const halfH = (PH * cardScale) / 2
    for (let i = 0; i < COUNT; i++) {
      let x = 0
      let y = 0
      let z = 0
      for (let tries = 0; tries < 60; tries++) {
        z = -6 + r() * 9
        const k = (CAM_Z - z) / CAM_Z
        const sx = narrow ? (r() - 0.5) * 1.15 * viewW : (-0.12 + r() * 0.68) * viewW
        const sy = narrow ? 0.1 + r() * 4.8 : (r() - 0.5) * 11
        const nearCard = Math.abs(sx - cardHome.x) < halfW + 0.55 && Math.abs(sy - cardHome.y) < halfH + 0.35
        const overText = !narrow && sx < viewW * 0.08 && sy < 2.7
        x = sx * k
        y = sy * k
        if (!(nearCard && z > -1.2) && !overText) break
      }
      start.setXYZ(i, x, y, z)
    }
    start.needsUpdate = true

    // Ukuran akhir layar aplikasi
    const aspect = screenTex.image.width / screenTex.image.height
    const px = VIEW_H / h
    const sw = Math.min(viewW * 0.9, 1100 * px, VIEW_H * 0.62 * aspect)
    const sh = sw / aspect
    uniforms.uTile.value.set(sw / COLS, sh / ROWS)
    uniforms.uEnd.value.set(0, narrow ? 0 : -0.95, 0)
    whole.position.copy(uniforms.uEnd.value)
    whole.position.z = 0.012
    whole.scale.set(sw, sh, 1)
    dirty = true
  }

  const pointer = new THREE.Vector2()
  const eased = new THREE.Vector2()
  let active = true
  let dirty = true
  let raf = 0
  let last = performance.now()

  function frame(now: number) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!active && !dirty) return
    dirty = false
    uniforms.uTime.value += dt
    uniforms.uP.value = progress
    uniforms.uIntro.value = intro
    eased.lerp(pointer, 1 - Math.exp(-dt * 4))

    const loose = 1 - progress
    camera.position.x = eased.x * 0.55 * loose
    camera.position.y = eased.y * 0.35 * loose
    camera.lookAt(0, 0, 0)

    // Foto naik keluar layar di awal scroll
    const out = THREE.MathUtils.smoothstep(progress, 0, 0.42)
    const pop = 1 - Math.pow(1 - Math.min(1, intro * 1.6), 3)
    card.position.set(cardHome.x, cardHome.y + out * 11 - (1 - pop) * 9, 0)
    card.scale.setScalar(cardScale)
    card.rotation.set(-eased.y * 0.12, eased.x * 0.2, 0.06 + out * 0.35 + Math.sin(uniforms.uTime.value * 0.5) * 0.012)
    lime.position.set(limeHome.x, limeHome.y + out * 9, limeHome.z)
    card.visible = lime.visible = out < 1

    wholeMat.opacity = THREE.MathUtils.smoothstep(progress, 0.985, 1)
    whole.visible = wholeMat.opacity > 0
    renderer.render(scene, camera)
  }

  const ro = new ResizeObserver(layout)
  ro.observe(host)
  layout()
  raf = requestAnimationFrame(frame)

  return {
    setProgress(p) {
      progress = p
      dirty = true
    },
    setIntro(p) {
      intro = p
      dirty = true
    },
    setPointer(x, y) {
      pointer.set(x, y)
    },
    setActive(on) {
      active = on
    },
    dispose() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          ;(o.material as THREE.Material).dispose()
        }
      })
      base.dispose()
      ;[photoTex, screenTex, wholeTex, docsTex].forEach((t) => t.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
