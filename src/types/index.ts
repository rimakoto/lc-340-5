export type TimeOfDay = 'morning' | 'noon' | 'dusk';

export type WindmillPartType = 'foundation' | 'pillar' | 'beam' | 'blades' | 'roof';

export interface WindmillConfig {
  position: [number, number, number];
  scale: number;
  rotation: number;
}

export interface TreeConfig {
  position: [number, number, number];
  scale: number;
}

export interface LightConfig {
  sunPosition: [number, number, number];
  sunIntensity: number;
  sunColor: string;
  ambientIntensity: number;
  ambientColor: string;
  fogColor: string;
  fogDensity: number;
  skyColor: string;
  skyTurbidity: number;
  skyRayleigh: number;
  skyMieCoefficient: number;
}

export interface WindmillPartInfo {
  type: WindmillPartType;
  name: string;
  description: string;
  order: number;
}
