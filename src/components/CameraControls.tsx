import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OrbitControls as ThreeOrbitControls } from 'three/addons/controls/OrbitControls.js';
import { useSceneStore } from '@/store/useSceneStore';

export default function CameraControls() {
  const { camera, gl } = useThree();
  const controlsRef = useRef<ThreeOrbitControls | null>(null);
  const draggingPart = useSceneStore((state) => state.draggingPart);

  useEffect(() => {
    if (!controlsRef.current) {
      controlsRef.current = new ThreeOrbitControls(camera, gl.domElement);
      controlsRef.current.enableDamping = true;
      controlsRef.current.dampingFactor = 0.05;
      controlsRef.current.minDistance = 3;
      controlsRef.current.maxDistance = 100;
      controlsRef.current.minPolarAngle = 0.1;
      controlsRef.current.maxPolarAngle = Math.PI / 2 - 0.05;
      controlsRef.current.target.set(0, 2, 0);
      controlsRef.current.zoomSpeed = 0.8;
      controlsRef.current.rotateSpeed = 0.5;
      controlsRef.current.panSpeed = 0.5;
      controlsRef.current.screenSpacePanning = false;
      controlsRef.current.enablePan = true;
    }

    return () => {
      controlsRef.current?.dispose();
      controlsRef.current = null;
    };
  }, [camera, gl]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.enabled = !draggingPart;
    }
  }, [draggingPart]);

  useFrame(() => {
    controlsRef.current?.update();
  });

  return null;
}
