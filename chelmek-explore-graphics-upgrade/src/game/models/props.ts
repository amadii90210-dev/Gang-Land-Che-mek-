import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { WORLD_MODELS_MANIFEST, ModelManifestItem } from './manifest';

export class WorldModelsManager {
  private scene: THREE.Scene;
  private loadedGroups: Map<string, THREE.Group> = new Map();
  private loadedGeometries: Map<string, THREE.BufferGeometry[]> = new Map();
  private loadedMaterials: Map<string, THREE.Material[]> = new Map();
  private instances: THREE.Object3D[] = [];
  private colliders: { x: number; z: number; r: number }[] = [];
  private gltfLoader: GLTFLoader;
  private isReady = false;

  constructor(scene: THREE.Scene, renderer?: THREE.WebGLRenderer) {
    this.scene = scene;
    this.gltfLoader = new GLTFLoader();

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(`${import.meta.env.BASE_URL}draco/`);
    this.gltfLoader.setDRACOLoader(dracoLoader);
    this.gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    if (renderer) {
      const ktx2Loader = new KTX2Loader();
      ktx2Loader.setTranscoderPath(`${import.meta.env.BASE_URL}basis/`);
      ktx2Loader.detectSupport(renderer);
      this.gltfLoader.setKTX2Loader(ktx2Loader);
    }
  }

  public async loadAll(
    prepareDeferredObj?: (obj: THREE.Object3D) => void,
    onBuildingReplaced?: (index: number) => void
  ): Promise<void> {
    const uniqueFiles = Array.from(new Set(WORLD_MODELS_MANIFEST.map(item => item.file)));

    for (const file of uniqueFiles) {
      const url = `${import.meta.env.BASE_URL}models/${file}`;
      try {
        const gltf = await new Promise<any>((resolve, reject) => {
          this.gltfLoader.load(url, resolve, undefined, reject);
        });

        const root: THREE.Group = gltf.scene;
        // Normalize materials and shadows
        root.traverse((child: any) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            if (child.material) {
              if (Array.isArray(child.material)) {
                child.material = child.material.map(m => {
                  const std = new THREE.MeshStandardMaterial({
                    color: m.color || new THREE.Color(0xffffff),
                    roughness: m.roughness ?? 0.5,
                    metalness: m.metalness ?? 0.1,
                    map: m.map || null,
                  });
                  return std;
                });
              } else {
                const m = child.material;
                child.material = new THREE.MeshStandardMaterial({
                  color: m.color || new THREE.Color(0xffffff),
                  roughness: m.roughness ?? 0.5,
                  metalness: m.metalness ?? 0.1,
                  map: m.map || null,
                });
              }
            }
          }
        });

        if (prepareDeferredObj) {
          prepareDeferredObj(root);
        }

        this.loadedGroups.set(file, root);
      } catch (err) {
        console.warn(`[WorldModelsManager] Failed to load model ${file}:`, err);
      }
    }

    // Instantiate items from manifest
    for (const item of WORLD_MODELS_MANIFEST) {
      const template = this.loadedGroups.get(item.file);
      if (!template) continue;

      const clone = template.clone(true);
      clone.position.set(item.pos[0], item.pos[1], item.pos[2]);
      clone.rotation.y = item.rotY;

      const s = item.scale;
      if (Array.isArray(s)) {
        clone.scale.set(s[0], s[1], s[2]);
      } else {
        clone.scale.set(s, s, s);
      }

      this.scene.add(clone);
      this.instances.push(clone);

      this.colliders.push({
        x: item.pos[0],
        z: item.pos[2],
        r: item.collideRadius,
      });

      if (item.replaceBuildingIndex !== undefined && onBuildingReplaced) {
        onBuildingReplaced(item.replaceBuildingIndex);
      }
    }

    this.isReady = true;
    console.log(`[WorldModelsManager] Successfully mounted ${this.instances.length} world models.`);
  }

  public isBlocked(x: number, z: number, playerRadius = 1.0): boolean {
    for (const c of this.colliders) {
      const dx = c.x - x;
      const dz = c.z - z;
      const distSq = dx * dx + dz * dz;
      const minDist = c.r + playerRadius;
      if (distSq < minDist * minDist) {
        return true;
      }
    }
    return false;
  }

  public update(playerX: number, playerZ: number): void {
    if (!this.isReady) return;
    // LOD and distance culling for instances
    for (let i = 0; i < this.instances.length; i++) {
      const inst = this.instances[i];
      const manifestItem = WORLD_MODELS_MANIFEST[i];
      if (!manifestItem) continue;

      const dx = inst.position.x - playerX;
      const dz = inst.position.z - playerZ;
      const distSq = dx * dx + dz * dz;
      const lodSq = manifestItem.lodDistance * manifestItem.lodDistance;

      inst.visible = distSq < lodSq * 2.5;
    }
  }

  public getStats() {
    return {
      loadedModels: this.loadedGroups.size,
      activeInstances: this.instances.length,
      collidersCount: this.colliders.length,
    };
  }

  public dispose(): void {
    for (const inst of this.instances) {
      this.scene.remove(inst);
    }
    this.instances = [];
    this.colliders = [];
    this.loadedGroups.clear();
  }
}
