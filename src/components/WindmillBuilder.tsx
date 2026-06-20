import { useRef, useMemo } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';
import { WindmillPartType } from '@/types';
import { BUILD_POSITION, WINDMILL_PARTS, BLADE_ROTATION_SPEED_MULTIPLIER } from '@/utils/constants';

const scale = 1;
const towerHeight = 8 * scale;
const towerBottomRadius = 1.2 * scale;
const towerTopRadius = 0.7 * scale;
const bladeLength = 5 * scale;
const bladeWidth = 0.5 * scale;
const bladeThickness = 0.1 * scale;

function FoundationPart({ ghost = false }: { ghost?: boolean }) {
  const opacity = ghost ? 0.35 : 1;
  return (
    <group>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow={!ghost}>
        <circleGeometry args={[towerBottomRadius * 1.8, 32]} />
        <meshStandardMaterial
          color="#5d4037"
          roughness={0.95}
          transparent
          opacity={opacity}
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[towerBottomRadius * 1.5, towerBottomRadius * 1.7, 32]} />
        <meshStandardMaterial color="#4e342e" roughness={1} transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

function PillarPart({ ghost = false }: { ghost?: boolean }) {
  const opacity = ghost ? 0.35 : 1;
  return (
    <group>
      <mesh position={[0, towerHeight / 2, 0]} castShadow={!ghost} receiveShadow={!ghost}>
        <cylinderGeometry args={[towerTopRadius, towerBottomRadius, towerHeight, 20]} />
        <meshStandardMaterial
          color="#c4956e"
          roughness={0.85}
          transparent
          opacity={opacity}
        />
      </mesh>
      {[0.3, 0.55, 0.75].map((ratio, i) => (
        <mesh
          key={i}
          position={[0, towerHeight * ratio, 0]}
          rotation={[0, (i * Math.PI) / 3, 0]}
        >
          <boxGeometry args={[towerBottomRadius * 1.6, 0.15 * scale, towerBottomRadius * 0.3]} />
          <meshStandardMaterial
            color="#8b5a2b"
            roughness={0.9}
            transparent
            opacity={opacity}
          />
        </mesh>
      ))}
      <mesh position={[0, towerHeight * 0.35, towerBottomRadius * 0.6]}>
        <boxGeometry args={[0.8 * scale, 1.2 * scale, 0.3 * scale]} />
        <meshStandardMaterial
          color="#6b4423"
          roughness={0.85}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

function BeamPart({ ghost = false }: { ghost?: boolean }) {
  const opacity = ghost ? 0.35 : 1;
  const y = towerHeight + towerTopRadius * 0.5;
  return (
    <group position={[0, y, 0]}>
      <mesh castShadow={!ghost}>
        <boxGeometry args={[2 * scale, 1.5 * scale, 1.8 * scale]} />
        <meshStandardMaterial
          color="#b8860b"
          roughness={0.7}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

function BladesPart({
  ghost = false,
  rotating = false,
}: {
  ghost?: boolean;
  rotating?: boolean;
}) {
  const bladesRef = useRef<THREE.Group>(null);
  const windSpeed = useSceneStore((state) => state.windSpeed);
  const opacity = ghost ? 0.35 : 1;
  const y = towerHeight + towerTopRadius * 0.5;

  const rotationSpeed = useMemo(() => {
    return windSpeed * BLADE_ROTATION_SPEED_MULTIPLIER;
  }, [windSpeed]);

  useFrame((state, delta) => {
    if (bladesRef.current && rotating) {
      const time = state.clock.elapsedTime;
      let speed = rotationSpeed;
      if (windSpeed < 20) {
        const gust = Math.sin(time * 0.5) * 0.5 + Math.sin(time * 1.3 + 1) * 0.3;
        speed = rotationSpeed * Math.max(0, gust + 0.3);
      } else if (windSpeed < 50) {
        const gust = Math.sin(time * 0.8) * 0.15 + 1;
        speed = rotationSpeed * gust;
      } else {
        const gust = Math.sin(time * 1.5) * 0.05 + 1;
        speed = rotationSpeed * gust;
      }
      bladesRef.current.rotation.z += speed * delta * 60;
    }
  });

  return (
    <group position={[0, y, 0]}>
      <group ref={bladesRef} position={[0, 0, 0.9 * scale]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <mesh position={[bladeLength / 2 + 0.3 * scale, 0, 0]} castShadow={!ghost}>
              <boxGeometry args={[bladeLength, bladeWidth, bladeThickness]} />
              <meshStandardMaterial
                color="#f5f5dc"
                roughness={0.6}
                side={THREE.DoubleSide}
                transparent
                opacity={opacity}
              />
            </mesh>
            <mesh
              position={[bladeLength * 0.75, bladeWidth * 0.8, 0]}
              rotation={[0, 0, 0.3]}
              castShadow={!ghost}
            >
              <boxGeometry args={[bladeLength * 0.35, bladeWidth * 0.3, bladeThickness * 0.8]} />
              <meshStandardMaterial
                color="#deb887"
                roughness={0.7}
                transparent
                opacity={opacity}
              />
            </mesh>
          </group>
        ))}
        <mesh>
          <cylinderGeometry args={[0.2 * scale, 0.2 * scale, 0.3 * scale, 20]} />
          <meshStandardMaterial
            color="#8b4513"
            roughness={0.8}
            metalness={0.1}
            transparent
            opacity={opacity}
          />
        </mesh>
        <mesh position={[0, 0, 0.15 * scale]}>
          <sphereGeometry args={[0.12 * scale, 16, 16]} />
          <meshStandardMaterial
            color="#d4af37"
            roughness={0.4}
            metalness={0.6}
            transparent
            opacity={opacity}
          />
        </mesh>
      </group>
    </group>
  );
}

function RoofPart({ ghost = false }: { ghost?: boolean }) {
  const opacity = ghost ? 0.35 : 1;
  const y = towerHeight + towerTopRadius * 0.5;
  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, 1 * scale, 0]} castShadow={!ghost}>
        <coneGeometry args={[1.2 * scale, 1.5 * scale, 4]} />
        <meshStandardMaterial
          color="#cd853f"
          roughness={0.75}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

function GhostPart({ partType }: { partType: WindmillPartType }) {
  switch (partType) {
    case 'foundation':
      return <FoundationPart ghost />;
    case 'pillar':
      return <PillarPart ghost />;
    case 'beam':
      return <BeamPart ghost />;
    case 'blades':
      return <BladesPart ghost rotating={false} />;
    case 'roof':
      return <RoofPart ghost />;
    default:
      return null;
  }
}

export default function WindmillBuilder() {
  const groupRef = useRef<THREE.Group>(null);
  const assembledParts = useSceneStore((state) => state.assembledParts);
  const selectedPart = useSceneStore((state) => state.selectedPart);
  const buildComplete = useSceneStore((state) => state.buildComplete);
  const buildError = useSceneStore((state) => state.buildError);
  const assemblePart = useSceneStore((state) => state.assemblePart);

  const shakeRef = useRef(0);

  useFrame(() => {
    if (groupRef.current && buildError) {
      shakeRef.current += 0.3;
      groupRef.current.position.x = BUILD_POSITION[0] + Math.sin(shakeRef.current * 15) * 0.15;
    } else if (groupRef.current) {
      groupRef.current.position.x = BUILD_POSITION[0];
      shakeRef.current = 0;
    }
  });

  const handleZoneClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (selectedPart) {
      assemblePart(selectedPart);
    }
  };

  const nextOrder = assembledParts.length;
  const expectedPart = WINDMILL_PARTS.find((p) => p.order === nextOrder);
  const shouldShowGhost = selectedPart !== null && selectedPart === expectedPart?.type;

  return (
    <group ref={groupRef} position={BUILD_POSITION}>
      <mesh
        position={[0, 0.01, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={handleZoneClick}
        onPointerOver={(e) => {
          if (selectedPart) {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default';
        }}
      >
        <circleGeometry args={[4, 48]} />
        <meshStandardMaterial
          color={buildError ? '#ef4444' : selectedPart ? '#fbbf24' : '#a3e635'}
          transparent
          opacity={0.25}
        />
      </mesh>

      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.8, 4, 48]} />
        <meshStandardMaterial
          color={buildError ? '#dc2626' : selectedPart ? '#f59e0b' : '#65a30d'}
          transparent
          opacity={0.6}
        />
      </mesh>

      {assembledParts.includes('foundation') && <FoundationPart />}
      {assembledParts.includes('pillar') && <PillarPart />}
      {assembledParts.includes('beam') && <BeamPart />}
      {assembledParts.includes('blades') && <BladesPart rotating={buildComplete} />}
      {assembledParts.includes('roof') && <RoofPart />}

      {shouldShowGhost && <GhostPart partType={selectedPart!} />}
    </group>
  );
}
