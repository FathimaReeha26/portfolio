"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ComponentProps } from "react";

const RETRIES = 3;

/* Browsers never retry a picture that failed to load, so one dropped
   request would leave a broken icon until the page is reloaded. This
   asks again a few times, waiting longer each time. Failures from
   before React took over reach onError too: next/image replays them. */
export function ArtImage({ src, alt, ...props }: Omit<ComponentProps<typeof Image>, "src"> & { src: string }) {
  const timer = useRef<number | undefined>(undefined);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function retry() {
    if (attempt >= RETRIES) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAttempt(attempt + 1), 600 * (attempt + 1));
  }

  return <Image {...props} alt={alt} src={attempt ? `${src}?retry=${attempt}` : src} onError={retry} />;
}
