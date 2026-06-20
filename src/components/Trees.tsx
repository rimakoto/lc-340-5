import { useMemo } from 'react';
import { TREES } from '@/utils/constants';

interface TreeProps {
  position: [number, number, number];
  scale?: number;
}

function Tree({ position, scale = 1 }: TreeProps) {
  const trunkHeight = 2 * scale;
  const trunkRadius = 0.2 * scale;
  const crownRadius = 1.5 * scale;

  return (
    <group position={position}>
      <mesh
        position={[0, trunkHeight / 2, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[trunkRadius * 0.8, trunkRadius, trunkHeight, 8]} />
        <meshStandardMaterial color="#5d4037" roughness={0.9} />
      </mesh>

      <mesh position={[0, trunkHeight + crownRadius * 0.5, 0]} castShadow>
        <coneGeometry args={[crownRadius, crownRadius * 2, 8]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.85} />
      </mesh>

      <mesh position={[0, trunkHeight + crownRadius * 1.1, 0]} castShadow>
        <coneGeometry args={[crownRadius * 0.7, crownRadius * 1.5, 8]} />
        <meshStandardMaterial color="#388e3c" roughness={0.85} />
      </mesh>

      <mesh position={[0, trunkHeight + crownRadius * 1.6, 0]} castShadow>
        <coneGeometry args={[crownRadius * 0.4, crownRadius, 8]} />
        <meshStandardMaterial color="#43a047" roughness={0.85} />
      </mesh>
    </group>
  );
}

export default function Trees() {
  const trees = useMemo(() => TREES, []);

  return (
    <group>
      {trees.map((tree, i) => (
        <Tree key={i} position={tree.position} scale={tree.scale} />
      ))}
    </group>
  );
}
