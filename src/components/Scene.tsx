import { useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import Windmill from './Windmill';
import Field from './Field';
import Trees from './Trees';
import Lights from './Lights';
import SkyEnvironment from './SkyEnvironment';
import CameraControls from './CameraControls';
import WindmillBuilder from './WindmillBuilder';
import WindmillPartsPile from './WindmillPartsPile';
import DragManager from './DragManager';
import DraggingPart from './DraggingPart';
import { useSceneStore } from '@/store/useSceneStore';
import { WINDMILLS } from '@/utils/constants';

function WindSpeedUpdater() {
  const setWindSpeed = useSceneStore((state) => state.setWindSpeed);
  const targetWindSpeed = useSceneStore((state) => state.targetWindSpeed);
  const currentSpeed = useSceneStore((state) => state.windSpeed);

  useFrame(() => {
    const newSpeed = THREE.MathUtils.lerp(currentSpeed, targetWindSpeed, 0.03);
    if (Math.abs(newSpeed - currentSpeed) > 0.01) {
      setWindSpeed(newSpeed);
    }
  });

  return null;
}

function CameraInitializer() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(20, 15, 25);
    camera.lookAt(0, 3, 0);
  }, [camera]);

  return null;
}

export default function Scene() {
  return (
    <Canvas
      shadows
      camera={{ position: [20, 15, 25], fov: 60, near: 0.1, far: 1000 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.0 }}
      dpr={[1, 2]}
    >
      <CameraInitializer />
      <SkyEnvironment />
      <fog attach="fog" args={['#87ceeb', 30, 120]} />
      <Lights />
      <WindSpeedUpdater />

      <Field />
      <Trees />

      {WINDMILLS.map((windmill, i) => (
        <Windmill
          key={i}
          position={windmill.position}
          scale={windmill.scale}
          rotation={windmill.rotation}
        />
      ))}

      <WindmillBuilder />
      <WindmillPartsPile />
      <DragManager />
      <DraggingPart />

      <CameraControls />
    </Canvas>
  );
}
