import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';
import { WindmillPartType } from '@/types';

interface PartProps {
  partType: WindmillPartType;
}

function FoundationPart() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.2, 2.2, 0.15, 32]} />
        <meshStandardMaterial color="#5d4037" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <torusGeometry args={[1.9, 0.1, 8, 32]} />
        <meshStandardMaterial color="#4e342e" roughness={1} />
      </mesh>
    </group>
  );
}

function PillarPart() {
  return (
    <group rotation={[0, 0, Math.PI / 6]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.7, 1.2, 4, 16]} />
        <meshStandardMaterial color="#c4956e" roughness={0.85} />
      </mesh>
      {[0.25, 0.5, 0.75].map((ratio, i) => (
        <mesh
          key={i}
          position={[0, 4 * ratio - 2, 0]}
          rotation={[0, (i * Math.PI) / 3, Math.PI / 6]}
        >
          <boxGeometry args={[1.8, 0.12, 0.3]} />
          <meshStandardMaterial color="#8b5a2b" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function BeamPart() {
  return (
    <group rotation={[0.1, 0.5, 0.05]}>
      <mesh castShadow>
        <boxGeometry args={[2, 1.5, 1.8]} />
        <meshStandardMaterial color="#b8860b" roughness={0.7} />
      </mesh>
    </group>
  );
}

function BladesPart() {
  return (
    <group>
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
          <mesh position={[2.5 + 0.3, 0, 0]} castShadow>
            <boxGeometry args={[5, 0.5, 0.1]} />
            <meshStandardMaterial
              color="#f5f5dc"
              roughness={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[3.75, 0.4, 0]} rotation={[0, 0, 0.3]} castShadow>
            <boxGeometry args={[1.75, 0.15, 0.08]} />
            <meshStandardMaterial color="#deb887" roughness={0.7} />
          </mesh>
        </group>
      ))}
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.15]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#d4af37" roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  );
}

function RoofPart() {
  return (
    <group rotation={[0.2, 0.8, -0.1]}>
      <mesh castShadow>
        <coneGeometry args={[1.2, 1.5, 4]} />
        <meshStandardMaterial color="#cd853f" roughness={0.75} />
      </mesh>
    </group>
  );
}

function PartMesh({ partType }: PartProps) {
  switch (partType) {
    case 'foundation':
      return <FoundationPart />;
    case 'pillar':
      return <PillarPart />;
    case 'beam':
      return <BeamPart />;
    case 'blades':
      return <BladesPart />;
    case 'roof':
      return <RoofPart />;
    default:
      return null;
  }
}

export default function DraggingPart() {
  const groupRef = useRef<THREE.Group>(null);
  const draggingPart = useSceneStore((state) => state.draggingPart);
  const dragPosition = useSceneStore((state) => state.dragPosition);
  const isDragOverBuildZone = useSceneStore((state) => state.isDragOverBuildZone);

  const floatRef = useRef(0);

  useFrame((state, delta) => {
    if (groupRef.current && draggingPart) {
      floatRef.current += delta * 2;
      const floatY = Math.sin(floatRef.current) * 0.1;
      groupRef.current.position.set(
        dragPosition[0],
        dragPosition[1] + 0.8 + floatY,
        dragPosition[2]
      );
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  if (!draggingPart) return null;

  return (
    <group ref={groupRef} position={dragPosition}>
      <mesh
        position={[0, -0.7, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[2.5, 32]} />
        <meshBasicMaterial
          color={isDragOverBuildZone ? '#22c55e' : '#64748b'}
          transparent
          opacity={0.3}
        />
      </mesh>

      <group scale={isDragOverBuildZone ? 1.1 : 1.0}>
        <PartMesh partType={draggingPart} />
      </group>
    </group>
  );
}
