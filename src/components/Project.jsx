import React, { useRef } from "react";
import { BsDot } from "react-icons/bs";
import { NavLink } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "./SmoothScroll";
import Reveal from "./anim/Reveal";
import Parallax from "./anim/Parallax";

export default function Project({ name, img, text, link, bgcolor, index = 0 }) {
  const panel = useRef(null);
  const pill = useRef(null);

  // "View project" pill that follows the pointer over the card (desktop only)
  useGSAP(
    (context, contextSafe) => {
      if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches)
        return;

      const el = panel.current;
      gsap.set(pill.current, { xPercent: -50, yPercent: -50 });
      const xTo = gsap.quickTo(pill.current, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(pill.current, "y", { duration: 0.5, ease: "power3.out" });

      const onMove = contextSafe((e) => {
        const { left, top } = el.getBoundingClientRect();
        xTo(e.clientX - left);
        yTo(e.clientY - top);
      });
      const onEnter = contextSafe((e) => {
        const { left, top } = el.getBoundingClientRect();
        gsap.set(pill.current, { x: e.clientX - left, y: e.clientY - top });
        gsap.to(pill.current, { scale: 1, autoAlpha: 1, duration: 0.4, ease: "back.out(2)" });
      });
      const onLeave = contextSafe(() => {
        gsap.to(pill.current, { scale: 0.4, autoAlpha: 0, duration: 0.3, ease: "power2.in" });
      });

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: panel }
  );

  return (
    <Reveal y={80} delay={(index % 2) * 0.15}>
      <NavLink
        ref={panel}
        to={link}
        style={{ background: `${bgcolor}` }}
        className="group relative lg:h-[516px] w-full rounded-[20px] grid place-items-center p-10 overflow-hidden"
      >
        <Parallax speed={0.4}>
          <div className="lg:h-[405px] lg:w-[507px] rounded-[20px] overflow-hidden transition duration-700 ease-out group-hover:scale-[0.96] group-hover:shadow-[0px_4px_30px_0px_rgba(0,0,0,0.5)]">
            <img
              className="w-full h-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-110"
              src={img}
              alt={name}
            />
          </div>
        </Parallax>
        <span
          ref={pill}
          className="absolute left-0 top-0 z-10 pointer-events-none invisible opacity-0 scale-50 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-semibold text-black shadow-lg"
        >
          View project &rarr;
        </span>
      </NavLink>
      <div className="px-5 flex lg:items-center justify-between mt-6">
        <div className="flex lg:flex-row flex-col lg:items-center">
          <p className="text-black font-bold">{name}</p>
          <BsDot className="hidden lg:block" color="#3AB67A" size={50} />
          <p className="text-sm lg:text-base">{text}</p>
        </div>
        <NavLink
          to={link}
          className="w-[128px] h-[50px] shrink-0 grid place-items-center border border-[#000000C7] text-xs rounded-[9px] transition-colors duration-300 hover:bg-black hover:text-white"
        >
          Learn more
        </NavLink>
      </div>
    </Reveal>
  );
}
