import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { DURATION, type HeroSceneMode } from '@/sceneConfig'

export type SceneVariant = 'hero' | 'projects' | 'goals'

interface SceneCanvasProps {
  variant: SceneVariant
  heroMode?: HeroSceneMode
  paused?: boolean
  onReady?: () => void
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeCircleLine(radius: number, color: number, opacity: number, segments = 128, dashed = false) {
  const pts: THREE.Vector3[] = []
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2
    pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0))
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts)
  const mat = dashed
    ? new THREE.LineDashedMaterial({ color, transparent: true, opacity, dashSize: 0.12, gapSize: 0.1, depthWrite: false })
    : new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false })
  const line = new THREE.LineLoop(geo, mat)
  if (dashed) line.computeLineDistances()
  return line
}

function makeBadgeSprite(label: string, color: string, sublabel?: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = 'rgba(12, 18, 30, 0.86)'
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(26, 26, 204, 204, 44)
  ctx.fill()
  ctx.globalAlpha = 0.45
  ctx.stroke()
  ctx.globalAlpha = 1
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(62, 52)
  ctx.lineTo(96, 52)
  ctx.stroke()
  ctx.fillStyle = color
  ctx.font = '600 66px "Space Grotesk", "Inter", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, 128, sublabel ? 114 : 132)
  if (sublabel) {
    ctx.fillStyle = '#A0AAB8'
    ctx.font = '500 24px "JetBrains Mono", monospace'
    ctx.fillText(sublabel, 128, 172)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false })
  const sprite = new THREE.Sprite(mat)
  sprite.renderOrder = 10
  sprite.scale.set(0.78, 0.78, 1)
  return sprite
}

function makeScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 740
  const ctx = canvas.getContext('2d')!

  const grad = ctx.createLinearGradient(0, 0, 1200, 740)
  grad.addColorStop(0, '#0D1424')
  grad.addColorStop(1, '#090D18')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1200, 740)

  // Window chrome
  ctx.fillStyle = '#121C2F'
  ctx.fillRect(0, 0, 1200, 64)
  const dots = ['#7C5CFC', '#00D4FF', '#F5F7FA']
  dots.forEach((c, i) => {
    ctx.fillStyle = c
    ctx.globalAlpha = i === 2 ? 0.45 : 0.9
    ctx.beginPath()
    ctx.arc(34 + i * 26, 32, 7, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.globalAlpha = 1
  ctx.fillStyle = '#F5F7FA'
  ctx.font = '600 23px "Space Grotesk", sans-serif'
  ctx.fillText('explore_data.py', 130, 40)
  ctx.fillStyle = '#00D4FF'
  ctx.font = '500 19px "JetBrains Mono", monospace'
  ctx.fillText('PYTHON  ·  NOTEBOOK', 935, 39)

  // Code strip
  ctx.fillStyle = '#0A101D'
  ctx.fillRect(28, 92, 1144, 104)
  ctx.font = '500 22px "JetBrains Mono", monospace'
  ctx.fillStyle = '#7C5CFC'
  ctx.fillText('import', 52, 132)
  ctx.fillStyle = '#F5F7FA'
  ctx.fillText('pandas', 140, 132)
  ctx.fillStyle = '#7C5CFC'
  ctx.fillText('as', 246, 132)
  ctx.fillStyle = '#00D4FF'
  ctx.fillText('pd', 286, 132)
  ctx.fillStyle = '#A0AAB8'
  ctx.fillText('pattern  =  pd.Series(values).rolling(12).mean()', 52, 172)

  // Main chart card
  ctx.fillStyle = '#111A2C'
  ctx.beginPath()
  ctx.roundRect(28, 218, 760, 488, 22)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.1)'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.fillStyle = '#F5F7FA'
  ctx.font = '600 25px "Space Grotesk", sans-serif'
  ctx.fillText('Signal discovery', 58, 268)
  ctx.fillStyle = '#A0AAB8'
  ctx.font = '400 18px "JetBrains Mono", monospace'
  ctx.fillText('OBSERVED  /  TREND', 526, 267)

  for (let i = 0; i < 6; i++) {
    const y = 320 + i * 62
    ctx.strokeStyle = 'rgba(160,170,184,0.12)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(64, y)
    ctx.lineTo(752, y)
    ctx.stroke()
  }

  const pts: [number, number][] = []
  for (let i = 0; i <= 36; i++) {
    const x = 66 + (i / 36) * 684
    const y = 505 - Math.sin(i * 0.42) * 48 - Math.cos(i * 0.21) * 54 - i * 4.4 + Math.sin(i * 1.3) * 14
    pts.push([x, y])
  }
  const area = ctx.createLinearGradient(0, 290, 0, 650)
  area.addColorStop(0, 'rgba(124,92,252,0.38)')
  area.addColorStop(1, 'rgba(124,92,252,0.0)')
  ctx.beginPath()
  ctx.moveTo(pts[0][0], 648)
  pts.forEach(([x, y]) => ctx.lineTo(x, y))
  ctx.lineTo(pts[pts.length - 1][0], 648)
  ctx.closePath()
  ctx.fillStyle = area
  ctx.fill()

  ctx.beginPath()
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
  ctx.strokeStyle = '#00D4FF'
  ctx.lineWidth = 5
  ctx.stroke()

  for (let i = 2; i < pts.length; i += 6) {
    ctx.beginPath()
    ctx.arc(pts[i][0], pts[i][1], 6, 0, Math.PI * 2)
    ctx.fillStyle = '#F5F7FA'
    ctx.fill()
    ctx.strokeStyle = '#7C5CFC'
    ctx.lineWidth = 4
    ctx.stroke()
  }

  // Right mini panels
  ctx.fillStyle = '#111A2C'
  ctx.beginPath()
  ctx.roundRect(812, 218, 360, 228, 22)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#A0AAB8'
  ctx.font = '500 18px "JetBrains Mono", monospace'
  ctx.fillText('DISTRIBUTION', 844, 262)
  const heights = [44, 78, 112, 88, 132, 64, 96, 52]
  heights.forEach((h, i) => {
    ctx.fillStyle = i % 3 === 0 ? '#00D4FF' : '#7C5CFC'
    ctx.globalAlpha = i % 3 === 0 ? 0.9 : 0.65
    ctx.beginPath()
    ctx.roundRect(850 + i * 37, 412 - h * 0.85, 24, h * 0.85, 5)
    ctx.fill()
  })
  ctx.globalAlpha = 1

  ctx.fillStyle = '#111A2C'
  ctx.beginPath()
  ctx.roundRect(812, 468, 360, 238, 22)
  ctx.fill()
  ctx.stroke()
  ctx.strokeStyle = 'rgba(124,92,252,0.2)'
  ctx.lineWidth = 18
  ctx.beginPath()
  ctx.arc(920, 586, 56, 0, Math.PI * 2)
  ctx.stroke()
  ctx.strokeStyle = '#7C5CFC'
  ctx.beginPath()
  ctx.arc(920, 586, 56, -Math.PI / 2, Math.PI * 1.15)
  ctx.stroke()
  ctx.fillStyle = '#F5F7FA'
  ctx.font = '600 24px "Space Grotesk", sans-serif'
  ctx.fillText('Σ  ∫  λ', 1004, 592)
  ctx.fillStyle = '#A0AAB8'
  ctx.font = '400 17px "JetBrains Mono", monospace'
  ctx.fillText('ITERATE', 1005, 624)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function makeSoftDiscTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128)
  g.addColorStop(0, 'rgba(124,92,252,0.42)')
  g.addColorStop(0.4, 'rgba(0,212,255,0.12)')
  g.addColorStop(1, 'rgba(8,11,18,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(canvas)
}

function buildLaptop() {
  const group = new THREE.Group()
  const shellMat = new THREE.MeshStandardMaterial({ color: 0x1b2333, metalness: 0.82, roughness: 0.28 })
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x090e18, metalness: 0.45, roughness: 0.42 })
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x8a79ff, emissive: 0x5b3cf0, emissiveIntensity: 0.8, metalness: 0.6, roughness: 0.3 })

  const base = new THREE.Mesh(new RoundedBoxGeometry(3.5, 0.16, 2.32, 4, 0.07), shellMat)
  group.add(base)

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(3.48, 0.15, 2.3)),
    new THREE.LineBasicMaterial({ color: 0x8ea2c8, transparent: true, opacity: 0.25 }),
  )
  group.add(edges)

  const keyWell = new THREE.Mesh(new RoundedBoxGeometry(2.96, 0.02, 1.28, 2, 0.03), darkMat)
  keyWell.position.set(0, 0.086, -0.24)
  group.add(keyWell)

  const keyGeo = new THREE.BoxGeometry(0.185, 0.026, 0.155)
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x2a364d, emissive: 0x1b2550, emissiveIntensity: 0.45, metalness: 0.3, roughness: 0.4 })
  const keys = new THREE.InstancedMesh(keyGeo, keyMat, 60)
  const dummy = new THREE.Object3D()
  let k = 0
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 12; c++) {
      dummy.position.set(-1.25 + c * 0.228, 0.106, -0.72 + r * 0.235)
      dummy.updateMatrix()
      keys.setMatrixAt(k++, dummy.matrix)
    }
  }
  group.add(keys)

  const spacebar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.027, 0.15), keyMat)
  spacebar.position.set(0, 0.107, 0.22)
  group.add(spacebar)

  const trackpad = new THREE.Mesh(
    new RoundedBoxGeometry(1.12, 0.014, 0.66, 3, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x202b3e, metalness: 0.7, roughness: 0.32 }),
  )
  trackpad.position.set(0, 0.085, 0.73)
  group.add(trackpad)

  // Front indicator light
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.018, 0.012), trimMat)
  led.position.set(0, 0, 1.163)
  group.add(led)

  const lidPivot = new THREE.Group()
  lidPivot.position.set(0, 0.05, -1.07)
  lidPivot.rotation.x = -0.22
  group.add(lidPivot)

  const lid = new THREE.Mesh(new RoundedBoxGeometry(3.5, 2.28, 0.11, 4, 0.07), shellMat)
  lid.position.set(0, 1.12, 0)
  lidPivot.add(lid)

  const bezel = new THREE.Mesh(new RoundedBoxGeometry(3.3, 2.08, 0.015, 3, 0.04), darkMat)
  bezel.position.set(0, 1.12, 0.058)
  lidPivot.add(bezel)

  const screenMat = new THREE.MeshStandardMaterial({
    map: makeScreenTexture(),
    emissive: 0xffffff,
    emissiveMap: makeScreenTexture(),
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.1,
  })
  // Reuse one texture instance for both map and emissiveMap
  screenMat.emissiveMap = screenMat.map
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.16, 1.95), screenMat)
  screen.position.set(0, 1.12, 0.068)
  lidPivot.add(screen)

  const logo = new THREE.Mesh(
    new THREE.TorusGeometry(0.17, 0.018, 12, 40),
    trimMat,
  )
  logo.position.set(0, 1.15, -0.062)
  logo.rotation.y = Math.PI
  lidPivot.add(logo)

  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 2.4, 24), darkMat)
  hinge.rotation.z = Math.PI / 2
  hinge.position.set(0, 0.03, -1.08)
  group.add(hinge)

  return group
}

function buildHeroScene() {
  const root = new THREE.Group()
  const floatGroup = new THREE.Group()
  root.add(floatGroup)

  // Holographic sphere shell
  const sphereCenter = new THREE.Group()
  sphereCenter.position.set(0.55, 0.2, -0.55)
  floatGroup.add(sphereCenter)

  const fresnelMat = new THREE.ShaderMaterial({
    uniforms: {
      uColorA: { value: new THREE.Color('#7C5CFC') },
      uColorB: { value: new THREE.Color('#00D4FF') },
      uOpacity: { value: 0.34 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.4);
        vec3 col = mix(uColorA, uColorB, clamp(vNormal.y * 0.5 + 0.5, 0.0, 1.0));
        gl_FragColor = vec4(col, rim * uOpacity);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  })
  const glowSphere = new THREE.Mesh(new THREE.SphereGeometry(2.46, 64, 48), fresnelMat)
  glowSphere.material.transparent = true
  glowSphere.userData.shaderOpacity = 0.34
  sphereCenter.add(glowSphere)

  const geoWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.34, 2),
    new THREE.MeshBasicMaterial({ color: 0x7c5cfc, wireframe: true, transparent: true, opacity: 0.11, depthWrite: false }),
  )
  sphereCenter.add(geoWire)

  const innerCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.12, 1),
    new THREE.MeshStandardMaterial({ color: 0x1a1640, emissive: 0x4c2ee8, emissiveIntensity: 0.55, wireframe: true, transparent: true, opacity: 0.5 }),
  )
  sphereCenter.add(innerCore)

  // Parametric latitude / longitude holographic rings
  const gridLines = new THREE.Group()
  for (let i = -3; i <= 3; i++) {
    const lat = (i / 4) * (Math.PI / 2)
    const r = Math.cos(lat) * 2.34
    const y = Math.sin(lat) * 2.34
    const ring = makeCircleLine(r, 0x00d4ff, i === 0 ? 0.26 : 0.11, 96)
    ring.rotation.x = Math.PI / 2
    ring.position.y = y
    gridLines.add(ring)
  }
  for (let i = 0; i < 8; i++) {
    const meridian = makeCircleLine(2.34, 0x7c5cfc, 0.1, 96)
    meridian.rotation.y = (i / 8) * Math.PI
    gridLines.add(meridian)
  }
  sphereCenter.add(gridLines)

  // Orbital rings
  const orbitGroup = new THREE.Group()
  root.add(orbitGroup)
  const ringConfigs = [
    { r: 3.35, rx: 1.18, ry: 0.32, color: 0x00d4ff, op: 0.38, dashed: true },
    { r: 3.8, rx: -0.92, ry: -0.48, color: 0x7c5cfc, op: 0.42, dashed: false },
    { r: 4.2, rx: 0.52, ry: 1.02, color: 0xa0aab8, op: 0.2, dashed: true },
  ]
  const satellites: { mesh: THREE.Mesh; radius: number; tiltX: number; tiltZ: number; speed: number; offset: number }[] = []
  ringConfigs.forEach((cfg, idx) => {
    const pivot = new THREE.Group()
    pivot.rotation.set(cfg.rx, 0, cfg.ry)
    const ring = makeCircleLine(cfg.r, cfg.color, cfg.op, 160, cfg.dashed)
    pivot.add(ring)
    orbitGroup.add(pivot)
    const sat = new THREE.Mesh(
      new THREE.OctahedronGeometry(idx === 1 ? 0.13 : 0.09, 0),
      new THREE.MeshStandardMaterial({ color: cfg.color, emissive: cfg.color, emissiveIntensity: 1.5, metalness: 0.4, roughness: 0.2 }),
    )
    pivot.add(sat)
    satellites.push({ mesh: sat, radius: cfg.r, tiltX: cfg.rx, tiltZ: cfg.ry, speed: idx % 2 === 0 ? 1 : -1, offset: idx * 2.1 })
  })

  // Laptop foreground hero mass
  const laptop = buildLaptop()
  laptop.position.set(-0.72, -0.62, 1.3)
  laptop.rotation.set(0.12, 0.32, 0.03)
  laptop.scale.setScalar(0.98)
  floatGroup.add(laptop)

  // Soft ambient contact glow below the floating laptop
  const shadowGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 4.2),
    new THREE.MeshBasicMaterial({ map: makeSoftDiscTexture(), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }),
  )
  shadowGlow.rotation.x = -Math.PI / 2
  shadowGlow.position.set(-0.55, -1.95, 1.1)
  root.add(shadowGlow)

  // Floating data bars (instanced family)
  const BAR_COUNT = 30
  const barGeo = new RoundedBoxGeometry(0.16, 1, 0.16, 2, 0.035)
  barGeo.translate(0, 0.5, 0)
  const barMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.35, roughness: 0.28, emissive: 0x221766, emissiveIntensity: 0.4 })
  const bars = new THREE.InstancedMesh(barGeo, barMat, BAR_COUNT)
  const rand = mulberry32(4217)
  const barSeeds = Array.from({ length: BAR_COUNT }, (_, i) => ({
    angle: (i / BAR_COUNT) * Math.PI * 2 + (rand() - 0.5) * 0.12,
    radius: 2.85 + rand() * 1.25,
    height: 0.28 + rand() * 0.95,
    y: (rand() - 0.5) * 3.4,
    phase: rand() * Math.PI * 2,
    col: i % 4 === 0 ? new THREE.Color('#00D4FF') : i % 3 === 0 ? new THREE.Color('#F5F7FA') : new THREE.Color('#7C5CFC'),
  }))
  barSeeds.forEach((b, i) => bars.setColorAt(i, b.col))
  root.add(bars)

  // Network nodes and graph edges
  const netGroup = new THREE.Group()
  root.add(netGroup)
  const NET = 34
  const netPts: THREE.Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < NET; i++) {
    const y = 1 - (i / (NET - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    netPts.push(new THREE.Vector3(Math.cos(theta) * r * 2.65, y * 2.65, Math.sin(theta) * r * 2.65))
  }
  const edgePositions: number[] = []
  for (let i = 0; i < NET; i++) {
    for (let j = i + 1; j < NET; j++) {
      if (netPts[i].distanceTo(netPts[j]) < 1.45) {
        edgePositions.push(netPts[i].x, netPts[i].y, netPts[i].z, netPts[j].x, netPts[j].y, netPts[j].z)
      }
    }
  }
  const edgeGeo = new THREE.BufferGeometry()
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3))
  const netLines = new THREE.LineSegments(
    edgeGeo,
    new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.22, depthWrite: false }),
  )
  netGroup.add(netLines)

  const nodeGeo = new THREE.OctahedronGeometry(0.055, 0)
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0x8ef0ff })
  const netNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, NET)
  netPts.forEach((p, i) => {
    dummyPos.position.set(p.x, p.y, p.z)
    dummyPos.updateMatrix()
    netNodes.setMatrixAt(i, dummyPos.matrix)
  })
  netGroup.add(netNodes)
  netGroup.position.copy(sphereCenter.position)

  // Floating holographic badges
  const badges = [
    makeBadgeSprite('Py', '#00D4FF', 'PYTHON'),
    makeBadgeSprite('∑', '#A58DFF', 'STATS'),
    makeBadgeSprite('{ }', '#00D4FF', 'CODE'),
    makeBadgeSprite('ƒ(x)', '#A58DFF', 'MODEL'),
    makeBadgeSprite('SQL', '#00D4FF', 'QUERY'),
    makeBadgeSprite('λ', '#A58DFF', 'ML'),
  ]
  badges.forEach((b) => root.add(b))

  return {
    root,
    floatGroup,
    sphereCenter,
    geoWire,
    innerCore,
    orbitGroup,
    laptop,
    bars,
    barSeeds,
    netGroup,
    netLines,
    satellites,
    badges,
  }
}

const dummyPos = new THREE.Object3D()

function manualModeInitialTime() {
  const tParam = new URLSearchParams(window.location.search).get('t')
  const parsed = tParam !== null ? Number(tParam) : NaN
  return tParam !== null && Number.isFinite(parsed) ? parsed : 0
}

function buildProjectsLab() {
  const root = new THREE.Group()
  const inner = new THREE.Group()
  root.add(inner)

  const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.5, 3.5, 3.5))
  const frame = new THREE.LineSegments(frameGeo, new THREE.LineBasicMaterial({ color: 0x7c5cfc, transparent: true, opacity: 0.36, depthWrite: false }))
  inner.add(frame)

  const positions: THREE.Vector3[] = []
  const rand = mulberry32(9021)
  for (let x = -2; x <= 1; x++) {
    for (let y = -2; y <= 1; y++) {
      for (let z = -2; z <= 1; z++) {
        const dist = Math.hypot(x + 0.5, y + 0.5, z + 0.5)
        if (dist < 1.15 || (dist > 2.5 && rand() > 0.45)) continue
        positions.push(new THREE.Vector3(x * 0.56 + 0.28, y * 0.56 + 0.28, z * 0.56 + 0.28))
      }
    }
  }
  const cubeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.55, roughness: 0.25, emissive: 0x191038, emissiveIntensity: 0.45 })
  const cubes = new THREE.InstancedMesh(new RoundedBoxGeometry(0.43, 0.43, 0.43, 3, 0.07), cubeMat, positions.length)
  positions.forEach((p, i) => {
    dummyPos.position.copy(p)
    dummyPos.rotation.set(0, 0, 0)
    dummyPos.scale.setScalar(1)
    dummyPos.updateMatrix()
    cubes.setMatrixAt(i, dummyPos.matrix)
    cubes.setColorAt(i, i % 5 === 0 ? new THREE.Color('#00D4FF') : i % 3 === 0 ? new THREE.Color('#7C5CFC') : new THREE.Color('#27324B'))
  })
  inner.add(cubes)

  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.92, 0),
    new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x00a8cc, emissiveIntensity: 1.1, wireframe: true, transparent: true, opacity: 0.78 }),
  )
  inner.add(core)

  const ringA = makeCircleLine(2.65, 0x00d4ff, 0.34, 120, true)
  ringA.rotation.set(1.25, 0.4, 0)
  root.add(ringA)
  const ringB = makeCircleLine(3.05, 0x7c5cfc, 0.28, 120, false)
  ringB.rotation.set(-0.7, 0.8, 0.3)
  root.add(ringB)

  const b1 = makeBadgeSprite('</>', '#00D4FF')
  b1.position.set(-2.5, 1.65, 0.8)
  b1.scale.setScalar(0.86)
  root.add(b1)
  const b2 = makeBadgeSprite('01', '#A58DFF')
  b2.position.set(2.45, -1.45, 0.9)
  b2.scale.setScalar(0.78)
  root.add(b2)

  return { root, inner, cubes, core, ringA, ringB, b1, b2, count: positions.length }
}

function buildGoalsSculpture() {
  const root = new THREE.Group()
  const outer = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.09, 24, 120),
    new THREE.MeshStandardMaterial({ color: 0x7c5cfc, metalness: 0.75, roughness: 0.22, emissive: 0x2b197a, emissiveIntensity: 0.5 }),
  )
  outer.rotation.set(0.8, 0.4, 0.2)
  root.add(outer)
  const poly = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.88, 0),
    new THREE.MeshStandardMaterial({ color: 0x182238, metalness: 0.65, roughness: 0.24, flatShading: true, emissive: 0x0a2633, emissiveIntensity: 0.4 }),
  )
  root.add(poly)
  const polyWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.92, 0),
    new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.5, depthWrite: false }),
  )
  root.add(polyWire)
  const orbit = makeCircleLine(2.05, 0x00d4ff, 0.3, 120, true)
  orbit.rotation.set(1.1, -0.4, 0.4)
  root.add(orbit)
  const moons = new THREE.Group()
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.13, 0),
      new THREE.MeshStandardMaterial({ color: i % 2 ? 0x00d4ff : 0xa58dff, emissive: i % 2 ? 0x00d4ff : 0x7c5cfc, emissiveIntensity: 1 }),
    )
    const a = (i / 4) * Math.PI * 2
    m.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05, 0)
    moons.add(m)
  }
  moons.rotation.copy(orbit.rotation)
  root.add(moons)
  return { root, outer, poly, polyWire, orbit, moons }
}


interface RenderTask {
  step: (dt: number, now: number) => void
  visible: boolean
}

const tasks = new Set<RenderTask>()
const sharedPointer = { x: 0, y: 0, tx: 0, ty: 0 }
let schedulerRaf = 0
let schedulerLast = performance.now()
let schedulerCleanup: (() => void) | null = null

function startSharedScheduler() {
  if (schedulerRaf) return
  schedulerLast = performance.now()
  const onPointer = (e: PointerEvent) => {
    sharedPointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
    sharedPointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
  }
  window.addEventListener('pointermove', onPointer, { passive: true })
  schedulerCleanup = () => {
    window.removeEventListener('pointermove', onPointer)
    cancelAnimationFrame(schedulerRaf)
    schedulerRaf = 0
  }
  const loop = (now: number) => {
    schedulerRaf = requestAnimationFrame(loop)
    const dt = Math.min((now - schedulerLast) / 1000, 0.05)
    schedulerLast = now
    if (document.hidden || tasks.size === 0) return
    sharedPointer.x += (sharedPointer.tx - sharedPointer.x) * 0.05
    sharedPointer.y += (sharedPointer.ty - sharedPointer.y) * 0.05
    tasks.forEach((task) => {
      if (task.visible) task.step(dt, now)
    })
  }
  schedulerRaf = requestAnimationFrame(loop)
}

function stopSharedSchedulerIfIdle() {
  if (tasks.size === 0 && schedulerCleanup) {
    schedulerCleanup()
    schedulerCleanup = null
  }
}

declare global {
  interface Window {
    __SCENE_READY__?: boolean
    __seek?: (t: number) => void
    __SCENE_STATS__?: { drawCalls: number; triangles: number; canvases: number }
  }
}

const seekCallbacks = new Set<(t: number) => void>()

export default function SceneCanvas({ variant, heroMode = 'orbit', paused = false, onReady }: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const modeRef = useRef(heroMode)
  const pausedRef = useRef(paused)
  const dirtyRef = useRef(true)
  const onReadyRef = useRef(onReady)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    modeRef.current = heroMode
    dirtyRef.current = true
  }, [heroMode])

  useEffect(() => {
    pausedRef.current = paused
    dirtyRef.current = true
  }, [paused])

  useEffect(() => {
    onReadyRef.current = onReady
  }, [onReady])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const canvas = document.createElement('canvas')
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    container.appendChild(canvas)

    const context = (canvas.getContext('webgl2', { antialias: true, alpha: true }) ||
      canvas.getContext('webgl', { antialias: true, alpha: true })) as WebGLRenderingContext | null
    if (!context) {
      setFailed(true)
      canvas.remove()
      if (variant === 'hero') {
        window.__SCENE_READY__ = true
        document.documentElement.dataset.sceneReady = 'true'
        document.documentElement.dataset.sceneWebgl = 'false'
      }
      return
    }

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setFailed(true)
      canvas.remove()
      return
    }

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = reducedQuery.matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.setClearColor(0x080b12, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envRT = pmrem.fromScene(roomEnv, 0.04)
    scene.environment = envRT.texture
    scene.environmentIntensity = 0.8

    const hemi = new THREE.HemisphereLight(0x9cb5ff, 0x0c1020, 1.5)
    scene.add(hemi)
    const key = new THREE.DirectionalLight(0xffffff, 3.0)
    key.position.set(5, 7, 9)
    scene.add(key)
    const violetLight = new THREE.PointLight(0x7c5cfc, 32, 22, 2)
    violetLight.position.set(-4, 2.5, 5)
    scene.add(violetLight)
    const cyanLight = new THREE.PointLight(0x00d4ff, 26, 22, 2)
    cyanLight.position.set(5, -2.5, 4)
    scene.add(cyanLight)

    const naturalSizes: Record<SceneVariant, number> = { hero: 8.4, projects: 6.4, goals: 4.4 }
    const fills: Record<SceneVariant, number> = { hero: 0.94, projects: 1.02, goals: 1.08 }
    let camZ = 14

    const resize = () => {
      const w = Math.max(container.clientWidth, 1)
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      const tanH = tanV * camera.aspect
      camZ = (naturalSizes[variant] / fills[variant]) / (2 * Math.min(tanH, tanV))
      camera.position.set(0, 0, camZ)
      camera.lookAt(0, 0, 0)
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
      dirtyRef.current = true
    }
    resize()

    const assetReady = true
    const localClockRef = { current: manualModeInitialTime() }
    let updateFrame: (t: number, snap: boolean, mx: number, my: number) => void

    if (variant === 'hero') {
      const hero = buildHeroScene()
      scene.add(hero.root)
      const fresnelMesh = hero.sphereCenter.children[0] as THREE.Mesh
      const fresnelMat = fresnelMesh.material as THREE.ShaderMaterial
      const modeWeights = { orbit: 1, network: 0, signal: 0 }
      const barTarget = new THREE.Vector3()

      updateFrame = (t, snap, mx, my) => {
        const phase = (t / DURATION) * Math.PI * 2
        const mode = modeRef.current
        const speed = snap || reducedMotion ? 1 : 0.07
        modeWeights.orbit += ((mode === 'orbit' ? 1 : 0) - modeWeights.orbit) * speed
        modeWeights.network += ((mode === 'network' ? 1 : 0) - modeWeights.network) * speed
        modeWeights.signal += ((mode === 'signal' ? 1 : 0) - modeWeights.signal) * speed

        hero.floatGroup.position.y = Math.sin(phase * 2) * 0.1
        hero.floatGroup.rotation.y = Math.sin(phase) * 0.05
        hero.laptop.rotation.y = 0.32 + mx * 0.22 + Math.sin(phase * 2) * 0.08 + modeWeights.network * 0.35
        hero.laptop.rotation.x = 0.12 - my * 0.12 + Math.cos(phase * 2) * 0.03
        hero.laptop.position.y = -0.62 + Math.sin(phase * 2) * 0.12
        hero.sphereCenter.rotation.y = phase
        hero.sphereCenter.rotation.x = 0.2 + my * 0.12
        hero.geoWire.rotation.z = phase
        hero.innerCore.rotation.set(phase * 2, phase * 3, 0)
        hero.orbitGroup.rotation.z = phase
        hero.orbitGroup.rotation.y = phase * 2

        hero.satellites.forEach((s) => {
          const a = s.offset + phase * s.speed * (s.radius > 3.6 ? 2 : 1)
          s.mesh.position.set(Math.cos(a) * s.radius, Math.sin(a) * s.radius, 0)
          s.mesh.rotation.set(phase * 4, phase * 3, 0)
        })

        for (let i = 0; i < hero.barSeeds.length; i++) {
          const b = hero.barSeeds[i]
          const a = b.angle + phase
          const ox = Math.cos(a) * b.radius + 0.55
          const oz = Math.sin(a) * b.radius * 0.72
          const oy = b.y * 0.55 - 0.2
          const nx = Math.cos(b.angle * 3 + phase) * (2.3 + (i % 3) * 0.35) + 0.4
          const ny = ((i / hero.barSeeds.length) - 0.5) * 4.6
          const nz = Math.sin(b.angle * 3 + phase) * (2.3 + (i % 3) * 0.35)
          const sx = ((i / (hero.barSeeds.length - 1)) - 0.5) * 6.6
          const sy = -1.5 + Math.sin(i * 0.55 + phase * 3) * 0.25
          const sz = -1.4 + Math.cos(i * 0.3) * 0.3

          barTarget.set(
            ox * modeWeights.orbit + nx * modeWeights.network + sx * modeWeights.signal,
            oy * modeWeights.orbit + ny * modeWeights.network + sy * modeWeights.signal,
            oz * modeWeights.orbit + nz * modeWeights.network + sz * modeWeights.signal,
          )
          dummyPos.position.copy(barTarget)
          dummyPos.rotation.set(0, -a, 0)
          const h = b.height * (0.85 + 0.25 * Math.sin(b.phase + phase * 3)) * (0.55 + modeWeights.signal * 0.85)
          dummyPos.scale.set(1, Math.max(0.12, h), 1)
          dummyPos.updateMatrix()
          hero.bars.setMatrixAt(i, dummyPos.matrix)
        }
        hero.bars.instanceMatrix.needsUpdate = true
        hero.netGroup.rotation.y = -phase * 2
        hero.netGroup.rotation.z = phase
        hero.netGroup.scale.setScalar(0.96 + modeWeights.network * 0.18)

        hero.badges.forEach((badge, i) => {
          const a = (i / hero.badges.length) * Math.PI * 2 + phase
          badge.position.set(Math.cos(a) * 3.7 + 0.45, Math.sin(a) * 2.45 + 0.12, 1.6)
          const s = 0.72 + Math.sin(phase * 2 + i) * 0.035
          badge.scale.set(s, s, 1)
        })
        fresnelMat.uniforms.uOpacity.value = 0.34
      }
    } else if (variant === 'projects') {
      const projects = buildProjectsLab()
      scene.add(projects.root)
      updateFrame = (t, _snap, mx, my) => {
        const phase = (t / DURATION) * Math.PI * 2
        projects.inner.rotation.set(0.35 + Math.sin(phase * 2) * 0.14 + my * 0.12, phase * 2 + mx * 0.25, 0.12)
        projects.core.rotation.set(phase * 3, phase * 2, phase * 4)
        projects.ringA.rotation.z = phase * 2
        projects.ringB.rotation.z = -phase * 2
        projects.b1.position.y = 1.65 + Math.sin(phase * 3) * 0.16
        projects.b2.position.y = -1.45 + Math.cos(phase * 3) * 0.16
      }
    } else {
      const goals = buildGoalsSculpture()
      scene.add(goals.root)
      updateFrame = (t, _snap, mx, my) => {
        const phase = (t / DURATION) * Math.PI * 2
        goals.root.rotation.y = mx * 0.2
        goals.root.rotation.x = my * 0.2
        goals.outer.rotation.set(0.8 + Math.sin(phase * 2) * 0.2, 0.4 + phase, 0.2)
        goals.poly.rotation.set(phase * 2, phase * 3, 0)
        goals.polyWire.rotation.copy(goals.poly.rotation)
        goals.moons.rotation.z = -phase * 2
      }
    }

    const tParam = new URLSearchParams(window.location.search).get('t')
    const parsedT = tParam !== null ? Number(tParam) : NaN
    const manualMode = tParam !== null && Number.isFinite(parsedT)
    let localClock = manualMode ? parsedT : 0
    localClockRef.current = localClock
    let manualTime: number | null = manualMode ? parsedT : null
    let firstFrame = true

    const draw = (t: number, snap: boolean) => {
      const mx = reducedMotion || snap ? 0 : sharedPointer.x
      const my = reducedMotion || snap ? 0 : sharedPointer.y
      updateFrame(t, snap, mx, my)
      renderer.render(scene, camera)
      if (firstFrame && assetReady) {
        firstFrame = false
        onReadyRef.current?.()
        if (variant === 'hero') {
          window.__SCENE_READY__ = true
          document.documentElement.dataset.sceneReady = 'true'
          document.documentElement.dataset.sceneWebgl = 'true'
        }
      }
      window.__SCENE_STATS__ = {
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        canvases: document.querySelectorAll('canvas').length,
      }
    }

    const task: RenderTask = {
      visible: false,
      step: (dt) => {
        if (manualTime !== null) return
        if (reducedMotion || pausedRef.current) {
          if (dirtyRef.current) {
            draw(localClock, true)
            dirtyRef.current = false
          }
          return
        }
        localClock = (localClock + dt) % DURATION
        localClockRef.current = localClock
        draw(localClock, false)
        dirtyRef.current = false
      },
    }

    tasks.add(task)
    startSharedScheduler()

    const seekFn = (t: number) => {
      manualTime = t
      localClock = t
      localClockRef.current = t
      draw(t, true)
      dirtyRef.current = false
    }
    seekCallbacks.add(seekFn)
    if (seekCallbacks.size === 1 || manualMode) {
      window.__seek = (t: number) => {
        seekCallbacks.forEach((fn) => fn(t))
      }
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        task.visible = entry.isIntersecting
        if (entry.isIntersecting) {
          dirtyRef.current = true
          draw(localClock, true)
        }
      })
    }, { threshold: 0.01, rootMargin: '80px' })
    io.observe(container)
    draw(localClock, true)

    const ro = new ResizeObserver(() => resize())
    ro.observe(container)

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches
      dirtyRef.current = true
    }
    reducedQuery.addEventListener('change', onMotionChange)

    return () => {
      tasks.delete(task)
      seekCallbacks.delete(seekFn)
      stopSharedSchedulerIfIdle()
      io.disconnect()
      ro.disconnect()
      reducedQuery.removeEventListener('change', onMotionChange)
      if (seekCallbacks.size === 0) {
        delete window.__seek
        delete window.__SCENE_READY__
        delete document.documentElement.dataset.sceneReady
        delete document.documentElement.dataset.sceneWebgl
      }
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((m) => {
            const material = m as THREE.MeshStandardMaterial
            if (material.map) material.map.dispose()
            material.dispose()
          })
        }
      })
      envRT.dispose()
      roomEnv.dispose()
      pmrem.dispose()
      renderer.dispose()
      canvas.remove()
    }
  }, [variant])

  return (
    <div
      ref={containerRef}
      data-scene-failed={failed ? 'true' : 'false'}
      className="absolute inset-0 overflow-hidden"
    />
  )
}
