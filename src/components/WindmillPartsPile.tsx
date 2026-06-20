import { useRef, useMemo } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';
import { WindmillPartType } from '@/types';
import { PARTS_PILE_POSITION } from '@/utils/constants';

interface PartMeshProps {
  partType: WindmillPartType;
  position: [number, number, number];
  rotation: [number, number, number];
  selected: boolean;
  used: boolean;
  onClick: (e: ThreeEvent<MouseEvent>) => void;
  onPointerOver: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut: () => void;
}

function PartMesh({
  partType,
  position,
  rotation,
  selected,
  used,
  onClick,
  onPointerOver,
  onPointerOut,
}: PartMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (groupRef.current && selected && !used) {
      const t = state.clock.elapsedTime;
      groupRef.current.position.y = position[1] + Math.sin(t * 3 + floatOffset) * 0.15 + 0.3;
      groupRef.current.rotation.y += 0.01;
    } else if (groupRef.current && !used) {
      const t = state.clock.elapsedTime;
      groupRef.current.position.y = position[1] + Math.sin(t * 1.5 + floatOffset) * 0.05;
    }
  });

  const scaleFactor = selected ? 1.1 : 1;

  const renderPart = () => {
    switch (partType) {
      case 'foundation':
        return (
          <group scale={[scaleFactor, scaleFactor, scaleFactor]}>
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
      case 'pillar':
        return (
          <group scale={[scaleFactor, scaleFactor, scaleFactor]} rotation={[0, 0, Math.PI / 6]}>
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
      case 'beam':
        return (
          <group scale={[scaleFactor, scaleFactor, scaleFactor]} rotation={[0.1, 0.5, 0.05]}>
            <mesh castShadow>
              <boxGeometry args={[2, 1.5, 1.8]} />
              <meshStandardMaterial color="#b8860b" roughness={0.7} />
            </mesh>
          </group>
        );
      case 'blades':
        return (
          <group scale={[scaleFactor, scaleFactor, scaleFactor]}>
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
                <mesh
                  position={[3.75, 0.4, 0]}
                  rotation={[0, 0, 0.3]}
                  castShadow
                >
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
      case 'roof':
        return (
          <group scale={[scaleFactor, scaleFactor, scaleFactor]} rotation={[0.2, 0.8, -0.1]}>
            <mesh castShadow>
              <coneGeometry args={[1.2, 1.5, 4]} />
              <meshStandardMaterial color="#cd853f" roughness={0.75} />
            </mesh>
          </group>
        );
      default:
        return null;
    }
  };

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      visible={!used}
    >
      {selected && (
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.5, 2.7, 32]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>
      )}
      {renderPart()}
    </group>
  );
}

const PILE_LAYOUT: {
  type: WindmillPartType;
  pos: [number, number, number];
  rot: [number, number, number];
}[] = [
  { type: 'foundation', pos: [-3, 0.1, -1.5], rot: [0, 0.3, 0] },
  { type: 'pillar', pos: [-0.5, 2, -2.5], rot: [0, 0.8, 0] },
  { type: 'beam', pos: [2, 1, -1.5], rot: [0, -0.4, 0] },
  { type: 'blades', pos: [-2.5, 1.5, 2], rot: [0, 0.5, 0] },
  { type: 'roof', pos: [1.5, 1.2, 2], rot: [0, -0.7, 0] },
];

export default function WindmillPartsPile() {
  const selectedPart = useSceneStore((state) => state.selectedPart);
  const setSelectedPart = useSceneStore((state) => state.setSelectedPart);
  const assembledParts = useSceneStore((state) => state.assembledParts);
  const buildComplete = useSceneStore((state) => state.buildComplete);

  const pileRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (pileRef.current) {
      pileRef.current.position.y =
        PARTS_PILE_POSITION[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
    }
  });

  return (
    <group ref={pileRef} position={PARTS_PILE_POSITION}>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[5, 48]} />
        <meshStandardMaterial
          color={buildComplete ? '#86efac' : '#fde68a'}
          transparent
          opacity={0.2}
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.8, 5, 48]} />
        <meshStandardMaterial
          color={buildComplete ? '#22c55e' : '#f59e0b'}
          transparent
          opacity={0.5}
        />
      </mesh>

      {PILE_LAYOUT.map((layout) => {
        const isUsed = assembledParts.includes(layout.type);
        const isSelected = selectedPart === layout.type;
        return (
          <PartMesh
            key={layout.type}
            partType={layout.type}
            position={layout.pos}
            rotation={layout.rot}
            selected={isSelected}
            used={isUsed || buildComplete}
            onClick={(e) => {
              e.stopPropagation();
              if (!isUsed && !buildComplete) {
                setSelectedPart(isSelected ? null : layout.type);
              }
            }}
            onPointerOver={(e) => {
              if (!isUsed && !buildComplete) {
                e.stopPropagation();
                document.body.style.cursor = 'grab';
              }
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'default';
            }}
          />
        );
      })}
    </group>
  );
}
