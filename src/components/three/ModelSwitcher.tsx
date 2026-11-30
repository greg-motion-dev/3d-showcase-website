import React, { useRef } from "react";
import { PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import NovaBook from "../models/NovaBook";

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;

interface ModelSwitcherProps {
  scale: number;
  isMobile: boolean;
}

const fadeMeshes = (group: THREE.Group | null, opacity: number): void => {
  if (!group) return;

  group.traverse((child: THREE.Object3D) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      const materials = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];

      materials.forEach((mat) => {
        mat.transparent = true;
        gsap.to(mat, { opacity, duration: ANIMATION_DURATION });
      });
    }
  });
};

const moveGroup = (group: THREE.Group | null, x: number): void => {
  if (!group) return;
  gsap.to(group.position, { x, duration: ANIMATION_DURATION });
};

const ModelSwitcher: React.FC<ModelSwitcherProps> = ({ scale, isMobile }) => {
  const SCALE_LARGE_DESKTOP = 0.08;
  const SCALE_LARGE_MOBILE = 0.05;

  const smallLaptopRef = useRef<THREE.Group>(null);
  const largeLaptopRef = useRef<THREE.Group>(null);

  const showLargeLaptop =
    scale === SCALE_LARGE_DESKTOP || scale === SCALE_LARGE_MOBILE;

  useGSAP(() => {
    if (showLargeLaptop) {
      moveGroup(smallLaptopRef.current, -OFFSET_DISTANCE);
      moveGroup(largeLaptopRef.current, 0);

      fadeMeshes(smallLaptopRef.current, 0);
      fadeMeshes(largeLaptopRef.current, 1);
    } else {
      moveGroup(smallLaptopRef.current, 0);
      moveGroup(largeLaptopRef.current, OFFSET_DISTANCE);

      fadeMeshes(smallLaptopRef.current, 1);
      fadeMeshes(largeLaptopRef.current, 0);
    }
  }, [scale]);

  const controlsConfig = {
    snap: true,
    speed: 1,
    zoom: 1,
    azimuth: [-Infinity, Infinity] as [number, number],
    config: { mass: 1, tension: 0, friction: 26 },
  };

  return (
    <>
      <PresentationControls {...controlsConfig}>
        <group ref={largeLaptopRef}>
          <NovaBook scale={isMobile ? 0.05 : 0.08} screenSrc="/screen.webp" />
        </group>
      </PresentationControls>
      <PresentationControls {...controlsConfig}>
        <group ref={smallLaptopRef}>
          <NovaBook scale={isMobile ? 0.03 : 0.06} screenSrc="/screen.webp" />
        </group>
      </PresentationControls>
    </>
  );
};

export default ModelSwitcher;
