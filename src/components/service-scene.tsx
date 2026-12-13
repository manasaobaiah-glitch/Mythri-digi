import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createServiceModels } from './service-models'
import type { ServiceVisual } from '../types/services'

interface ServiceSceneProps {
  visual: ServiceVisual
  reducedMotion: boolean
}

export default function ServiceScene({ visual, reducedMotion }: ServiceSceneProps) {
  const host = useRef<HTMLDivElement>(null)
  const selection = useRef({ visual, reducedMotion })
  const refresh = useRef<() => void>(() => {})

  useEffect(() => {
    selection.current = { visual, reducedMotion }
    refresh.current()
  }, [visual, reducedMotion])

  useEffect(() => {
    const container = host.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.24
    renderer.domElement.className = 'block h-full w-full'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-4, 4, 2, -2, 0.1, 40)
    camera.position.set(0, 0, 9)
    const environment = new RoomEnvironment()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const reflection = pmrem.fromScene(environment, 0.06)
    scene.environment = reflection.texture
    environment.dispose()
    pmrem.dispose()

    const key = new THREE.DirectionalLight('#fff3e7', 3.3)
    key.position.set(-3, 4, 5)
    const rim = new THREE.DirectionalLight('#7ba3f8', 2.7)
    rim.position.set(3, 1, -2)
    const fill = new THREE.DirectionalLight('#b2c5df', 1.2)
    fill.position.set(2, -2, 4)
    scene.add(key, rim, fill)

    const models = createServiceModels()
    const entries = Object.entries(models) as [ServiceVisual, THREE.Group][]
    scene.add(...Object.values(models))

    let onScreen = false
    let frame = 0
    let lastFrame = 0
    let elapsed = 0
    let lastVisual = selection.current.visual
    let switchedAt = -1

    function draw(time: number) {
      frame = 0
      const current = selection.current
      const delta = lastFrame ? Math.min((time - lastFrame) / 1000, 0.04) : 0
      lastFrame = time
      if (!current.reducedMotion) elapsed += delta
      if (lastVisual !== current.visual) {
        lastVisual = current.visual
        switchedAt = elapsed
      }
      const settle = current.reducedMotion ? 1 : Math.min(1, (elapsed - switchedAt) * 2.8)
      const eased = 1 - (1 - settle) ** 3
      for (const [name, model] of entries) {
        model.visible = name === current.visual
        if (!model.visible) continue

        model.rotation.set(
          -0.18 + Math.sin(elapsed * 0.88) * 0.13,
          Math.sin(elapsed * 0.72) * 0.52,
          (name === 'terminal' ? -0.28 : -0.13) + Math.sin(elapsed * 0.65) * 0.09,
        )
        model.position.y = Math.sin(elapsed * 1.12) * 0.11 - 0.2 + eased * 0.2
        model.scale.setScalar(0.84 + eased * 0.16)

        if (name === 'currency') {
          model.children.forEach((note, index) => {
            note.position.y = (index - 1) * 0.49 + Math.sin(elapsed * 1.45 + index) * 0.16
            note.rotation.y = (index - 1) * 0.14 + Math.sin(elapsed * 1.05 + index) * 0.26
          })
        }
      }
      renderer.render(scene, camera)
      if (onScreen && !current.reducedMotion) frame = requestAnimationFrame(draw)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function resize() {
      if (!container) return
      const { clientWidth: width, clientHeight: height } = container
      if (!width || !height) return

      const aspect = width / height
      // Keep a uniform camera scale and reserve room for the models' widest poses.
      const halfHeight = Math.max(1.72, 2.22 / aspect)
      camera.left = -halfHeight * aspect
      camera.right = halfHeight * aspect
      camera.top = halfHeight
      camera.bottom = -halfHeight
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      schedule()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      lastFrame = 0
      if (onScreen) schedule()
    })
    intersectionObserver.observe(container)
    refresh.current = schedule
    resize()

    return () => {
      refresh.current = () => {}
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return
        object.geometry.dispose()
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        for (const finish of materials) {
          if (finish instanceof THREE.MeshStandardMaterial) finish.map?.dispose()
          finish.dispose()
        }
      })
      reflection.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className="pointer-events-none absolute inset-x-0 top-[32%] bottom-[8%] w-full" aria-hidden="true" />
}
