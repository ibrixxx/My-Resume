import React, { useEffect, useRef } from "react";

const Tools = ({ data }) => {
  const ref = useRef(null);
  const half = Math.ceil(data.skills.length / 2);

  // The rows move by CSS. This only makes them faster while the page scrolls.
  useEffect(() => {
    const rows = ref.current.querySelectorAll(".tools__row");
    const animations = [...rows].flatMap((row) => row.getAnimations());
    if (!animations.length) return; // reduced motion: the rows do not move

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let boost = 0;
    let frame = 0;

    // Boost fades by time, not by frame count, so it feels the same on every screen.
    const tick = (now) => {
      boost *= Math.exp((lastTime - now) / 350);
      lastTime = now;
      animations.forEach((a) => a.updatePlaybackRate(1 + boost));
      frame = boost > 0.02 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => {
      const now = performance.now();
      const speed = Math.abs(window.scrollY - lastY) / Math.max(now - lastTime, 1); // px per ms
      boost = Math.max(boost, Math.min(speed * 4, 6));
      lastY = window.scrollY;
      lastTime = now;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="section tools dark">
      <h2 className="tools__head">What I build with</h2>
      {[data.skills.slice(0, half), data.skills.slice(half)].map((row, i) => (
        <div key={i} className="tools__row">
          {[false, true].map((copy) => (
            <ul key={copy} aria-hidden={copy || undefined}>
              {row.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  );
};

export default Tools;
