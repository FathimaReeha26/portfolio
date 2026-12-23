"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";
import { onIntroReady } from "@/lib/introBus";
import { motionOff } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

interface RevealProps {
  children: ReactNode;
  className?: string;
  /* up: rise and fade. wipe: uncover a picture from the bottom.
     draw: uncover a line from the top. disc: paint the brushed disc,
     then lift the portrait. left/right: slide in from that side. */
  kind?: "up" | "wipe" | "draw" | "disc" | "left" | "right";
  delay?: number;
}

/* Scroll reveal, played once, and only after the intro has opened.
   Marked children get their own entrance in the same timeline:
   data-chars (headings, letter by letter), data-lines (paragraphs, line
   by line), data-item (lists, one after another). Content renders in
   its final state, so it reads without JavaScript or motion. */
export function Reveal({ children, className = "", kind = "up", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe || motionOff()) return;
      gsap.set(el, { opacity: 0 });

      const play = contextSafe(() => {
        gsap.set(el, { opacity: 1 });
        if (motionOff()) return;
        const all = (name: string) => Array.from(el.querySelectorAll<HTMLElement>(`[data-${name}]`));
        const chars = all("chars");
        const lines = all("lines");
        const items = all("item");
        const tl = gsap.timeline({ delay });

        if (kind === "wipe" || kind === "draw") {
          const from = kind === "wipe" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";
          tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" });
          if (kind === "wipe") tl.from(el.querySelectorAll("img"), { scale: 1.3, duration: 1.6, ease: "power3.out", clearProps: "transform" }, 0.1);
          return;
        }
        if (kind === "disc") {
          tl.fromTo(all("disc"), { "--sweep": 0 }, { "--sweep": 100, duration: 1.3, ease: "power2.inOut" });
          tl.from(all("figure"), { yPercent: 70, opacity: 0, duration: 1, ease: "power4.out" }, 0.55);
          if (lines.length) tl.from(lines, { opacity: 0, y: 20, duration: 0.6 }, 1.1);
          return;
        }
        if (!chars.length && !lines.length && !items.length) {
          const x = kind === "left" ? -70 : kind === "right" ? 70 : 0;
          tl.from(el, { opacity: 0, x, y: x ? 0 : 56, duration: 1, ease: "power3.out", clearProps: "transform" });
          return;
        }
        chars.forEach((node) => {
          const split = SplitText.create(node, { type: "words,chars" });
          tl.from(
            split.chars,
            { opacity: 0, yPercent: 90, rotation: 9, duration: 0.8, ease: "back.out(1.6)", stagger: 0.035, onComplete: () => split.revert() },
            0
          );
        });
        lines.forEach((node, index) => {
          const split = SplitText.create(node, { type: "lines", mask: "lines", aria: "none" });
          tl.from(
            split.lines,
            { yPercent: 105, duration: 0.8, ease: "power4.out", stagger: 0.07, onComplete: () => split.revert() },
            (chars.length ? 0.3 : 0) + index * 0.12
          );
        });
        if (items.length) {
          tl.from(
            items,
            { opacity: 0, y: 44, scale: 0.94, duration: 0.7, ease: "back.out(1.4)", stagger: 0.07, clearProps: "opacity,transform" },
            chars.length ? 0.3 : 0
          );
        }
      });

      return onIntroReady(
        contextSafe(() => {
          ScrollTrigger.create({ trigger: el, start: "top 86%", once: true, onEnter: play });
        })
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} data-reveal="" className={className}>
      {children}
    </div>
  );
}
