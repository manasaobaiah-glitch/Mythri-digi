import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { ServiceVisual } from '../types/services'

function material(color: string, metalness = 0, roughness = 0.45) {
  return new THREE.MeshPhysicalMaterial({ color, metalness, roughness, clearcoat: 0.24 })
}

function box(width: number, height: number, depth: number, radius: number, finish: THREE.Material) {
  return new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, 3, radius), finish)
}

function printedSurface(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void, curl = 0) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = Math.round(1024 * height / width)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas 2D is unavailable')
  draw(context)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const geometry = new THREE.PlaneGeometry(width, height, curl ? 18 : 1, 1)
  if (curl) {
    const positions = geometry.getAttribute('position')
    for (let index = 0; index < positions.count; index++) {
      positions.setZ(index, curl * (positions.getX(index) / (width / 2)) ** 2)
    }
    geometry.computeVertexNormals()
  }
  return new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.85, transparent: true, side: THREE.DoubleSide }),
  )
}

function makeCard() {
  const group = new THREE.Group()
  group.add(box(3.65, 2.3, 0.08, 0.035, material('#9caec9', 0.88, 0.23)))
  const face = box(3.58, 2.23, 0.07, 0.034, material('#243651', 0.76, 0.28))
  face.position.z = 0.025
  group.add(face)

  const chip = box(0.62, 0.46, 0.027, 0.013, material('#c8a66a', 0.75, 0.34))
  chip.position.set(-1.04, 0.14, 0.067)
  group.add(chip)
  const etch = printedSurface(0.59, 0.43, (ctx) => {
    ctx.strokeStyle = '#3d2d20'
    ctx.lineWidth = 13
    for (const row of [245, 500]) {
      ctx.beginPath()
      ctx.moveTo(40, row)
      ctx.lineTo(984, row)
      ctx.stroke()
    }
    for (const column of [330, 690]) {
      ctx.beginPath()
      ctx.moveTo(column, 35)
      ctx.lineTo(column, 705)
      ctx.stroke()
    }
  })
  etch.position.copy(chip.position)
  etch.position.z += 0.015
  group.add(etch)

  const wordmark = printedSurface(3.3, 0.5, (ctx) => {
    ctx.fillStyle = '#ecf3ff'
    ctx.font = '600 61px system-ui'
    ctx.fillText('MYTHRI DIGITECH', 42, 79)
  })
  wordmark.position.set(0, 0.68, 0.062)
  group.add(wordmark)
  return group
}

function makeNote(tint: string, ink: string) {
  return printedSurface(2.75, 1.26, (ctx) => {
    ctx.fillStyle = tint
    ctx.fillRect(0, 0, 1024, 470)
    ctx.strokeStyle = ink
    ctx.lineWidth = 4
    ctx.strokeRect(22, 22, 980, 426)
    ctx.lineWidth = 1
    for (let line = 0; line < 36; line++) {
      ctx.beginPath()
      for (let x = 32; x <= 992; x += 5) {
        const y = 38 + line * 11 + Math.sin(x / 35 + line * 0.19) * 14
        if (x === 32) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    ctx.fillStyle = tint
    ctx.fillRect(94, 126, 836, 205)
    ctx.fillStyle = ink
    ctx.font = 'bold 100px Georgia'
    ctx.fillText('₹', 128, 263)
    ctx.font = 'bold 53px Georgia'
    ctx.fillText('SPECIMEN', 301, 218)
    ctx.font = '26px system-ui'
    ctx.fillText('MONEY TRANSFER', 304, 268)
  }, 0.18)
}

function makeTransfers() {
  const group = new THREE.Group()
  const notes = [
    makeNote('#afc5b4', '#325346'),
    makeNote('#d7c4a7', '#694b35'),
    makeNote('#a8b9d2', '#334961'),
  ]
  notes.forEach((note, index) => {
    note.position.set((index - 1) * 0.59, (index - 1) * 0.49, index * 0.26)
    note.rotation.set(-0.18, (index - 1) * 0.14, (index - 1) * 0.22)
    group.add(note)
  })
  return group
}

function makeTerminal() {
  const group = new THREE.Group()
  group.add(box(1.75, 2.9, 0.45, 0.2, material('#3b444b', 0.62, 0.4)))
  const bezel = box(1.64, 2.78, 0.32, 0.15, material('#1b2229', 0.16, 0.48))
  bezel.position.z = 0.15
  group.add(bezel)
  const screen = box(1.29, 0.85, 0.08, 0.035, material('#1b4352', 0.35, 0.16))
  screen.position.set(0, 0.62, 0.32)
  group.add(screen)
  const screenText = printedSurface(1.17, 0.68, (ctx) => {
    ctx.fillStyle = '#defff1'
    ctx.textAlign = 'center'
    ctx.font = '600 96px system-ui'
    ctx.fillText('PAYMENT', 512, 225)
    ctx.font = '55px system-ui'
    ctx.fillText('Ready', 512, 365)
  })
  screenText.position.set(0, 0.62, 0.363)
  group.add(screenText)

  const buttonFinishes = ['#343d46', '#8c393b', '#8a722f', '#3b7359'].map((color) => material(color))
  for (let index = 0; index < 12; index++) {
    const row = Math.floor(index / 3)
    const column = index % 3
    const key = box(0.32, 0.19, 0.09, 0.04, buttonFinishes[row === 3 ? column + 1 : 0])
    key.position.set((column - 1) * 0.43, -0.06 - row * 0.28, 0.33)
    group.add(key)
  }

  const slot = box(1.13, 0.07, 0.025, 0.01, material('#080a0c'))
  slot.position.set(0, -1.24, 0.316)
  group.add(slot)
  return group
}

export function createServiceModels(): Record<ServiceVisual, THREE.Group> {
  return { card: makeCard(), currency: makeTransfers(), terminal: makeTerminal() }
}
