"use client";

import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";
import LazyVideo from "./LazyVideo";

const Showcase = () => {
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(() => {
    if (!isTablet) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#showcase",
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
        },
      });
      timeline
        .to(".mask img", {
          transform: "scale.",
        })
        .to(".content", { opacity: 1, y: 0, ease: "power1.in" });
    }
  }, [isTablet]);

  return (
    <section id="showcase">
      <div className="media">
        <LazyVideo
          src="/videos/showcase.720p.mp4"
          poster="/images/posters/showcase.webp"
          width={1280}
          height={720}
        />
        <div className="mask">
          <img src="/images/mask-nova.svg" alt="" loading="lazy" decoding="async" />
        </div>
      </div>

      <div className="content">
        <div className="wrapper pt-10 lg:pt-20">
          <div className="lg:max-w-md">
            <h2>The N1 chip</h2>
            <div className="space-y-5 mt-7 pe-10">
              <p>
                Meet <span className="text-white">N1</span>, the custom chip
                at the heart of every Nova Book and Nova Phone.
              </p>
              <p>
                It runs the on-device assistant features locally, so drafts,
                edits and summaries stay fast and private, while the fans stay
                quiet.
              </p>
              <p>
                A rebuilt graphics core with hardware ray tracing makes games
                and 3D scenes look richer, and a new display pipeline keeps
                colors accurate from edge to edge.
              </p>
            </div>
          </div>
          <div className="max-w-3xs space-y-14">
            <div className="space-y-2">
              <p>Up to</p>
              <h3>3x faster</h3>
              <p>3D rendering than the last generation</p>
            </div>
            <div className="space-y-2">
              <p>Up to</p>
              <h3>40% quicker</h3>
              <p>everyday multitasking</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
