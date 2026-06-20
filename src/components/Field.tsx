import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useSceneStore } from '@/store/useSceneStore';

export default function Field() {
  const grassRef = useRef<THREE.Mesh>(null);
  const timeOfDay = useSceneStore((state) => state.timeOfDay);

  const fieldSize = 200;

  const ridges = useMemo(() => {
    const ridgesArray = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.3;
      const distance = 25 + Math.random() * 50;
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      const width = 2.5 + Math.random() * 2;
      const height = 0.25 + Math.random() * 0.2;
      const length = 6 + Math.random() * 12;
      const rotation = Math.random() * Math.PI;
      ridgesArray.push({
        position: [x, height / 2, z] as [number, number, number],
        width,
        height,
        length,
        rotation,
      });
    }
    return ridgesArray;
  }, []);

  const flowers = useMemo(() => {
    const flowersArray = [];
    for (let i = 0; i < 50; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 5 + Math.random() * 70;
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      const scale = 0.05 + Math.random() * 0.05;
      const color = ['#ff69b4', '#ffff00', '#ffffff', '#ff6347'][Math.floor(Math.random() * 4)];
      flowersArray.push({
        position: [x, 0.1, z] as [number, number, number],
        scale,
        color,
      });
    }
    return flowersArray;
  }, []);

  useFrame(() => {
    if (grassRef.current) {
      const material = grassRef.current.material as THREE.MeshStandardMaterial;
      let targetColor: THREE.Color;

      switch (timeOfDay) {
        case 'morning':
          targetColor = new THREE.Color('#7cb342').multiplyScalar(0.95);
          break;
        case 'noon':
          targetColor = new THREE.Color('#8bc34a');
          break;
        case 'dusk':
          targetColor = new THREE.Color('#6b8e23').multiplyScalar(0.85);
          break;
        default:
          targetColor = new THREE.Color('#8bc34a');
      }

      material.color.lerp(targetColor, 0.02);
    }
  });

  return (
    <group>
      <mesh ref={grassRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[fieldSize, fieldSize, 60, 60]} />
        <meshStandardMaterial color="#8bc34a" roughness={1} />
      </mesh>

      {ridges.map((ridge, i) => (
        <mesh
          key={i}
          position={ridge.position}
          rotation={[0, ridge.rotation, 0]}
          receiveShadow
          castShadow
        >
          <boxGeometry args={[ridge.width, ridge.height, ridge.length]} />
          <meshStandardMaterial color="#689f38" roughness={0.95} />
        </mesh>
      ))}

      {flowers.map((flower, i) => (
        <mesh key={i} position={flower.position} scale={[flower.scale, flower.scale, flower.scale]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color={flower.color} roughness={0.8} />
        </mesh>
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[45, 48, 64]} />
        <meshStandardMaterial color="#558b2f" roughness={1} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[60, 60.5, 64]} />
        <meshStandardMaterial color="#33691e" roughness={1} />
      </mesh>
    </group>
  );
}
