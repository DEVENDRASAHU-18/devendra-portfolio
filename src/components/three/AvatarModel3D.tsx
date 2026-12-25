import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

interface AvatarModel3DProps {
  modelUrl: string
  posterUrl: string
  viewAngle: number
  onReady?: () => void
  className?: string
}

const PRESET_ANGLES = [0, -0.62, 0.62, Math.PI]
const TARGET_HEIGHT = 4.2
const FLOOR_Y = -2.05

function makeSoftDiscTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128)
    grad.addColorStop(0, 'rgba(0,0,0,0.85)')
    grad.addColorStop(0.5, 'rgba(0,0,0,0.45)')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 256, 256)
  }
  return new THREE.CanvasTexture(canvas)
}

export default function AvatarModel3D({ modelUrl, posterUrl, viewAngle, onReady, className = '' }: AvatarModel3DProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  const currentRot = useRef({ y: 0, x: 0 })
  const targetRot = useRef({ y: 0, x: 0 })
  const dragState = useRef({ active: false, lastX: 0, lastY: 0 })
  const onReadyRef = useRef(onReady)

  useEffect(() => {
    onReadyRef.current = onReady
  }, [onReady])

  useEffect(() => {
    const preset = PRESET_ANGLES[viewAngle % PRESET_ANGLES.length] ?? 0
    // Shortest angular path from current rotation
    const twoPi = Math.PI * 2
    const delta = ((preset - currentRot.current.y + Math.PI) % twoPi + twoPi) % twoPi - Math.PI
    targetRot.current.y = currentRot.current.y + delta
    targetRot.current.x = 0
  }, [viewAngle])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setFailed(true)
      return
    }

    let disposed = false
    let modelLoaded = false
    let notifiedReady = false
    let rafId = 0
    let visible = true

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.pointerEvents = 'none'
    host.appendChild(renderer.domElement)

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = reducedQuery.matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0, 0.05, 9.4)
    camera.lookAt(0, -0.05, 0)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envRT = pmrem.fromScene(roomEnv, 0.04)
    scene.environment = envRT.texture
    scene.environmentIntensity = 0.45

    scene.add(new THREE.HemisphereLight(0xd8e6ff, 0x1c1826, 1.05))
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85)
    keyLight.position.set(3.5, 7, 6)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.left = -2.8
    keyLight.shadow.camera.right = 2.8
    keyLight.shadow.camera.top = 3
    keyLight.shadow.camera.bottom = -3
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 20
    keyLight.shadow.bias = -0.0004
    keyLight.shadow.normalBias = 0.02
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xb9f0ff, 0.85)
    fillLight.position.set(-4.5, 1.5, 4)
    scene.add(fillLight)
    const rimLight = new THREE.PointLight(0x7c5cfc, 16, 18, 2)
    rimLight.position.set(-3.5, 2.5, -4)
    scene.add(rimLight)

    // Stage root (bobbing) + rotatable turntable
    const stage = new THREE.Group()
    scene.add(stage)
    const turntable = new THREE.Group()
    stage.add(turntable)

    // Pedestal stays level and grounds the body
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.28, 1.42, 0.14, 64),
      new THREE.MeshStandardMaterial({ color: 0x131b2c, metalness: 0.55, roughness: 0.36 }),
    )
    pedestal.position.y = FLOOR_Y - 0.07
    pedestal.receiveShadow = true
    stage.add(pedestal)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.28, 0.016, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0x00d4ff }),
    )
    ring.rotation.x = Math.PI / 2
    ring.position.y = FLOOR_Y + 0.002
    stage.add(ring)

    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(1.72, 1.745, 96),
      new THREE.MeshBasicMaterial({ color: 0x7c5cfc, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }),
    )
    outerRing.rotation.x = -Math.PI / 2
    outerRing.position.y = FLOOR_Y - 0.13
    stage.add(outerRing)

    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.75, 1.75),
      new THREE.MeshBasicMaterial({ map: makeSoftDiscTexture(), transparent: true, opacity: 0.75, depthWrite: false }),
    )
    contactShadow.rotation.x = -Math.PI / 2
    contactShadow.position.y = FLOOR_Y + 0.004
    stage.add(contactShadow)

    const resize = () => {
      const w = Math.max(host.clientWidth, 1)
      const h = Math.max(host.clientHeight, 1)
      const aspect = w / h
      camera.aspect = aspect
      const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      const tanH = tanV * aspect
      const dist = Math.max(2.62 / tanV, 1.55 / tanH)
      camera.position.set(0, 0.05, dist)
      camera.lookAt(0, -0.05, 0)
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting
      })
    }, { threshold: 0.01 })
    io.observe(host)

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches
    }
    reducedQuery.addEventListener('change', onMotionChange)

    const loader = new GLTFLoader()
    loader
      .loadAsync(modelUrl)
      .then((gltf) => {
        if (disposed) return
        // Rotate inner holder so the model's front (+X in source GLB) faces +Z toward camera
        const holder = new THREE.Group()
        holder.rotation.y = -Math.PI / 2
        holder.add(gltf.scene)

        gltf.scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh
          if (!mesh.isMesh) return
          mesh.castShadow = true
          mesh.receiveShadow = true
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((m) => {
            const std = m as THREE.MeshStandardMaterial
            if (std.isMeshStandardMaterial) {
              std.metalness = Math.min(std.metalness ?? 0, 0.05)
              std.roughness = Math.max(std.roughness ?? 0.7, 0.72)
              std.envMapIntensity = 0.45
            }
          })
        })

        // Normalize scale and center horizontally with feet resting on pedestal
        holder.updateMatrixWorld(true)
        const box = new THREE.Box3().setFromObject(holder)
        const size = new THREE.Vector3()
        box.getSize(size)
        const scale = TARGET_HEIGHT / (size.y || 1)
        holder.scale.setScalar(scale)
        holder.updateMatrixWorld(true)
        const scaledBox = new THREE.Box3().setFromObject(holder)
        const center = new THREE.Vector3()
        scaledBox.getCenter(center)
        gltf.scene.position.x -= center.x
        gltf.scene.position.z -= center.z
        gltf.scene.position.y += FLOOR_Y - scaledBox.min.y

        turntable.add(holder)
        modelLoaded = true
      })
      .catch(() => {
        if (!disposed) setFailed(true)
      })

    const start = performance.now()
    let lastTime = start
    const tick = () => {
      if (disposed) return
      rafId = window.requestAnimationFrame(tick)
      const now = performance.now()
      const dt = Math.min((now - lastTime) / 1000, 0.25)
      lastTime = now
      if (!visible) return

      const elapsed = (now - start) / 1000
      const dragging = dragState.current.active
      const rate = dragging ? 18 : 7.5
      const lerp = reducedMotion ? 1 : 1 - Math.exp(-dt * rate)
      currentRot.current.y += (targetRot.current.y - currentRot.current.y) * lerp
      currentRot.current.x += (targetRot.current.x - currentRot.current.x) * lerp

      const sway = reducedMotion || dragging ? 0 : Math.sin(elapsed * 0.85) * 0.045
      const bob = reducedMotion || dragging ? 0 : Math.sin(elapsed * 1.4) * 0.025
      turntable.rotation.y = currentRot.current.y + sway
      turntable.rotation.x = currentRot.current.x
      stage.position.y = bob
      outerRing.rotation.z = reducedMotion ? 0 : elapsed * 0.15

      renderer.render(scene, camera)
      if (modelLoaded && !notifiedReady) {
        notifiedReady = true
        setReady(true)
        onReadyRef.current?.()
      }
    }
    rafId = window.requestAnimationFrame(tick)

    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      reducedQuery.removeEventListener('change', onMotionChange)
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((m) => {
            const std = m as THREE.MeshStandardMaterial
            if (std.map) std.map.dispose()
            if (std.normalMap) std.normalMap.dispose()
            if (std.roughnessMap) std.roughnessMap.dispose()
            if (std.metalnessMap) std.metalnessMap.dispose()
            if (std.aoMap) std.aoMap.dispose()
            m.dispose()
          })
        }
      })
      envRT.dispose()
      roomEnv.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [modelUrl])

  return (
    <div className={`relative select-none ${className}`}>
      {/* Poster shown while GLB loads or if WebGL/model fails */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
      >
        <img
          src={posterUrl}
          alt="Devendra Sahu"
          className="h-[88%] w-auto max-w-[92%] object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.55)]"
        />
      </div>

      <div
        ref={hostRef}
        data-model-ready={ready ? 'true' : 'false'}
        role="img"
        aria-label="Interactive 3D full-body model of Devendra Sahu. Drag horizontally to rotate 360 degrees."
        className={`absolute inset-0 touch-pan-y ${ready ? 'cursor-grab active:cursor-grabbing' : ''}`}
        onPointerDown={(e) => {
          if (!ready) return
          dragState.current = { active: true, lastX: e.clientX, lastY: e.clientY }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!dragState.current.active) return
          const dx = e.clientX - dragState.current.lastX
          const dy = e.clientY - dragState.current.lastY
          dragState.current.lastX = e.clientX
          dragState.current.lastY = e.clientY
          targetRot.current.y += dx * 0.012
          targetRot.current.x = Math.max(-0.24, Math.min(0.24, targetRot.current.x + dy * 0.004))
        }}
        onPointerUp={(e) => {
          dragState.current.active = false
          if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
        }}
        onPointerCancel={() => {
          dragState.current.active = false
        }}
      />

      {!ready && !failed && (
        <div className="pointer-events-none absolute left-1/2 top-16 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-[#080B12]/80 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#00D4FF]">Loading 3D body…</span>
        </div>
      )}
      {failed && (
        <div className="pointer-events-none absolute left-1/2 top-16 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-[#080B12]/85 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono-tech text-[11px] text-[#A0AAB8]">Static preview mode</span>
        </div>
      )}
    </div>
  )
}
