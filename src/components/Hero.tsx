import LazyVideo from "./LazyVideo";

const Hero = () => {
  return (
    <section id="hero">
      <div>
        <h1>Nova Book 14</h1>
        <p className="tagline">Light on its feet. Heavy on ideas.</p>
      </div>
      <LazyVideo
        src="/videos/hero.720p.mp4"
        poster="/images/posters/hero.webp"
        width={1440}
        height={420}
        loop={false}
        playbackRate={2}
      />
      <a href="#product-viewer" className="cta">
        Explore
      </a>
      <p>A fictional laptop, imagined for a 3D web demo.</p>
    </section>
  );
};

export default Hero;
