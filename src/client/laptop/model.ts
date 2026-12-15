import {
  ACESFilmicToneMapping,
  Color,
  CylinderGeometry,
  Fog,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  SpotLight,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from 'three'
import type { Group, Material, Texture } from 'three'
import { studioLight } from './geometry.ts'
import { buildLaptop } from './parts.ts'

export const STAGE_ASPECT = 4 / 3
export const BASE_YAW = 0.25
const BG = '#0a0d14'

export interface LaptopScene {
  item: Group
  setScreen(texture: Texture): void
  setSize(width: number, height: number, pixelRatio: number): void
  render(): void
  dispose(): void
}

function stage(scene: Scene): void {
  const platter = new Mesh(
    new CylinderGeometry(1.04, 1.04, 0.05, 96),
    new MeshStandardMaterial({ color: '#2b2e35', roughness: 0.92, envMapIntensity: 0.3 }),
  )
  platter.position.y = 0.875
  platter.receiveShadow = true
  const key = new SpotLight('#fff4e8', 160, 0, 0.45, 0.85, 2)
  key.position.set(-3.2, 4.6, 2.2)
  key.target.position.set(0, 1.1, 0)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.bias = -0.0004
  scene.add(platter, key, key.target, new HemisphereLight('#9fb4d9', BG, 0.25))
}

export function createLaptopScene(canvas: HTMLCanvasElement): LaptopScene {
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  const scene = new Scene()
  scene.background = new Color(BG)
  scene.fog = new Fog(BG, 5, 11)
  scene.environment = studioLight(renderer)
  const camera = new PerspectiveCamera(24, STAGE_ASPECT, 0.1, 40)
  camera.position.set(-0.9, 1.6, 3.9)
  camera.lookAt(0, 1.36, 0)
  stage(scene)
  const { item, screen } = buildLaptop()
  item.position.y = 0.9
  item.rotation.y = BASE_YAW
  scene.add(item)
  return {
    item,
    setScreen(texture) {
      screen.material.map = texture
      screen.material.needsUpdate = true
    },
    setSize(width, height, pixelRatio) {
      renderer.setPixelRatio(pixelRatio)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    },
    render() {
      renderer.render(scene, camera)
    },
    dispose() {
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return
        object.geometry.dispose()
        for (const material of [object.material].flat() as Material[]) material.dispose()
      })
      scene.environment?.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}

export async function loadScreenTexture(url: string): Promise<Texture> {
  const texture = await new TextureLoader().loadAsync(url)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
