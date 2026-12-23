import Link from "next/link";
import { nav } from "@/content/site";
import { MotionToggle } from "./MotionToggle";

/* Quiet close: a thin red line and the page links. */
export function SiteFooter() {
  return (
    <footer className="bg-night text-snow">
      <div aria-hidden="true" className="hairline" />
      <nav aria-label="Footer" className="wrap py-8">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-1">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex min-h-[44px] items-center text-sm text-snow/80 transition-colors duration-200 hover:text-snow"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex justify-center">
          <MotionToggle />
        </div>
      </nav>
    </footer>
  );
}
