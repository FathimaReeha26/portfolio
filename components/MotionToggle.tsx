"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { MOTION_EVENT, MOTION_KEY } from "@/lib/motion";

/* Site-wide pause switch for everything that moves on its own. */
export function MotionToggle() {
  const [off, setOff] = useState(false);

  useEffect(() => {
    const read = () => setOff(document.documentElement.classList.contains("motion-off"));
    read();
    window.addEventListener(MOTION_EVENT, read);
    return () => window.removeEventListener(MOTION_EVENT, read);
  }, []);

  function toggle() {
    const next = document.documentElement.classList.toggle("motion-off");
    try {
      window.localStorage.setItem(MOTION_KEY, next ? "off" : "on");
    } catch {
      /* Private mode: the choice lasts for this page only. */
    }
    window.dispatchEvent(new Event(MOTION_EVENT));
  }

  const Icon = off ? Play : Pause;
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-[44px] items-center gap-2 text-sm text-snow/80 underline-offset-4 transition-colors duration-200 hover:text-snow hover:underline motion-reduce:hidden"
    >
      <Icon aria-hidden="true" size={14} />
      {off ? "Play animations" : "Pause animations"}
    </button>
  );
}
