"use client";

import React, { useEffect, useState } from "react";
import { performanceImages, performanceImgPositions } from "../constants/index";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "react-responsive";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const Performance: React.FC = () => {
  const [mounted, setMounted] = useState<boolean>(false);
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(
    () => {
      if (!mounted) return;

      gsap.fromTo(
        ".content p",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".content p",
            start: "top bottom",
            end: "top center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      if (isMobile) return;

      const tl = gsap.timeline({
        defaults: { ease: "power1.inOut", duration: 2, overwrite: "auto" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      performanceImgPositions.forEach((pos) => {
        if (pos.id === "p5") return;

        const toVars: gsap.TweenVars = {};
        if (pos.left !== undefined) toVars.left = `${pos.left}%`;
        if (pos.right !== undefined) toVars.right = `${pos.right}%`;
        if (pos.bottom !== undefined) toVars.bottom = `${pos.bottom}%`;

        tl.to(`.${pos.id}`, toVars, 0);
      });
    },
    { scope: sectionRef, dependencies: [isMobile, mounted] },
  );

  return (
    <section id="performance" ref={sectionRef}>
      <h2>Graphics that keep up with your imagination.</h2>
      <div className="wrapper">
        {performanceImages.map((item) => (
          // Pre-optimized static WebP: skip the image optimizer so bots
          // can't burn image-transformation quota.
          <Image
            key={item.id}
            src={item.src}
            width={item.width}
            height={item.height}
            className={item.id}
            alt="Creative app screenshot"
            sizes="(min-width: 1536px) 35rem, (min-width: 1024px) 27rem, 10rem"
            loading="lazy"
            unoptimized
          />
        ))}
      </div>
      <div className="content">
        <p>
          Edit footage, sculpt 3D models and color-grade photos without waiting
          on the progress bar. The N1 graphics core traces light in hardware
          and shares memory with the CPU, so{" "}
          <span className="text-white">
            big scenes load fast and stay smooth while you work.
          </span>{" "}
          It is just as at home in a late-night gaming session as it is in a
          deadline-day render.
        </p>
      </div>
    </section>
  );
};

export default Performance;
