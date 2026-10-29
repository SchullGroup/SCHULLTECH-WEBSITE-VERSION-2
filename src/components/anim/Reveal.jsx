import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../SmoothScroll";

// Fades and lifts content in on scroll. With `stagger`, each direct child animates in turn.
export default function Reveal({
  as: Tag = "div",
  className,
  children,
  y = 60,
  stagger = 0,
  delay = 0,
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(stagger ? ref.current.children : ref.current, {
        y,
        autoAlpha: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger,
        delay,
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
