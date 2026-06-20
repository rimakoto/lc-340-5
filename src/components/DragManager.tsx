import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';
import { BUILD_POSITION, WINDMILL_PARTS } from '@/utils/constants';

export default function DragManager() {
  const { camera, gl } = useThree();
  const draggingPart = useSceneStore((state) => state.draggingPart);
  const updateDragPosition = useSceneStore((state) => state.updateDragPosition);
  const setDragOverBuildZone = useSceneStore((state) => state.setDragOverBuildZone);
  const endDrag = useSceneStore((state) => state.endDrag);
  const assemblePart = useSceneStore((state) => state.assemblePart);
  const assembledParts = useSceneStore((state) => state.assembledParts);

  const raycasterRef = useRef(new THREE.Raycaster());
  const groundPlaneRef = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));
  const buildZoneRadius = 4;

  useEffect(() => {
    if (!draggingPart) return;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(
        new THREE.Vector2(x, y),
        camera
      );

      const intersectPoint = new THREE.Vector3();
      raycasterRef.current.ray.intersectPlane(
        groundPlaneRef.current,
        intersectPoint
      );

      if (intersectPoint) {
        updateDragPosition([intersectPoint.x, 0, intersectPoint.z]);

        const dx = intersectPoint.x - BUILD_POSITION[0];
        const dz = intersectPoint.z - BUILD_POSITION[2];
        const distance = Math.sqrt(dx * dx + dz * dz);
        setDragOverBuildZone(distance <= buildZoneRadius);
      }
    };

    const handlePointerUp = () => {
      const state = useSceneStore.getState();
      const part = state.draggingPart;
      const overZone = state.isDragOverBuildZone;

      if (part && overZone) {
        const nextOrder = assembledParts.length;
        const partInfo = WINDMILL_PARTS.find((p) => p.type === part);
        if (partInfo && partInfo.order === nextOrder) {
          assemblePart(part);
        }
      }

      endDrag();
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [
    draggingPart,
    camera,
    gl,
    updateDragPosition,
    setDragOverBuildZone,
    endDrag,
    assemblePart,
    assembledParts.length,
  ]);

  useFrame(() => {
    if (draggingPart) {
      document.body.style.cursor = 'grabbing';
    } else {
      document.body.style.cursor = 'default';
    }
  });

  return null;
}
