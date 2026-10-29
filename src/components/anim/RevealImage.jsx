import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../SmoothScroll";

// Unmasks an image from the bottom while it settles from a slight zoom
export default function RevealImage({ src, alt = "", className = "", imgClassName = "" }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        defaults: { duration: 1.4, ease: "expo.out" },
      });
      tl.from(ref.current, { clipPath: "inset(100% 0% 0% 0%)" }).from(
        "img",
        { scale: 1.3 },
        0
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} className={imgClassName} />
    </div>
  );
}
