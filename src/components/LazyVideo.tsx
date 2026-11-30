"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  isUserActivated,
  subscribeUserActivation,
} from "@/lib/userActivation";

interface LazyVideoProps {
  src: string;
  /** First-frame WebP shown until the video loads. */
  poster: string;
  width: number;
  height: number;
  loop?: boolean;
  playbackRate?: number;
  className?: string;
}

/**
 * Muted, inline video that downloads nothing until the visitor has scrolled
 * (or interacted) AND the video is within 200px of the viewport. It plays
 * while near the viewport and pauses when scrolled away.
 */
const LazyVideo = ({
  src,
  poster,
  width,
  height,
  loop = true,
  playbackRate = 1,
  className,
}: LazyVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const nearRef = useRef(false);
  const [armed, setArmed] = useState(false);

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.getAttribute("src")) return;
    if (!loop && video.ended) return; // one-shot clips don't replay
    video.defaultPlaybackRate = playbackRate;
    video.playbackRate = playbackRate;
    video.play().catch(() => {
      /* autoplay can be refused (e.g. low-power mode); poster stays */
    });
  }, [loop, playbackRate]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const update = () => {
      if (!nearRef.current) {
        video.pause();
        return;
      }
      if (!isUserActivated()) return;
      setArmed(true);
      play();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        nearRef.current = entry.isIntersecting;
        update();
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    const unsubscribe = subscribeUserActivation(update);

    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [play]);

  // The src attribute is set by the render after `armed` flips; start then.
  useEffect(() => {
    if (armed && nearRef.current) play();
  }, [armed, play]);

  return (
    <video
      ref={videoRef}
      src={armed ? src : undefined}
      poster={poster}
      width={width}
      height={height}
      preload="none"
      muted
      playsInline
      loop={loop}
      className={className}
    />
  );
};

export default LazyVideo;
