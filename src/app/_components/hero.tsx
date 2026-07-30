"use client";

import { motion, useReducedMotion } from "motion/react";
import MolecularOrb from "./molecular-orb";

const METRICS = [
  { value: "10", label: "fastest FDA approvals" },
  { value: "100+", label: "markets reached" },
  { value: "07", label: "global offices" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 34,
      filter: reduceMotion ? "none" : "blur(8px)",
    },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  return (
    <section className="grain relative min-h-[100svh] overflow-hidden bg-ink text-white">
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_42%,rgba(240,68,76,0.16),transparent_29%),radial-gradient(circle_at_16%_110%,rgba(199,173,131,0.13),transparent_35%)]" />
      <div className="pointer-events-none absolute left-[7%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

      <div className="shell relative z-10 grid min-h-[100svh] items-center gap-10 pb-10 pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:pb-8">
        <div className="relative z-10 max-w-[760px]">
          <motion.div
            {...reveal}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-brand" />
            <p className="m-0 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-white/52">
              Regulatory intelligence · Global execution
            </p>
          </motion.div>

          <motion.h1
            {...reveal}
            transition={{ duration: 1.1, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="display-serif mb-8 max-w-[11ch] text-[clamp(4rem,8.2vw,8.3rem)] leading-[0.82] text-[#f1efe7]"
          >
            Science becomes <em className="font-normal text-brand">direction.</em>
          </motion.h1>

          <motion.p
            {...reveal}
            transition={{ duration: 0.9, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-[590px] text-[clamp(1rem,1.35vw,1.15rem)] leading-[1.75] text-white/58"
          >
            We architect regulatory pathways for therapies that have no precedent,
            turning scientific complexity into decisive global progress.
          </motion.p>

          <motion.div
            {...reveal}
            transition={{ duration: 0.9, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary magnetic-btn">
              Begin a strategic briefing
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#expertise"
              className="inline-flex min-h-14 items-center gap-3 px-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/64 transition-colors hover:text-white"
            >
              Explore our intelligence
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/18">↓</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden min-h-[620px] items-center justify-center lg:flex"
        >
          <div className="absolute h-[540px] w-[540px] rounded-full border border-white/[0.07]" />
          <div className="absolute h-[430px] w-[430px] rounded-full border border-dashed border-brand/20" />
          <div className="absolute left-2 top-[18%] font-mono text-[0.56rem] uppercase leading-[1.7] tracking-[0.18em] text-white/28">
            Signal / 01<br />
            Pathway active<br />
            42.3601° N
          </div>
          <MolecularOrb />
          <div className="absolute bottom-[13%] right-2 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            <span className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-white/52">
              Global network online
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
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
            <span className="display-serif text-3xl text-mineral">{metric.value}</span>
            <span className="max-w-[120px] text-[0.58rem] font-bold uppercase leading-[1.45] tracking-[0.16em] text-white/38">
              {metric.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
