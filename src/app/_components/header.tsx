"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Evidence", href: "#why" },
  { label: "Global", href: "#locations" },
];

function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <circle cx="15" cy="15" r="13" fill="none" stroke="#f0444c" strokeWidth="1" />
        <circle cx="15" cy="15" r="4" fill="#f0444c" />
        <path d="M15 2v9M15 19v9M2 15h9M19 15h9" stroke="#f0444c" strokeWidth="1" />
      </svg>
      <span className={`text-sm font-extrabold tracking-[-0.03em] ${dark ? "text-text-primary" : "text-white"}`}>
        GLOBO<span className="font-medium opacity-55">SCIENCE</span>
      </span>
    </span>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "glass-nav py-3" : "py-6"}`}>
        <div className="shell flex items-center justify-between">
          <a href="#" aria-label="GloboScience home">
            <BrandMark dark={scrolled} />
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
                      : scrolled
                        ? "text-text-primary/55 hover:text-text-primary"
                        : "text-white/48 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              );
            })}
            <a href="#contact" className={`btn-primary !min-h-11 ${scrolled ? "" : "btn-on-dark"}`}>
              Strategic briefing
              <span aria-hidden="true">↗</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={`flex h-11 w-11 flex-col items-center justify-center gap-[5px] border lg:hidden ${
              scrolled ? "border-ink/15" : "border-white/18"
            }`}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span className={`h-px w-5 ${scrolled ? "bg-ink" : "bg-white"}`} />
            <span className={`h-px w-5 ${scrolled ? "bg-ink" : "bg-white"}`} />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[70] bg-ink transition-all duration-500 lg:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="hairline-grid absolute inset-0 opacity-50" />
        <div className="shell relative flex h-full flex-col py-6">
          <div className="flex items-center justify-between">
            <BrandMark />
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
