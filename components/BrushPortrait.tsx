import Image from "next/image";
import type { ReactNode } from "react";

/* Red brushed disc with a cut-out figure standing in it. Pass the
   picture as children, about 92% of the disc's height; Reveal paints
   the disc and lifts the figure. */
export function BrushPortrait({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`fit-screen relative mx-auto aspect-square w-full ${className}`}>
      <Image
        src="/art/brush-disc.svg"
        width={500}
        height={500}
        alt=""
        data-disc
        data-turn="14"
        className="disc-sweep absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-[10.8%] overflow-hidden rounded-full">
        <div data-figure className="absolute inset-0 flex items-end justify-center">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-night/80 to-transparent"
        />
      </div>
    </div>
  );
}
