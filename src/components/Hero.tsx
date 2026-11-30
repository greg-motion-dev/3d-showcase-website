"use client";

import { useRef, useEffect } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2;
    }
  }, []);

  return (
    <section id="hero">
      <div>
        <h1>Nova Book 14</h1>
        <p className="tagline">Light on its feet. Heavy on ideas.</p>
      </div>
      <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />
      <a href="#product-viewer" className="cta">
        Explore
      </a>
      <p>A fictional laptop, imagined for a 3D web demo.</p>
    </section>
  );
};

export default Hero;
