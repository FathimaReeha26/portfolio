"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MotionToggle } from "./MotionToggle";
import { ScrollFx } from "./ScrollFx";
import { nav, site } from "@/content/site";

/* Poster top line: name on the left, email on the right, and one menu
   button that opens the page links at every screen size. */
export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-night">
      <nav aria-label="Primary" className="relative">
        <div className="wrap flex items-center gap-4 py-2 text-sm text-snow">
          <Link href="/" className="flex min-h-[44px] items-center uppercase">
            {site.name}
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="ml-auto hidden min-h-[44px] items-center underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-ember sm:flex"
          >
            {site.email}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="-mr-3 ml-auto flex min-h-[44px] min-w-[44px] items-center justify-center text-snow transition-colors duration-200 hover:text-ember sm:ml-0"
          >
            {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
        <ScrollFx />

        {open && (
          <div id="site-menu" className="menu-in absolute inset-x-0 top-full border-b border-line bg-night px-6 pt-4 pb-8 sm:px-[5vw]">
            <ul className="flex flex-col items-center gap-1">
              {nav.map((item, index) => (
                <li key={item.href} className="menu-item" style={{ animationDelay: `${60 + index * 45}ms` }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[48px] items-center font-display text-2xl text-snow uppercase transition-colors duration-200 hover:text-ember"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="menu-item pt-4" style={{ animationDelay: "340ms" }}>
                <a
                  href={site.cvHref}
                  download="Fathima_Reeha_CV.pdf"
                  className="flex min-h-[48px] items-center rounded-md bg-crimson px-6 text-md font-semibold text-snow transition-colors duration-200 hover:bg-crimson-deep"
                >
                  Download CV
                </a>
              </li>
              <li className="menu-item" style={{ animationDelay: "385ms" }}>
                <MotionToggle />
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
