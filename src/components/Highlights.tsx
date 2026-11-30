"use client";

import React, { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BatteryIcon, LaptopIcon, SparkleIcon, SunIcon } from "./icons";

gsap.registerPlugin(ScrollTrigger);

const Highlights: React.FC = () => {
  const [mounted, setMounted] = useState<boolean>(false);
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(
    () => {
      if (!mounted) return;

      gsap.to([".left-column", ".right-column"], {
        scrollTrigger: {
          trigger: "#highlights",
          start: isMobile ? "bottom bottom" : "top top",
        },
        y: 0,
        opacity: 1,
        stagger: 0.5,
        duration: 1,
        ease: "power1.inOut",
      });
    },
    { dependencies: [isMobile, mounted] },
  );

  return (
    <section id="highlights">
      <h2>Small details. Big difference.</h2>
      <h3>What comes in every Nova Book.</h3>
      <div className="masonry">
        <div className="left-column">
          <div>
            <LaptopIcon />
            <p>Heavy workloads, handled without a whisper.</p>
          </div>
          <div>
            <SunIcon />
            <p>
              A bright, <br />
              true-to-life <br />
              display.
            </p>
          </div>
        </div>
        <div className="right-column">
          <div className="nova-gradient">
            <SparkleIcon />
            <p>
              Smart features, <br />
              <span>built right in.</span>
            </p>
          </div>
          <div>
            <BatteryIcon />
            <p>
              Up to <span className="green-gradient"> 20 hours </span> of
              battery life.{" "}
              <span className="text-dark-100"> (Fictional, but nice.) </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
