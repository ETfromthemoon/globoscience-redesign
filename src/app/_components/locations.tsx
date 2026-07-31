"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LOCATIONS } from "./locations-data";
import WireframeGlobe from "./wireframe-globe";

export default function Locations() {
  const reduceMotion = useReducedMotion();
  const headerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [slideKey, setSlideKey] = useState(0);

  const isPaused = !autoPlay || isHovering || Boolean(reduceMotion);

  const advance = useCallback(() => {
    setSlideKey((key) => key + 1);
    setActive((current) => (current + 1) % LOCATIONS.length);
  }, []);

  function selectOffice(index: number) {
    setAutoPlay(false);
    setSlideKey((key) => key + 1);
    setActive(index);
  }

  function showPrevious() {
    setAutoPlay(false);
    setSlideKey((key) => key + 1);
    setActive((current) => (current - 1 + LOCATIONS.length) % LOCATIONS.length);
  }

  function showNext() {
    setAutoPlay(false);
    advance();
  }

  useEffect(() => {
    LOCATIONS.forEach((location) => {
      const image = new Image();
      image.src = location.photo;
    });
  }, []);

  useEffect(() => {
    const element = headerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(advance, 5000);
    return () => window.clearInterval(interval);
  }, [advance, isPaused]);

  const location = LOCATIONS[active];
  const phoneHref = `tel:${location.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section
      id="locations"
      className="section-pad relative scroll-mt-[68px] overflow-hidden bg-ink text-white"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-55" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_26%_58%,rgba(239,77,72,0.12),transparent_34%),radial-gradient(circle_at_82%_42%,rgba(199,173,131,0.055),transparent_28%)]" />

      <div className="shell relative z-10">
        <div
          ref={headerRef}
          className="scroll-reveal mb-14 grid items-end gap-8 border-b border-white/10 pb-10 text-left lg:mb-16 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <span className="eyebrow mb-6">Global Presence</span>
            <h2 className="display-serif mb-0 max-w-[13ch] text-[clamp(3.4rem,6vw,6.5rem)] leading-[0.88] text-[#f1efe7]">
              Expertise without{" "}
              <em className="font-normal text-brand">borders.</em>
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="mb-6 max-w-[490px] text-base leading-[1.8] text-white/58">
              Seven offices, four continents and regulatory experience extending
              across more than 100 markets.
            </p>
            <div className="flex items-baseline gap-4 border-l border-brand pl-5">
              <span className="display-serif text-5xl text-mineral">100+</span>
              <span className="technical-label max-w-[120px] leading-[1.45] text-white/38">
                countries served
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-hidden border border-white/10 bg-[#091713]/92 shadow-[0_34px_100px_rgba(0,0,0,0.32)]">
          <div className="grid lg:grid-cols-[1.38fr_1fr]">
            <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden border-b border-white/10 px-4 py-12 sm:min-h-[580px] lg:min-h-[650px] lg:border-b-0 lg:border-r lg:px-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,77,72,0.105),rgba(239,77,72,0.025)_37%,transparent_67%)]" />
              <div className="pointer-events-none absolute left-8 top-8 z-10">
                <p className="technical-label mb-2 text-white/34">Active network</p>
                <p className="m-0 text-xs tracking-[0.08em] text-brand">
                  Boston HQ → {location.city}
                </p>
              </div>

              <div className="relative flex items-center justify-center">
                <motion.div
                  className="pointer-events-none absolute h-[min(94vw,540px)] w-[min(94vw,540px)] rounded-full border border-brand/10 sm:h-[540px] sm:w-[540px]"
                  animate={reduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                >
                  <span className="absolute left-1/2 top-[-3px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_16px_rgba(239,77,72,0.9)]" />
                </motion.div>
                <motion.div
                  className="pointer-events-none absolute h-[min(76vw,440px)] w-[min(96vw,560px)] rounded-[50%] border border-mineral/10 sm:h-[440px] sm:w-[560px]"
                  animate={reduceMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
                >
                  <span className="absolute right-[12%] top-[8%] h-1 w-1 rounded-full bg-mineral shadow-[0_0_12px_rgba(199,173,131,0.7)]" />
                </motion.div>

                <WireframeGlobe locations={LOCATIONS} activeIndex={active} />
              </div>

              <div className="pointer-events-none absolute bottom-8 left-8 right-8 flex items-end justify-between">
                <p className="technical-label m-0 text-white/28">
                  Regulatory network / live routing
                </p>
                <p className="display-serif m-0 text-2xl text-white/44">
                  {String(active + 1).padStart(2, "0")}
                </p>
              </div>
            </div>

            <div className="flex min-h-[590px] flex-col bg-[#0b1513] lg:min-h-[650px]">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8">
                <div>
                  <p className="technical-label mb-1 text-white/30">Global office</p>
                  <p className="m-0 text-xs tracking-[0.08em] text-white/62">
                    {String(active + 1).padStart(2, "0")} /{" "}
                    {String(LOCATIONS.length).padStart(2, "0")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAutoPlay((playing) => !playing)}
                  className="editorial-link text-white/48 transition-colors hover:text-white"
                  aria-label={autoPlay ? "Pause office rotation" : "Resume office rotation"}
                >
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      autoPlay ? "bg-brand" : "border border-white/40"
                    }`}
                  />
                  {autoPlay ? "Pause" : "Resume"}
                </button>
              </div>

              <div className="h-[3px] overflow-hidden bg-white/[0.055]">
                <span
                  key={`${slideKey}-${isPaused}`}
                  className={`location-progress block h-full origin-left bg-brand ${
                    isPaused ? "is-paused" : ""
                  }`}
                />
              </div>

              <div
                key={`${slideKey}-photo`}
                className="location-slide-enter group relative h-[190px] overflow-hidden border-b border-white/10 sm:h-[220px]"
              >
                <div
                  className="absolute inset-0 scale-[1.02] bg-cover bg-center transition-transform duration-[2s] group-hover:scale-[1.07]"
                  style={{ backgroundImage: `url(${location.photo})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#081411]/88 via-[#081411]/42 to-[#081411]/15" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1513] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 sm:left-8">
                  <p className="technical-label mb-2 text-brand">{location.region}</p>
                  <p className="m-0 text-xs tracking-[0.06em] text-white/45">
                    {location.lat.toFixed(2)}° / {location.lng.toFixed(2)}°
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between px-6 py-8 sm:px-8 sm:py-10">
                <div key={`${slideKey}-info`} className="location-info-reveal">
                  <h3 className="display-serif mb-6 text-[clamp(3.5rem,5vw,5.4rem)] leading-[0.82] text-[#f1efe7]">
                    {location.city}
                  </h3>
                  <p className="mb-5 max-w-[430px] text-sm leading-[1.8] text-white/56">
                    {location.addr}
                  </p>
                  <a
                    href={phoneHref}
                    className="inline-flex border-b border-brand/40 pb-1 text-sm font-semibold tracking-[0.05em] text-brand transition-colors hover:text-brand-hover"
                  >
                    {location.phone}
                  </a>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <p className="technical-label m-0 text-white/28">
                    Select an office below
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={showPrevious}
                      className="flex h-11 w-11 items-center justify-center border border-white/14 text-white/55 transition-colors hover:border-brand hover:text-brand"
                      aria-label="Previous office"
                    >
                      <span aria-hidden="true">←</span>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      className="flex h-11 w-11 items-center justify-center border border-white/14 text-white/55 transition-colors hover:border-brand hover:text-brand"
                      aria-label="Next office"
                    >
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <nav
            className="office-rail flex snap-x overflow-x-auto border-t border-white/10 lg:grid lg:grid-cols-7"
            aria-label="Global offices"
          >
            {LOCATIONS.map((office, index) => (
              <button
                key={office.city}
                type="button"
                onClick={() => selectOffice(index)}
                className={`relative min-w-[145px] snap-start border-r border-white/10 px-5 py-5 text-left transition-colors last:border-r-0 lg:min-w-0 ${
                  index === active
                    ? "bg-white/[0.065] text-white"
                    : "text-white/38 hover:bg-white/[0.03] hover:text-white/72"
                }`}
                aria-current={index === active ? "true" : undefined}
              >
                <span
                  className={`absolute left-0 right-0 top-0 h-[2px] origin-left bg-brand transition-transform duration-500 ${
                    index === active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <span className="mb-2 block text-[0.56rem] tracking-[0.1em] text-brand/65">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="block text-xs font-semibold tracking-[0.02em]">
                  {office.city}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
