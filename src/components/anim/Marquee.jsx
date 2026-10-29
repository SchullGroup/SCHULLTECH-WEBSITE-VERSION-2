import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../SmoothScroll";

// Infinite horizontal strip that speeds up with scroll velocity
export default function Marquee({ children, duration = 30, className = "" }) {
  const track = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const loop = gsap.to(track.current, {
        xPercent: -50,
        duration,
        ease: "none",
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: track.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = Math.min(Math.abs(self.getVelocity()) / 250, 5);
          gsap.to(loop, {
            timeScale: 1 + boost,
            duration: 0.2,
            overwrite: true,
            onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1.2 }),
          });
        },
      });
    },
    { scope: track }
  );

  // Content is rendered twice so the -50% loop is seamless
  return (
    <div ref={track} className={`flex w-max ${className}`}>
      {children}
      {children}
    </div>
  );
}
