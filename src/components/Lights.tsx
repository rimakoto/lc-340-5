import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';
import { LIGHT_CONFIGS } from '@/utils/constants';

export default function Lights() {
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const timeOfDay = useSceneStore((state) => state.timeOfDay);

  const currentConfig = useMemo(() => LIGHT_CONFIGS[timeOfDay], [timeOfDay]);

  useFrame(() => {
    if (sunLightRef.current) {
      const targetPos = new THREE.Vector3(...currentConfig.sunPosition);
      sunLightRef.current.position.lerp(targetPos, 0.03);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(
        sunLightRef.current.intensity,
        currentConfig.sunIntensity,
        0.03
      );
      const targetColor = new THREE.Color(currentConfig.sunColor);
      sunLightRef.current.color.lerp(targetColor, 0.03);
    }

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(
        ambientLightRef.current.intensity,
        currentConfig.ambientIntensity,
        0.03
      );
      const targetColor = new THREE.Color(currentConfig.ambientColor);
      ambientLightRef.current.color.lerp(targetColor, 0.03);
    }

    if (hemiLightRef.current) {
      const skyColor = new THREE.Color(currentConfig.skyColor);
      const groundColor = new THREE.Color('#556b2f');
      hemiLightRef.current.color.lerp(skyColor, 0.03);
      hemiLightRef.current.groundColor.lerp(groundColor, 0.03);
    }
  });

  return (
    <>
      <ambientLight
        ref={ambientLightRef}
        intensity={currentConfig.ambientIntensity}
        color={currentConfig.ambientColor}
      />

      <directionalLight
        ref={sunLightRef}
        position={currentConfig.sunPosition}
        intensity={currentConfig.sunIntensity}
        color={currentConfig.sunColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={200}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={80}
        shadow-camera-bottom={-80}
        shadow-bias={-0.0001}
      />

      <hemisphereLight
        ref={hemiLightRef}
        args={[currentConfig.skyColor, '#556b2f', 0.4]}
        intensity={0.5}
      />
    </>
  );
}
