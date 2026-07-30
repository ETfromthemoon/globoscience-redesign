"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import MolecularOrb from "./molecular-orb";
import RegulatoryIntro from "./regulatory-intro";

const METRICS = [
  { value: "10", label: "fastest FDA approvals" },
  { value: "100+", label: "markets reached" },
  { value: "07", label: "global offices" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [introActive, setIntroActive] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const shouldShowIntro = introActive && !reduceMotion;
  const isHeroRevealed = heroRevealed || Boolean(reduceMotion);

  const revealHero = useCallback(() => setHeroRevealed(true), []);
  const completeIntro = useCallback(() => setIntroActive(false), []);

  useEffect(() => {
    document.body.style.overflow = shouldShowIntro ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [shouldShowIntro]);

  const reveal = {
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 34,
      filter: reduceMotion ? "none" : "blur(8px)",
    },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  return (
    <>
      <AnimatePresence>
        {shouldShowIntro ? (
          <RegulatoryIntro onReveal={revealHero} onComplete={completeIntro} />
        ) : null}
      </AnimatePresence>

      <section className="grain relative min-h-[100svh] overflow-hidden bg-ink text-white">
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-55" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_42%,rgba(240,68,76,0.12),transparent_28%),radial-gradient(circle_at_16%_110%,rgba(199,173,131,0.1),transparent_35%)]" />
        <div className="pointer-events-none absolute left-[7%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

        <div className="shell relative z-10 grid min-h-[100svh] items-center gap-10 pb-10 pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:pb-8">
          <div className="relative z-10 max-w-[760px]">
          <motion.div
            {...reveal}
            animate={isHeroRevealed ? reveal.animate : reveal.initial}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-brand" />
            <p className="technical-label m-0 text-white/52">
              Regulatory intelligence · Global execution
            </p>
          </motion.div>

          <motion.h1
            {...reveal}
            animate={isHeroRevealed ? reveal.animate : reveal.initial}
            transition={{ duration: 1.1, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="display-serif mb-8 max-w-[11ch] text-[clamp(4rem,8.2vw,8.3rem)] leading-[0.82] text-[#f1efe7]"
          >
            Science becomes <em className="font-normal text-brand">direction.</em>
          </motion.h1>

          <motion.p
            {...reveal}
            animate={isHeroRevealed ? reveal.animate : reveal.initial}
            transition={{ duration: 0.9, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-[590px] text-[clamp(1rem,1.35vw,1.15rem)] leading-[1.75] text-white/58"
          >
            We architect regulatory pathways for therapies that have no precedent,
            turning scientific complexity into decisive global progress.
          </motion.p>

          <motion.div
            {...reveal}
            animate={isHeroRevealed ? reveal.animate : reveal.initial}
            transition={{ duration: 0.9, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary btn-on-dark magnetic-btn">
              Begin a strategic briefing
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#expertise"
              className="editorial-link text-white/64 transition-colors hover:text-white"
            >
              Explore our intelligence
              <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.88 }}
          animate={isHeroRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: reduceMotion ? 1 : 0.88 }}
          transition={{ duration: 1.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden min-h-[620px] items-center justify-center lg:flex"
        >
          <div className="absolute h-[540px] w-[540px] rounded-full border border-white/[0.07]" />
          <div className="absolute h-[430px] w-[430px] rounded-full border border-dashed border-brand/20" />
          <div className="technical-label absolute left-2 top-[18%] font-mono leading-[1.7] text-white/28">
            Signal / 01<br />
            Pathway active<br />
            42.3601° N
          </div>
          <MolecularOrb />
          <div className="absolute bottom-[13%] right-2 border-l border-brand pl-4">
            <span className="technical-label block text-white/52">Global network</span>
            <span className="mt-1 block text-[0.58rem] text-brand">Active / 07 offices</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHeroRevealed ? 1 : 0 }}
        transition={{ delay: 1.05, duration: 0.8 }}
        className="shell relative z-10 grid border-t border-white/10 sm:grid-cols-3"
      >
        {METRICS.map((metric, index) => (
          <div
            key={metric.label}
            className={`flex items-baseline gap-4 py-5 sm:px-6 ${
              index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""
            }`}
          >
            <span className="text-2xl font-semibold tracking-[-0.04em] text-mineral">{metric.value}</span>
            <span className="technical-label max-w-[130px] leading-[1.45] text-white/38">
              {metric.label}
            </span>
          </div>
        ))}
      </motion.div>
      </section>
    </>
  );
}
