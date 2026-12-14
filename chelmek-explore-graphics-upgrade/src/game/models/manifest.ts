export interface ModelManifestItem {
  id: string;
  file: string;
  pos: [number, number, number];
  rotY: number;
  scale: number | [number, number, number];
  collideRadius: number;
  lodDistance: number;
  instanced?: boolean;
  replaceBuildingIndex?: number;
}

export const WORLD_MODELS_MANIFEST: ModelManifestItem[] = [
  // Boats on lakes
  {
    id: 'boat-lake-16',
    file: 'bow-rider-power-boat.glb',
    pos: [261.5, -0.26, 392.4],
    rotY: 0.0,
    scale: 1.0,
    collideRadius: 3.5,
    lodDistance: 120,
    instanced: true,
  },
  {
    id: 'boat-lake-5',
    file: 'bow-rider-power-boat.glb',
    pos: [64.4, -0.26, -378.3],
    rotY: 1.57,
    scale: 1.0,
    collideRadius: 3.5,
    lodDistance: 120,
    instanced: true,
  },
  {
    id: 'boat-lake-gruszka',
    file: 'bow-rider-power-boat.glb',
    pos: [-38.5, -0.26, 849.8],
    rotY: 0.78,
    scale: 1.0,
    collideRadius: 3.5,
    lodDistance: 120,
    instanced: true,
  },
  {
    id: 'boat-lake-6',
    file: 'bow-rider-power-boat.glb',
    pos: [-166.7, -0.26, -1001.1],
    rotY: 3.14,
    scale: 1.0,
    collideRadius: 3.5,
    lodDistance: 120,
    instanced: true,
  },
  {
    id: 'boat-przemsza',
    file: 'hacker-craft-runabout.glb',
    pos: [-1479.4, -0.25, -63.8],
    rotY: -0.234,
    scale: 1.2,
    collideRadius: 4.0,
    lodDistance: 140,
  },
  {
    id: 'yacht-stawy-south',
    file: 'pleasure-yacht.glb',
    pos: [-342.5, -0.28, -1065.4],
    rotY: 0.45,
    scale: 2.2,
    collideRadius: 5.0,
    lodDistance: 150,
  },
  // Residential replacements
  {
    id: 'house-b1147',
    file: 'burundi-duplex-house.glb',
    pos: [-451.18, 0, 362.34],
    rotY: 0.0,
    scale: 1.0,
    collideRadius: 6.0,
    lodDistance: 120,
    replaceBuildingIndex: 1147,
  },
  {
    id: 'house-b2154',
    file: 'burundi-duplex-house.glb',
    pos: [491.35, 0, 493.78],
    rotY: 1.57,
    scale: 1.0,
    collideRadius: 6.0,
    lodDistance: 120,
    replaceBuildingIndex: 2154,
  },
  {
    id: 'house-b2338',
    file: 'burundi-duplex-house.glb',
    pos: [1531.89, 0, -199.15],
    rotY: 3.14,
    scale: 1.0,
    collideRadius: 6.0,
    lodDistance: 120,
    replaceBuildingIndex: 2338,
  },
];

export const UNPLACED_MODELS = [
  'free-ocean-wave-animation.glb',
  'zolfaqar-speedboat.glb',
  'hong-kong-building.glb',
  'low-poly-city.glb',
];
