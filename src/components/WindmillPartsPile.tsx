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
  used: boolean;
  isDragging: boolean;
  onPointerDown: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOver: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut: () => void;
}

function FoundationMesh() {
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

function PillarMesh() {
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

function BeamMesh() {
  return (
    <group rotation={[0.1, 0.5, 0.05]}>
      <mesh castShadow>
        <boxGeometry args={[2, 1.5, 1.8]} />
        <meshStandardMaterial color="#b8860b" roughness={0.7} />
      </mesh>
    </group>
  );
}

function BladesMesh() {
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

function RoofMesh() {
  return (
    <group rotation={[0.2, 0.8, -0.1]}>
      <mesh castShadow>
        <coneGeometry args={[1.2, 1.5, 4]} />
        <meshStandardMaterial color="#cd853f" roughness={0.75} />
      </mesh>
    </group>
  );
}

function renderPartMesh(partType: WindmillPartType) {
  switch (partType) {
    case 'foundation':
      return <FoundationMesh />;
    case 'pillar':
      return <PillarMesh />;
    case 'beam':
      return <BeamMesh />;
    case 'blades':
      return <BladesMesh />;
    case 'roof':
      return <RoofMesh />;
    default:
      return null;
  }
}

function PartMesh({
  partType,
  position,
  rotation,
  used,
  isDragging,
  onPointerDown,
  onPointerOver,
  onPointerOut,
}: PartMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (groupRef.current && !used && !isDragging) {
      const t = state.clock.elapsedTime;
      groupRef.current.position.y = position[1] + Math.sin(t * 1.5 + floatOffset) * 0.08;
      groupRef.current.rotation.y = rotation[1] + Math.sin(t * 0.5 + floatOffset) * 0.05;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerDown={onPointerDown}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      visible={!used && !isDragging}
    >
      {renderPartMesh(partType)}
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
  const assembledParts = useSceneStore((state) => state.assembledParts);
  const buildComplete = useSceneStore((state) => state.buildComplete);
  const draggingPart = useSceneStore((state) => state.draggingPart);
  const startDrag = useSceneStore((state) => state.startDrag);

  const pileRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (pileRef.current) {
      pileRef.current.position.y =
        PARTS_PILE_POSITION[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
    }
  });

  const handlePointerDown = (
    e: ThreeEvent<PointerEvent>,
    partType: WindmillPartType,
    partPos: [number, number, number]
  ) => {
    if (buildComplete) return;
    if (assembledParts.includes(partType)) return;
    e.stopPropagation();
    const worldPos = new THREE.Vector3();
    e.object.getWorldPosition(worldPos);
    const origin: [number, number, number] = [
      worldPos.x,
      Math.max(worldPos.y, partPos[1]),
      worldPos.z,
    ];
    startDrag(partType, origin);
  };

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
        const isDragging = draggingPart === layout.type;
        return (
          <PartMesh
            key={layout.type}
            partType={layout.type}
            position={layout.pos}
            rotation={layout.rot}
            used={isUsed || buildComplete}
            isDragging={isDragging}
            onPointerDown={(e) => handlePointerDown(e, layout.type, layout.pos)}
            onPointerOver={(e) => {
              if (!isUsed && !buildComplete && !draggingPart) {
                e.stopPropagation();
                document.body.style.cursor = 'grab';
              }
            }}
            onPointerOut={() => {
              if (!draggingPart) {
                document.body.style.cursor = 'default';
              }
            }}
          />
        );
      })}
    </group>
  );
}
