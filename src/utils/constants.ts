import { WindmillConfig, TreeConfig, LightConfig, TimeOfDay, WindmillPartInfo } from '@/types';

export const WINDMILLS: WindmillConfig[] = [
  { position: [-15, 0, -10], scale: 1.2, rotation: 0.3 },
  { position: [8, 0, -15], scale: 1.0, rotation: -0.5 },
  { position: [20, 0, 5], scale: 0.9, rotation: 0.8 },
  { position: [-25, 0, 10], scale: 1.1, rotation: -0.2 },
  { position: [5, 0, 18], scale: 0.8, rotation: 1.2 },
  { position: [-10, 0, 25], scale: 1.3, rotation: -0.8 },
];

export const TREES: TreeConfig[] = [
  { position: [-30, 0, -20], scale: 1.0 },
  { position: [25, 0, -25], scale: 0.8 },
  { position: [-20, 0, 28], scale: 1.2 },
  { position: [30, 0, 15], scale: 0.9 },
  { position: [0, 0, -35], scale: 1.1 },
  { position: [-35, 0, 5], scale: 0.7 },
  { position: [15, 0, 30], scale: 1.0 },
  { position: [-5, 0, -28], scale: 0.85 },
];

export const LIGHT_CONFIGS: Record<TimeOfDay, LightConfig> = {
  morning: {
    sunPosition: [50, 30, 20],
    sunIntensity: 1.2,
    sunColor: '#ffd4a3',
    ambientIntensity: 0.5,
    ambientColor: '#ffeedd',
    fogColor: '#e8d5b8',
    fogDensity: 0.008,
    skyColor: '#f4a460',
    skyTurbidity: 10,
    skyRayleigh: 2,
    skyMieCoefficient: 0.005,
  },
  noon: {
    sunPosition: [0, 80, 30],
    sunIntensity: 1.8,
    sunColor: '#ffffff',
    ambientIntensity: 0.7,
    ambientColor: '#f0f8ff',
    fogColor: '#b8d4e8',
    fogDensity: 0.004,
    skyColor: '#4a90d9',
    skyTurbidity: 5,
    skyRayleigh: 0.5,
    skyMieCoefficient: 0.001,
  },
  dusk: {
    sunPosition: [-60, 15, 10],
    sunIntensity: 1.0,
    sunColor: '#ff7f50',
    ambientIntensity: 0.4,
    ambientColor: '#ffb380',
    fogColor: '#d4856a',
    fogDensity: 0.01,
    skyColor: '#ff6b35',
    skyTurbidity: 15,
    skyRayleigh: 3,
    skyMieCoefficient: 0.01,
  },
};

export const DEFAULT_WIND_SPEED = 30;
export const MIN_WIND_SPEED = 0;
export const MAX_WIND_SPEED = 100;
export const WIND_SPEED_TRANSITION_SPEED = 0.02;

export const BLADE_ROTATION_SPEED_MULTIPLIER = 0.002;

export const WINDMILL_PARTS: WindmillPartInfo[] = [
  { type: 'foundation', name: '地基', description: '风车的底座，放在最下面', order: 0 },
  { type: 'pillar', name: '柱子', description: '支撑整个风车的立柱', order: 1 },
  { type: 'beam', name: '横梁', description: '风车头部的横梁结构', order: 2 },
  { type: 'blades', name: '叶片', description: '被风吹动旋转的四片叶子', order: 3 },
  { type: 'roof', name: '屋顶', description: '风车头部的尖顶', order: 4 },
];

export const BUILD_POSITION: [number, number, number] = [-12, 0, 15];

export const PARTS_PILE_POSITION: [number, number, number] = [12, 0, 15];
