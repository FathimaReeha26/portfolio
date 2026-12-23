"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { onIntroReady } from "@/lib/introBus";
import { motionOff } from "@/lib/motion";
import { site } from "@/content/site";
import { BladeGlyph, BladeText } from "./BladeText";
import { Embers } from "./Embers";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* Poster hero. When the intro opens, the band wipes out from the middle,
   she rises out of it, and the lettering drops in letter by letter.
   After that the layers separate a little with the scroll and the mouse.
   Each layer has its own wrapper per effect, so they never fight over
   one transform. Readable without JavaScript or motion. */
export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const root = rootRef.current;
      if (!root || !contextSafe || motionOff()) return;
      const q = gsap.utils.selector(root);
      const title = q("[data-title] svg");
      const role = q("[data-role] path");
      const band = q("[data-band]");
      const figure = q("[data-figure]");
      const fades = q(".folio-hero-fade");

      /* Parked from mount, so the intro never opens on a finished frame. */
      gsap.set(title, { yPercent: -115 });
      gsap.set(role, { y: 112 });
      gsap.set(band, { clipPath: "inset(0% 50% 0% 50%)" });
      gsap.set(figure, { yPercent: 102 });
      gsap.set(fades, { opacity: 0, y: 24 });

      const removers: Array<() => void> = [];
      const off = onIntroReady(
        contextSafe(() => {
          gsap
            .timeline()
            .to(band, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power4.inOut" }, 0)
            .to(title, { yPercent: 0, duration: 0.9, ease: "back.out(1.3)", stagger: { each: 0.05, from: "center" } }, 0.2)
            .to(figure, { yPercent: 0, duration: 1.1, ease: "power4.out" }, 0.4)
            .to(role, { y: 0, duration: 0.8, ease: "power4.out", stagger: 0.03 }, 0.7)
            .to(fades, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12 }, 1.1);

          gsap
            .timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.5 } })
            .to(q("[data-scroll=title]"), { yPercent: 55, ease: "none" }, 0)
            .to(q("[data-scroll=figure]"), { yPercent: 14, scale: 1.05, ease: "none" }, 0);

          if (!window.matchMedia("(pointer: fine)").matches) return;
          const layers = q("[data-depth]").map((el) => ({
            depth: Number(el.dataset.depth),
            to: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
          }));
          const onMove = (event: PointerEvent) => {
            if (motionOff()) return;
            const x = event.clientX / window.innerWidth - 0.5;
            layers.forEach((layer) => layer.to(x * layer.depth));
          };
          root.addEventListener("pointermove", onMove);
          removers.push(() => root.removeEventListener("pointermove", onMove));
        })
      );
      return () => {
        off();
        removers.forEach((remove) => remove());
      };
    },
    { scope: rootRef }
  );

  const { hero } = site.photos;

  return (
    <section ref={rootRef} aria-labelledby="hero-heading" className="poster">
      <h1 id="hero-heading" className="sr-only">
        {site.name}, {site.role}
      </h1>

      {/* Poster: spaced title, crimson band, and the portrait standing in
          the band with her head breaking into the title. */}
      <div className="relative pt-[calc(2.5*var(--u))]">
        <div aria-hidden="true" data-scroll="title" className="mx-auto w-[min(74vw,74rem)] max-sm:w-[calc(74*var(--u))]">
          <div data-depth="-26">
            <div
              data-title
              className="flex justify-between overflow-hidden text-[calc(10*var(--u))] text-blood"
            >
              {"PORTFOLIO".split("").map((letter, index) => (
                <BladeGlyph key={index} letter={letter} />
              ))}
            </div>
          </div>
        </div>
        <div data-band className="band relative mt-[calc(5.6*var(--u))] h-[calc(30.7*var(--u))]">
          <Embers className="absolute inset-0 h-full w-full" />
        </div>
        {/* Clipped at the foot of the band, so she can rise and sink. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[calc(41*var(--u))] overflow-hidden">
          <div data-scroll="figure" className="h-full origin-bottom">
            <div data-depth="22" className="flex h-full justify-center">
              <Image
                data-figure
                src={hero.src}
                width={hero.width}
                height={hero.height}
                alt={`Portrait of ${site.shortName}`}
                loading="eager"
                fetchPriority="high"
                className="h-full w-auto max-w-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center px-6 pt-[calc(3*var(--u))] text-center">
        <div aria-hidden="true" data-role className="w-full max-w-[calc(68*var(--u))] text-snow">
          <BladeText text={site.role} className="w-full" />
        </div>
        <div className="mt-[calc(3.5*var(--u))] flex max-w-2xl flex-col gap-3 text-balance text-snow">
          <p className="folio-hero-fade font-caps text-lg leading-snug sm:text-xl">{site.heroLine}</p>
          <p className="folio-hero-fade text-sm text-snow/85 sm:text-md">{site.supportingLine}</p>
        </div>
      </div>
    </section>
  );
}
