import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';
import { LIGHT_CONFIGS } from '@/utils/constants';

export default function SkyEnvironment() {
  const skyRef = useRef<any>(null);
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const config = useMemo(() => LIGHT_CONFIGS[timeOfDay], [timeOfDay]);

  const { inclination, azimuth } = useMemo(() => {
    const [x, y, z] = config.sunPosition;
    const theta = Math.atan2(x, z);
    const phi = Math.acos(Math.max(-1, Math.min(1, y / Math.sqrt(x * x + y * y + z * z))));
    return {
      inclination: phi / Math.PI,
      azimuth: (theta + Math.PI) / (Math.PI * 2),
    };
  }, [config]);

  useFrame((state) => {
    const { scene } = state;
    if (scene.fog) {
      const fog = scene.fog as THREE.Fog;
      const targetColor = new THREE.Color(config.fogColor);
      fog.color.lerp(targetColor, 0.03);
    }
  });

  return (
    <>
      <Sky
        ref={skyRef}
        distance={450000}
        sunPosition={config.sunPosition as [number, number, number]}
        inclination={inclination}
        azimuth={azimuth}
        turbidity={config.skyTurbidity}
        rayleigh={config.skyRayleigh}
        mieCoefficient={config.skyMieCoefficient}
        mieDirectionalG={0.8}
      />
    </>
  );
}
