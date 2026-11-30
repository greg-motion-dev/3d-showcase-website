/*
Nova Book laptop model.

Based on a CC BY 4.0 model by jackbaeten (https://sketchfab.com/jackbaeten),
modified: brand logo geometry and screen wallpaper texture removed.
Full credit and source link: see README.md → Credits.

Originally converted with gltfjsx (https://github.com/pmndrs/gltfjsx).
*/

import { useEffect, useMemo, useRef } from "react";
import { useGLTF, useTexture, useVideoTexture } from "@react-three/drei";
import * as THREE from "three";
import type { ThreeElements } from "@react-three/fiber";
import useProductStore from "@/store";
import { noChangeParts } from "@/constants";

export const LAPTOP_MODEL_PATH = "/models/laptop.glb";
const SCREEN_NODE = "Object_123";

// [node name, material name] for every mesh except the screen.
const PARTS: ReadonlyArray<readonly [node: string, material: string]> = [
  ["Object_10", "PaletteMaterial001"],
  ["Object_16", "zhGRTuGrQoJflBD"],
  ["Object_20", "PaletteMaterial002"],
  ["Object_22", "lmWQsEjxpsebDlK"],
  ["Object_30", "LtEafgAVRolQqRw"],
  ["Object_32", "iyDJFXmHelnMTbD"],
  ["Object_34", "eJObPwhgFzvfaoZ"],
  ["Object_38", "nDsMUuDKliqGFdU"],
  ["Object_42", "CRQixVLpahJzhJc"],
  ["Object_48", "YYwBgwvcyZVOOAA"],
  ["Object_54", "SLGkCohDDelqXBu"],
  ["Object_58", "WnHKXHhScfUbJQi"],
  ["Object_66", "fNHiBfcxHUJCahl"],
  ["Object_74", "LpqXZqhaGCeSzdu"],
  ["Object_82", "gMtYExgrEUqPfln"],
  ["Object_96", "PaletteMaterial003"],
  ["Object_107", "JvMFZolVCdpPqjj"],
  ["Object_127", "ZCDwChwkbBfITSW"],
];

const ROTATION: [number, number, number] = [Math.PI / 2, 0, 0];

const setSRGB = (texture: THREE.Texture | THREE.Texture[]) => {
  for (const t of Array.isArray(texture) ? texture : [texture]) {
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
  }
};

function ImageScreen({ src }: { src: string }) {
  const texture = useTexture(src, setSRGB);
  return <meshBasicMaterial map={texture} />;
}

// drei's useVideoTexture already uses the renderer's (sRGB) color space.
function VideoScreen({ src }: { src: string }) {
  const texture = useVideoTexture(src);
  return <meshBasicMaterial map={texture} />;
}

type NovaBookProps = ThreeElements["group"] & {
  /** What to show on the display. */
  screen?: "image" | "video";
  /** Image or video URL for the display. */
  screenSrc?: string;
};

export default function NovaBook({
  screen = "image",
  screenSrc = "/screen.webp",
  ...props
}: NovaBookProps) {
  const { nodes, materials } = useGLTF(LAPTOP_MODEL_PATH) as unknown as {
    nodes: Record<string, THREE.Mesh>;
    materials: Record<string, THREE.MeshStandardMaterial>;
  };
  const { color } = useProductStore();
  const groupRef = useRef<THREE.Group>(null);

  // Each instance gets its own materials, so the 14"/16" switcher can fade
  // one laptop out while the other fades in.
  const mats = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(materials).map(([name, mat]) => [name, mat.clone()]),
      ),
    [materials],
  );
  useEffect(
    () => () => Object.values(mats).forEach((mat) => mat.dispose()),
    [mats],
  );

  useEffect(() => {
    groupRef.current?.traverse((child) => {
      if (
        child instanceof THREE.Mesh &&
        child.name !== SCREEN_NODE &&
        !noChangeParts.includes(child.name)
      ) {
        (child.material as THREE.MeshStandardMaterial).color = new THREE.Color(
          color,
        );
      }
    });
  }, [color, mats]);

  return (
    <group ref={groupRef} {...props} dispose={null}>
      {PARTS.map(([node, material]) => (
        <mesh
          key={node}
          name={node}
          geometry={nodes[node].geometry}
          material={mats[material]}
          rotation={ROTATION}
        />
      ))}
      <mesh
        name={SCREEN_NODE}
        geometry={nodes[SCREEN_NODE].geometry}
        rotation={ROTATION}
      >
        {screen === "video" ? (
          <VideoScreen src={screenSrc} />
        ) : (
          <ImageScreen src={screenSrc} />
        )}
      </mesh>
    </group>
  );
}

useGLTF.preload(LAPTOP_MODEL_PATH);
