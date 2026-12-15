import { CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry } from 'three'
import type { Material } from 'three'
import { slab } from './geometry.ts'

export interface Laptop {
  item: Group
  screen: Mesh<PlaneGeometry, MeshBasicMaterial>
}

const COLUMNS = 14
const ROWS = 6
const KEY = { width: 0.078, depth: 0.06, pitchX: 0.0905, pitchZ: 0.0705 }
const SPACE = { from: 4, to: 9 }
const DECK_Y = 0.0475

function flat(mesh: Mesh, x: number, y: number, z: number): Mesh {
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set(x, y, z)
  return mesh
}

function keyboard(material: Material): Group {
  const left = -((COLUMNS - 1) * KEY.pitchX) / 2
  const front = -0.39 + KEY.depth / 2 + 0.015
  const lift = DECK_Y + 0.004
  const cells: [number, number][] = []
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const inSpace = row === ROWS - 1 && column >= SPACE.from && column <= SPACE.to
      if (!inSpace) cells.push([left + column * KEY.pitchX, front + row * KEY.pitchZ])
    }
  }
  const keys = new InstancedMesh(slab(KEY.width, KEY.depth, 0.006, 0.008), material, cells.length)
  const matrix = new Matrix4()
  cells.forEach(([x, z], index) => keys.setMatrixAt(index, matrix.makeRotationX(-Math.PI / 2).setPosition(x, lift, z)))
  const spaceWidth = (SPACE.to - SPACE.from) * KEY.pitchX + KEY.width
  const spaceX = left + ((SPACE.from + SPACE.to) / 2) * KEY.pitchX
  const space = flat(new Mesh(slab(spaceWidth, KEY.depth, 0.006, 0.008), material), spaceX, lift, front + (ROWS - 1) * KEY.pitchZ)
  const group = new Group()
  group.add(keys, space)
  return group
}

export function buildLaptop(): Laptop {
  const aluminium = new MeshStandardMaterial({ color: '#c8ccd2', metalness: 0.9, roughness: 0.32 })
  const base = flat(new Mesh(slab(1.6, 1.08, 0.035, 0.07), aluminium), 0, 0.0235, 0)
  const well = flat(new Mesh(new PlaneGeometry(1.34, 0.46), new MeshStandardMaterial({ color: '#101216', roughness: 0.8 })), 0, DECK_Y, -0.17)
  const keys = keyboard(new MeshStandardMaterial({ color: '#1d2026', roughness: 0.55 }))
  const pad = new MeshStandardMaterial({ color: '#9da2aa', metalness: 0.6, roughness: 0.5 })
  const trackpad = flat(new Mesh(slab(0.52, 0.32, 0.002, 0.02), pad), 0, DECK_Y, 0.28)
  const hinge = new Mesh(new CylinderGeometry(0.02, 0.02, 1.3, 24), new MeshStandardMaterial({ color: '#2a2d33', metalness: 0.8, roughness: 0.4 }))
  hinge.rotation.z = Math.PI / 2
  hinge.position.set(0, 0.045, -0.53)
  const lid = new Group()
  lid.position.set(0, 0.047, -0.52)
  lid.rotation.x = -0.26
  const shell = new Mesh(slab(1.6, 1.04, 0.022, 0.07), aluminium)
  shell.position.y = 0.52
  const glass = new Mesh(new PlaneGeometry(1.55, 0.99), new MeshStandardMaterial({ color: '#050608', roughness: 0.15, metalness: 0.2 }))
  glass.position.set(0, 0.52, 0.0175)
  const screen = new Mesh(new PlaneGeometry(1.45, 0.906), new MeshBasicMaterial({ toneMapped: false }))
  screen.position.set(0, 0.54, 0.0185)
  const notch = new Mesh(slab(0.11, 0.016, 0.001, 0.007), new MeshBasicMaterial({ color: '#020304' }))
  notch.position.set(0, 1.004, 0.0186)
  lid.add(shell, glass, screen, notch)
  for (const mesh of [base, shell]) {
    mesh.castShadow = true
    mesh.receiveShadow = true
  }
  const item = new Group()
  item.add(base, well, keys, trackpad, hinge, lid)
  return { item, screen }
}
