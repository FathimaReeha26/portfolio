/* One answer to "may this move?": the system setting or the site's own
   pause switch. The switch is a class on <html>, set before first paint
   by the script in app/layout.tsx. */
export const MOTION_KEY = "motion";
export const MOTION_EVENT = "motion:change";

export function motionOff(): boolean {
  return (
    document.documentElement.classList.contains("motion-off") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
