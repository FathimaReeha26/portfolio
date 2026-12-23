"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { markIntroReadyAsync } from "@/lib/introBus";
import { motionOff } from "@/lib/motion";
import { BladeGlyph } from "./BladeText";

gsap.registerPlugin(useGSAP);

/* Boot intro, about 3.8 seconds. Code streams past, the name slams
   together from two cut halves, then one slash splits the screen open
   onto the hero.

   The screen is two plates that share a diagonal edge and hold the same
   content, so when they part the name is cut in two. A crimson pair sits
   behind and follows a beat later. */
const NAME = "Reehh";

/* Real, valid lines only. */
const CODE = [
  "def fact(n): return 1 if n <= 1 else n * fact(n - 1)",
  "SELECT name, risk FROM patients ORDER BY risk DESC;",
  "faces = cascade.detectMultiScale(gray, 1.1, 5)",
  "for (int i = 0; i < n; i++) sum += a[i];",
  "model.fit(X_train, y_train)",
  "digitalWrite(LED_BUILTIN, HIGH);",
  "gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)",
  "Map<String, Integer> seats = new HashMap<>();",
];
const ROWS = 9;

const TOP = "[clip-path:polygon(0_0,100%_0,100%_38.2%,0_62.2%)]";
const BOTTOM = "[clip-path:polygon(0_62%,100%_38%,100%_100%,0_100%)]";

function PlateContent() {
  return (
    <>
      <div data-code className="absolute -inset-x-[20%] inset-y-0 flex flex-col justify-around font-mono text-sm whitespace-nowrap text-snow/20 sm:text-md">
        {Array.from({ length: ROWS }, (_, row) => (
          <p key={row} data-row>
            {[0, 1, 2, 3, 4].map((n) => (
              <span key={n} className={`mr-16 ${(row + n) % 4 === 0 ? "text-ember/45" : ""}`}>
                {CODE[(row * 3 + n) % CODE.length]}
              </span>
            ))}
          </p>
        ))}
      </div>
      <div className="absolute inset-0 bg-radial from-night from-25% to-transparent to-75%" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div data-name className="flex flex-col items-center">
          <div className="flex gap-[0.2em] text-[clamp(4.5rem,23vw,15rem)] leading-none text-blood">
            {NAME.split("").map((letter, index) => (
              <span key={index} data-letter className="relative block">
                <span data-half="top" className="block [clip-path:inset(0_-2%_49.500%_-2%)]">
                  <BladeGlyph letter={letter} />
                </span>
                <span data-half="bottom" className="absolute inset-0 block [clip-path:inset(50%_-2%_0_-2%)]">
                  <BladeGlyph letter={letter} />
                </span>
              </span>
            ))}
          </div>
          <span data-rule className="mt-6 block h-0.5 w-full bg-crimson" />
          <span data-full className="mt-4 font-caps text-md tracking-[0.3em] text-snow uppercase sm:text-lg">
            {site.name}
          </span>
        </div>
      </div>
    </>
  );
}

export function IntroScreen() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finished = useRef(false);

  function teardown() {
    if (finished.current) return;
    finished.current = true;
    document.body.style.overflow = "";
    markIntroReadyAsync();
    const main = document.getElementById("main-content");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
    setGone(true);
  }

  function skip() {
    const timeline = timelineRef.current;
    if (timeline?.isActive()) timeline.timeScale(4);
    else teardown();
  }

  /* Lock page scroll while the intro owns the screen. */
  useEffect(() => {
    if (gone) return;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") skip();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [gone]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || finished.current) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ onComplete: teardown });
      timelineRef.current = tl;

      /* Static take: the finished name, one short fade. */
      if (motionOff()) {
        tl.to(root, { autoAlpha: 0, duration: 0.3 }, 1.2);
        return;
      }

      const plates = q("[data-plate]");
      const front = { ease: "power4.inOut", duration: 0.85 };

      tl.fromTo(q("[data-code]"), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0);
      plates.forEach((plate) => {
        plate.querySelectorAll("[data-row]").forEach((row, index) => {
          const way = index % 2 ? 1 : -1;
          tl.fromTo(row, { x: -way * 120 }, { x: way * 160, duration: 3.6, ease: "none" }, 0);
        });
        /* Each letter arrives as two halves from opposite sides, flashes
           white where they meet, and cools to red. */
        plate.querySelectorAll("[data-letter]").forEach((letter, index) => {
          const at = 0.25 + index * 0.12;
          const [top, bottom] = Array.from(letter.children);
          tl.fromTo(top, { xPercent: -260, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, at);
          tl.fromTo(bottom, { xPercent: 260, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, at);
          tl.fromTo(letter, { color: "#f7f3f2" }, { color: "#cc190b", duration: 0.7, ease: "power2.in" }, at + 0.1);
        });
      });
      tl.fromTo(q("[data-name]"), { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" }, 0.2);
      tl.fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power4.inOut" }, 0.95);
      tl.fromTo(
        q("[data-full]"),
        { opacity: 0, clipPath: "inset(0% 50% 0% 50%)" },
        { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.out" },
        1.25
      );

      /* The slash, a small slip along the cut, then the plates part. */
      tl.to(q("[data-skip]"), { autoAlpha: 0, duration: 0.2 }, 2.4);
      tl.fromTo(q("[data-slash]"), { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, duration: 0.24, ease: "power3.in" }, 2.45);
      tl.to(q("[data-plate=top]"), { x: 16, y: -5, duration: 0.14, ease: "power4.out" }, 2.69);
      tl.to(q("[data-plate=bottom]"), { x: -16, y: 5, duration: 0.14, ease: "power4.out" }, 2.69);
      tl.to(q("[data-slash]"), { opacity: 0, duration: 0.25 }, 2.85);
      tl.call(() => { document.body.style.overflow = ""; }, undefined, 2.85);
      tl.to(q("[data-plate=top]"), { yPercent: -66, ...front }, 2.92);
      tl.to(q("[data-plate=bottom]"), { yPercent: 66, ...front }, 2.92);
      tl.to(q("[data-back=top]"), { yPercent: -66, ...front }, 3.06);
      tl.to(q("[data-back=bottom]"), { yPercent: 66, ...front }, 3.06);
      tl.call(markIntroReadyAsync, undefined, 3.3);
    },
    { scope: rootRef }
  );

  if (gone) return null;

  return (
    <section
      ref={rootRef}
      id="folio-intro"
      aria-label="Site introduction"
      onClick={skip}
      className="invisible fixed inset-0 z-[100] cursor-pointer overflow-hidden"
    >
      <p className="sr-only">{NAME}</p>
      <div aria-hidden="true" className="absolute inset-0">
        <div data-back="top" className={`absolute inset-0 bg-crimson ${TOP}`} />
        <div data-back="bottom" className={`absolute inset-0 bg-crimson ${BOTTOM}`} />
        <div data-plate="top" className={`absolute -inset-x-8 inset-y-0 bg-night ${TOP}`}>
          <PlateContent />
        </div>
        <div data-plate="bottom" className={`absolute -inset-x-8 inset-y-0 bg-night ${BOTTOM}`}>
          <PlateContent />
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            data-slash
            d="M0 62L100 38"
            pathLength={1}
            strokeDasharray="1"
            strokeWidth="0.6"
            stroke="var(--snow)"
            opacity="0"
          />
        </svg>
      </div>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          skip();
        }}
        data-skip="true"
        className="absolute right-5 bottom-5 min-h-[44px] rounded-md border border-line bg-night px-4 py-2 text-sm text-snow/80 transition-colors duration-200 hover:border-ember hover:text-ember"
      >
        Skip intro
      </button>
    </section>
  );
}
