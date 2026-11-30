"use client";

import React from "react";
import useProductStore from "@/store";
import clsx from "clsx";
import { Canvas } from "@react-three/fiber";
import StudioLights from "./three/StudioLights";
import ModelSwitcher from "./three/ModelSwitcher";
import { useMediaQuery } from "react-responsive";
import { useNearViewport } from "@/lib/useNearViewport";

const ProductViewer: React.FC = () => {
  const { color, scale, setColor, setScale } = useProductStore();
  // Mount the 3D canvas (and download the model) only near the viewport.
  const [sectionRef, near] = useNearViewport<HTMLElement>();

  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

  return (
    <section id="product-viewer" ref={sectionRef}>
      <h2>Every angle, in your hands.</h2>
      <div className="controls">
        <p className="info">
          Nova Book | 14&quot; and 16&quot; | Silver or Graphite
        </p>
        <div className="flex-center gap-5 mt-5">
          <div className="color-control">
            <div
              onClick={() => setColor("#adb5bd")}
              className={clsx(
                "bg-neutral-300",
                color === "#adb5bd" && "active",
              )}
            />
            <div
              onClick={() => setColor("#2e2c2e")}
              className={clsx(
                "bg-neutral-900",
                color === "#2e2c2e" && "active",
              )}
            />
          </div>

          <div className="size-control">
            <div
              onClick={() => setScale(0.06)}
              className={clsx(
                scale === 0.06
                  ? "bg-white text-black"
                  : "bg-transparent text-white",
              )}
            >
              <p>14&quot;</p>
            </div>
            <div
              onClick={() => setScale(0.08)}
              className={clsx(
                scale === 0.08
                  ? "bg-white text-black"
                  : "bg-transparent text-white",
              )}
            >
              <p>16&quot;</p>
            </div>
          </div>
        </div>
      </div>

      {near ? (
        <Canvas
          id="canvas"
          camera={{ position: [0, 2, 5], fov: 50, near: 0.1, far: 100 }}
        >
          <StudioLights />
          <ModelSwitcher
            scale={isMobile ? scale - 0.03 : scale}
            isMobile={isMobile}
          />
        </Canvas>
      ) : (
        <div id="canvas" aria-hidden="true" />
      )}
    </section>
  );
};

export default ProductViewer;
