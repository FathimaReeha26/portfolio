"use client";

import { useEffect, useRef } from "react";
import { onIntroReady } from "@/lib/introBus";
import { MOTION_EVENT, motionOff } from "@/lib/motion";

/* Sparks rising behind the hero portrait. Decorative canvas: it runs
   only while on screen and stops with the motion switch. */
export function Embers({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const pen = canvas?.getContext("2d");
    if (!canvas || !pen) return;
    let frame = 0;
    let visible = false;
    let ready = false;
    let last = 0;
    let width = 0;
    let height = 0;

    const spark = (anywhere: boolean) => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 8,
      r: 0.6 + Math.random() * 1.9,
      up: 18 + Math.random() * 46,
      sway: Math.random() * 6.28,
      life: 0.35 + Math.random() * 0.65,
    });
    let sparks: ReturnType<typeof spark>[] = [];

    function size() {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = width * scale;
      canvas!.height = height * scale;
      pen!.setTransform(scale, 0, 0, scale, 0, 0);
      sparks = Array.from({ length: Math.min(70, Math.round(width / 16)) }, () => spark(true));
    }

    function draw(now: number) {
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      pen!.clearRect(0, 0, width, height);
      sparks.forEach((s, index) => {
        s.y -= s.up * step;
        s.x += Math.sin(now / 900 + s.sway) * 10 * step;
        if (s.y < -8) sparks[index] = spark(false);
        const fade = Math.max(0, Math.min(1, s.y / (height * 0.5)));
        pen!.globalAlpha = s.life * fade * (0.7 + 0.3 * Math.sin(now / 160 + s.sway));
        pen!.fillStyle = index % 3 ? "#ff3b2f" : "#f7f3f2";
        pen!.beginPath();
        pen!.arc(s.x, s.y, s.r, 0, 6.29);
        pen!.fill();
      });
      frame = requestAnimationFrame(draw);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (motionOff()) pen!.clearRect(0, 0, width, height);
      else if (visible && ready) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    }

    size();
    const resize = new ResizeObserver(size);
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    seen.observe(canvas);
    const off = onIntroReady(() => {
      ready = true;
      update();
    });
    window.addEventListener(MOTION_EVENT, update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      off();
      window.removeEventListener(MOTION_EVENT, update);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
