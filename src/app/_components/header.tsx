"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Evidence", href: "#why" },
  { label: "Global", href: "#locations" },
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = NAV_ITEMS
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(`#${entry.target.id}`)),
      { rootMargin: "-42% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#131443]/10 bg-[#f7f3f5]/95 py-3 backdrop-blur-xl">
        <div className="shell flex items-center justify-between">
          <a href="#" aria-label="GloboScience home">
            <BrandMark />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map(({ label, href }) => {
              const active = activeSection === href;
              return (
                <a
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
                </a>
              );
            })}
            <a href="#contact" className="btn-primary !min-h-11">
              Strategic briefing
              <span aria-hidden="true">↗</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-[#131443]/18 lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span className="h-px w-5 bg-[#131443]" />
            <span className="h-px w-5 bg-[#131443]" />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[70] bg-ink transition-all duration-500 lg:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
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
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="display-serif border-b border-white/10 py-5 text-[clamp(2.7rem,13vw,5rem)] leading-none text-white"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="mr-4 align-top font-body text-[0.55rem] tracking-[0.2em] text-brand">0{index + 1}</span>
                {label}
              </a>
            ))}
          </nav>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary btn-on-dark w-full">
            Begin a strategic briefing
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </>
  );
}
