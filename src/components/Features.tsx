"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import StudioLights from "./three/StudioLights";
import NovaBook from "./models/NovaBook";
import { features, featureSequence } from "../constants/index";
import clsx from "clsx";
import { FeatureIcon } from "./icons";
import { useMediaQuery } from "react-responsive";
import useProductStore from "@/store";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { useNearViewport } from "@/lib/useNearViewport";
import { useUserActivation } from "@/lib/userActivation";

gsap.registerPlugin(ScrollTrigger);

const ModelScroll: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const { texture, setTexture } = useProductStore();

  // This component only mounts once the section is near the viewport, so
  // warming the cache for the (small) feature clips here keeps the screen
  // swaps smooth without costing anything for visitors who never get here.
  useEffect(() => {
    featureSequence.forEach((feature) => {
      const v = document.createElement("video");
      Object.assign(v, {
        src: feature.videoPath,
        muted: true,
        playsInline: true,
        preload: "auto",
        crossOrigin: "anonymous",
      });
      v.load();
    });
  }, []);

  useGSAP(() => {
    // 3D rotation timeline
    const modelTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#f-canvas",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: true,
      },
    });

    // Sync feature content timeline
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#f-canvas",
        start: "top center",
        end: "bottom top",
        scrub: 1,
      },
    });

    // 3D spin
    if (groupRef.current) {
      modelTimeline.to(groupRef.current.rotation, {
        y: Math.PI * 2,
        ease: "power1.inOut",
      });
    }

    // Content & texture sync
    featureSequence.forEach(({ videoPath, boxClass, delay }) => {
      timeline
        .call(() => setTexture(videoPath))
        .to(boxClass, { opacity: 1, y: 0, delay });
    });

    // The pin was added after the page laid out; recompute trigger positions.
    ScrollTrigger.refresh();
  }, []);

  return (
    <group ref={groupRef}>
      <Suspense
        fallback={
          <mesh position={[0, -1, 0]}>
            <boxGeometry args={[1, 0.1, 1]} />
            <meshBasicMaterial color="#333333" wireframe />
          </mesh>
        }
      >
        <NovaBook
          screen="video"
          screenSrc={texture}
          scale={isMobile ? 0.05 : 0.08}
          position={[0, -1, 0]}
        />
      </Suspense>
    </group>
  );
};

const Features: React.FC = () => {
  const [sectionRef, near] = useNearViewport<HTMLElement>();
  const activated = useUserActivation();
  // The canvas streams video onto the laptop screen, so it waits for both.
  const showCanvas = near && activated;

  return (
    <section id="features" className="relative" ref={sectionRef}>
      <h2>Smart tools, right on the device.</h2>

      {showCanvas ? (
        <Canvas id="f-canvas" camera={{ position: [0, 2, 5], fov: 50 }}>
          <StudioLights />
          <ambientLight intensity={0.5} />
          <ModelScroll />
        </Canvas>
      ) : (
        // Same size as the canvas, so nothing shifts when it mounts.
        <div id="f-canvas" aria-hidden="true" />
      )}

      <div className="absolute inset-0 pointer-events-none">
        {features.map((feature, index) => (
          <div
            key={feature.id}
            className={clsx("box", `box${index + 1}`, feature.styles)}
          >
            <FeatureIcon name={feature.icon} className="text-white" />
            <p>
              <span className="text-white">{feature.highlight} </span>
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
