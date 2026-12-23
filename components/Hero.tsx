"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import { onIntroReady } from "@/lib/introBus";
import { site } from "@/content/site";
import { BladeGlyph, BladeText } from "./BladeText";

gsap.registerPlugin(useGSAP);

/* Poster hero. The title and name rise inside overflow masks once the
   intro finishes (immediately when the intro is skipped); everything
   is statically readable without JavaScript or motion. */
export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      /* Park the hero hidden from mount — not at handoff — so the
         overlay fade never reveals a static frame that then blinks
         into the animation. No-JS users never run this. */
      gsap.set(".folio-hero-line", { yPercent: 112 });
      gsap.set(".folio-hero-fade", { opacity: 0, y: 12 });
      const remove = onIntroReady(() => {
        /* Element refs, not selector strings: a bare string here
           resolves outside the gsap.context scope and matches zero
           targets, silently killing the reveal. Released at the
           intro's veil-end so the whole glide is visible; power3.out
           keeps real travel in the second half (expo finishes hidden
           behind the veil and the page then "snaps"). */
        const root = rootRef.current;
        const lines = root
          ? Array.from(root.querySelectorAll(".folio-hero-line"))
          : [];
        const fades = root
          ? Array.from(root.querySelectorAll(".folio-hero-fade"))
          : [];
        gsap.to(lines, {
          yPercent: 0,
          duration: 0.85,
          ease: "power3.out",
        });
        gsap.to(fades, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power1.out",
          stagger: 0.08,
          delay: 0.1,
        });
      });
      return () => remove();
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
        <div aria-hidden="true" className="mx-auto w-[calc(74*var(--u))] overflow-hidden">
          <div className="folio-hero-line flex justify-between text-[calc(10*var(--u))] text-blood">
            {"PORTFOLIO".split("").map((letter, index) => (
              <BladeGlyph key={index} letter={letter} />
            ))}
          </div>
        </div>
        <div className="band mt-[calc(5.6*var(--u))] h-[calc(30.7*var(--u))]" />
        <Image
          src={hero.src}
          width={hero.width}
          height={hero.height}
          alt={`Portrait of ${site.shortName}`}
          loading="eager"
          fetchPriority="high"
          className="folio-hero-fade pointer-events-none absolute bottom-0 left-1/2 h-[calc(41*var(--u))] w-auto max-w-none -translate-x-1/2"
        />
      </div>

      <div className="flex flex-col items-center px-6 pt-[calc(3*var(--u))] text-center">
        <div aria-hidden="true" className="w-full max-w-[calc(68*var(--u))] overflow-hidden">
          <div className="folio-hero-line text-snow">
            <BladeText text={site.role} className="w-full" />
          </div>
        </div>
        <div className="folio-hero-fade mt-[calc(3.5*var(--u))] flex max-w-2xl flex-col gap-3 text-balance text-snow">
          <p className="font-caps text-lg leading-snug sm:text-xl">{site.heroLine}</p>
          <p className="text-sm text-snow/85 sm:text-md">{site.supportingLine}</p>
        </div>
      </div>
    </section>
  );
}
