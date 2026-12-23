"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { motionOff } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

/* Card that leans toward the mouse. The [data-tilt] child moves and a
   soft light follows the pointer; the box itself stays still, so the
   link area and focus ring never shift. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { contextSafe } = useGSAP({ scope: ref });

  const lean = contextSafe((event: PointerEvent<HTMLElement>) => {
    const box = ref.current;
    const face = box?.querySelector<HTMLElement>("[data-tilt]");
    if (!box || !face || event.pointerType !== "mouse" || motionOff()) return;
    const rect = box.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    face.style.setProperty("--x", `${x * 100}%`);
    face.style.setProperty("--y", `${y * 100}%`);
    gsap.to(face, { rotationY: (x - 0.5) * 14, rotationX: (0.5 - y) * 10, y: -8, transformPerspective: 900, duration: 0.5, ease: "power2.out", overwrite: "auto" });
  });
  const rest = contextSafe(() => {
    const face = ref.current?.querySelector("[data-tilt]");
    if (face) gsap.to(face, { rotationX: 0, rotationY: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
  });

  return (
    <article ref={ref} onPointerMove={lean} onPointerLeave={rest} className={className}>
      {children}
    </article>
  );
}
