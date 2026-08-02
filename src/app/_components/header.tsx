"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Expertise", href: "/expertise" },
  { label: "Approach", href: "/approach" },
  { label: "Why us", href: "/why-globoscience" },
  { label: "Global", href: "/global-network" },
];

function BrandMark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={onDark ? "inline-flex bg-[#f7f3f5] px-3 py-2" : "inline-flex"}>
      <Image
        src="/assets/glob-logo.png"
        alt="GloboScience"
        width={2560}
        height={492}
        priority
        className="h-auto w-[168px] sm:w-[188px]"
      />
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#131443]/10 bg-[#f7f3f5]/95 py-3 backdrop-blur-xl">
        <div className="shell flex items-center justify-between">
          <Link href="/" aria-label="GloboScience home">
            <BrandMark />
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <Link
                  key={label}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[0.7rem] font-semibold tracking-[0.055em] transition-colors ${
                    active
                      ? "text-brand"
                      : "text-[#131443]/58 hover:text-[#131443]"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <Link href="/contact" className="btn-primary !min-h-11">
              Strategic briefing
              <span aria-hidden="true">↗</span>
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-[#131443]/18 xl:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span className="h-px w-5 bg-[#131443]" />
            <span className="h-px w-5 bg-[#131443]" />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[70] bg-ink transition-all duration-500 xl:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="hairline-grid absolute inset-0 opacity-50" />
        <div className="shell relative flex h-full flex-col py-6">
          <div className="flex items-center justify-between">
            <BrandMark onDark />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center border border-white/18 text-2xl font-light text-white"
              aria-label="Close menu"
            >
              ×
            </button>
          </div>
          <nav className="my-auto flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map(({ label, href }, index) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="display-serif border-b border-white/10 py-3 text-[clamp(2.2rem,10vw,4.4rem)] leading-none text-white"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="mr-4 align-top font-body text-[0.55rem] tracking-[0.2em] text-brand">0{index + 1}</span>
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="btn-primary btn-on-dark w-full">
            Begin a strategic briefing
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </>
  );
}
