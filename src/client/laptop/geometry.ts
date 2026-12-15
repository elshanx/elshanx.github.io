import { Color, DoubleSide, ExtrudeGeometry, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene, Shape } from 'three'
import type { Texture, WebGLRenderer } from 'three'

export function slab(width: number, height: number, depth: number, radius: number): ExtrudeGeometry {
  const [x, y] = [width / 2, height / 2]
  const shape = new Shape()
  shape.moveTo(-x + radius, -y)
  shape.lineTo(x - radius, -y)
  shape.quadraticCurveTo(x, -y, x, -y + radius)
  shape.lineTo(x, y - radius)
  shape.quadraticCurveTo(x, y, x - radius, y)
  shape.lineTo(-x + radius, y)
  shape.quadraticCurveTo(-x, y, -x, y - radius)
  shape.lineTo(-x, -y + radius)
  shape.quadraticCurveTo(-x, -y, -x + radius, -y)
  const bevel = Math.min(0.006, depth / 3)
  const geometry = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 8,
  })
  geometry.translate(0, 0, -depth / 2)
  return geometry
}

export function studioLight(renderer: WebGLRenderer): Texture {
  const room = new Scene()
  room.background = new Color('#05070b')
  const panel = (color: string, size: [number, number], position: [number, number, number], rotation: [number, number, number]): void => {
    const mesh = new Mesh(new PlaneGeometry(...size), new MeshBasicMaterial({ color, side: DoubleSide }))
    mesh.position.set(...position)
    mesh.rotation.set(...rotation)
    room.add(mesh)
  }
  panel('#ffffff', [3, 2.4], [-4, 2, 1], [0, Math.PI / 2, 0])
  panel('#34405a', [4, 2], [4, 1, 0], [0, -Math.PI / 2, 0])
  panel('#1c2230', [6, 4], [0, 4, 0], [Math.PI / 2, 0, 0])
  const generator = new PMREMGenerator(renderer)
  const texture = generator.fromScene(room, 0.04).texture
  generator.dispose()
  return texture
}
