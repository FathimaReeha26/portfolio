"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { motionOff } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* Motion tied to the scroll position: the reading line under the header,
   elements that drift (data-float, in pixels), or turn (data-turn, in
   degrees). */
export function ScrollFx() {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const main = document.getElementById("main-content");
      if (!main || motionOff()) return;
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
      );
      const through = (trigger: Element) => ({ trigger, start: "top bottom", end: "bottom top", scrub: 0.6 });
      main.querySelectorAll<HTMLElement>("[data-float]").forEach((el) => {
        const by = Number(el.dataset.float);
        gsap.fromTo(el, { y: by }, { y: -by, ease: "none", scrollTrigger: through(el.parentElement ?? el) });
      });
      main.querySelectorAll<HTMLElement>("[data-turn]").forEach((el) => {
        const by = Number(el.dataset.turn);
        gsap.fromTo(el, { rotation: -by }, { rotation: by, ease: "none", scrollTrigger: through(el) });
      });
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ember"
    />
  );
}
