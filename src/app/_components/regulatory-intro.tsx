"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

interface RegulatoryIntroProps {
  onReveal: () => void;
  onComplete: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

function DesktopPathway() {
  const stages = [
    { x: 360, y: 510, label: "Strategy", delay: 1.62 },
    { x: 645, y: 354, label: "Clinical", delay: 2.08 },
    { x: 945, y: 454, label: "Submission", delay: 2.53 },
    { x: 1250, y: 270, label: "Approval", delay: 3.02 },
  ];

  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id="signal-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="route-gradient" x1="0" x2="1">
          <stop offset="0" stopColor="#c7ad83" />
          <stop offset="0.45" stopColor="#f0444c" />
          <stop offset="1" stopColor="#f7f4ec" />
        </linearGradient>
      </defs>

      <g fill="none" stroke="#f1efe7" strokeWidth="1" opacity="0.13">
        {[
          "M70 615 C260 230 430 720 680 330 S1050 180 1370 520",
          "M50 270 C330 690 515 115 760 590 S1110 720 1390 315",
          "M120 450 C340 110 560 520 790 230 S1130 610 1350 180",
          "M85 720 C350 500 450 805 780 550 S1090 100 1360 380",
        ].map((path, index) => (
          <motion.path
            key={path}
            d={path}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.2, 0.06] }}
            transition={{ duration: 1.75, delay: 0.18 + index * 0.12, ease: EASE }}
          />
        ))}
      </g>

      <motion.path
        d="M80 690 C190 640 260 595 360 510 C450 430 535 380 645 354 C755 328 845 385 945 454 C1050 525 1140 395 1250 270 C1300 214 1342 185 1390 160"
        fill="none"
        stroke="url(#route-gradient)"
        strokeWidth="2.2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.35, delay: 1.02, ease: [0.45, 0, 0.15, 1] }}
      />

      <motion.circle
        r="7"
        fill="#f0444c"
        filter="url(#signal-glow)"
        initial={{ offsetDistance: "0%", opacity: 0 }}
        animate={{ offsetDistance: "100%", opacity: [0, 1, 1] }}
        style={{
          offsetPath:
            'path("M80 690 C190 640 260 595 360 510 C450 430 535 380 645 354 C755 328 845 385 945 454 C1050 525 1140 395 1250 270 C1300 214 1342 185 1390 160")',
        }}
        transition={{ duration: 2.45, delay: 0.96, ease: [0.45, 0, 0.15, 1] }}
      />

      {stages.map((stage) => (
        <g key={stage.label}>
          <motion.line
            x1={stage.x}
            y1={stage.y - 17}
            x2={stage.x}
            y2={stage.y - 47}
            stroke="#c7ad83"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.65 }}
            transition={{ duration: 0.35, delay: stage.delay }}
          />
          <motion.circle
            cx={stage.x}
            cy={stage.y}
            r="4"
            fill="#07110f"
            stroke={stage.label === "Approval" ? "#f0444c" : "#c7ad83"}
            strokeWidth="2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: stage.delay, ease: EASE }}
          />
          <motion.text
            x={stage.x}
            y={stage.y - 58}
            fill={stage.label === "Approval" ? "#f0444c" : "#f1efe7"}
            fontSize="11"
            fontFamily="var(--font-manrope)"
            fontWeight="650"
            letterSpacing="1.6"
            textAnchor="middle"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 0.75, y: 0 }}
            transition={{ duration: 0.4, delay: stage.delay + 0.12 }}
          >
            {stage.label}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}

function MobilePathway() {
  const stages = [
    { x: 74, y: 638, label: "Strategy", delay: 1.35 },
    { x: 151, y: 500, label: "Clinical", delay: 1.82 },
    { x: 238, y: 357, label: "Submission", delay: 2.28 },
    { x: 326, y: 206, label: "Approval", delay: 2.76 },
  ];

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="mobile-signal-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="mobile-route-gradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#c7ad83" />
          <stop offset="0.5" stopColor="#f0444c" />
          <stop offset="1" stopColor="#f7f4ec" />
        </linearGradient>
      </defs>

      <g fill="none" stroke="#f1efe7" strokeWidth="0.8">
        {[
          "M22 720 C88 590 98 420 208 312 S310 180 370 84",
          "M22 684 C160 660 80 430 260 405 S260 180 370 130",
          "M18 752 C120 615 195 690 218 510 S315 300 372 255",
        ].map((path, index) => (
          <motion.path
            key={path}
            d={path}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.18, 0.05] }}
            transition={{ duration: 1.45, delay: 0.12 + index * 0.12, ease: EASE }}
          />
        ))}
      </g>

      <motion.path
        d="M20 744 C42 700 52 676 74 638 C104 587 126 546 151 500 C179 449 209 405 238 357 C267 309 295 259 326 206 C344 175 360 143 374 108"
        fill="none"
        stroke="url(#mobile-route-gradient)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.05, delay: 0.78, ease: [0.45, 0, 0.15, 1] }}
      />

      <motion.circle
        r="6"
        fill="#f0444c"
        filter="url(#mobile-signal-glow)"
        initial={{ offsetDistance: "0%", opacity: 0 }}
        animate={{ offsetDistance: "100%", opacity: [0, 1, 1] }}
        style={{
          offsetPath:
            'path("M20 744 C42 700 52 676 74 638 C104 587 126 546 151 500 C179 449 209 405 238 357 C267 309 295 259 326 206 C344 175 360 143 374 108")',
        }}
        transition={{ duration: 2.15, delay: 0.72, ease: [0.45, 0, 0.15, 1] }}
      />

      {stages.map((stage) => (
        <g key={stage.label}>
          <motion.circle
            cx={stage.x}
            cy={stage.y}
            r="4"
            fill="#07110f"
            stroke={stage.label === "Approval" ? "#f0444c" : "#c7ad83"}
            strokeWidth="1.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: stage.delay }}
          />
          <motion.text
            x={stage.x + (stage.label === "Approval" ? -4 : 12)}
            y={stage.y - 14}
            fill={stage.label === "Approval" ? "#f0444c" : "#f1efe7"}
            fontSize="9"
            fontFamily="var(--font-manrope)"
            fontWeight="650"
            letterSpacing="1"
            textAnchor={stage.label === "Approval" ? "end" : "start"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.3, delay: stage.delay + 0.08 }}
          >
            {stage.label}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}

export default function RegulatoryIntro({ onReveal, onComplete }: RegulatoryIntroProps) {
  useEffect(() => {
    const revealTimer = window.setTimeout(onReveal, 3750);
    const completeTimer = window.setTimeout(onComplete, 5100);
    const skip = () => {
      onReveal();
      onComplete();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") skip();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(completeTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onComplete, onReveal]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      aria-label="Regulatory pathway introduction"
    >
      <motion.div
        className="absolute inset-x-0 top-0 z-0 h-1/2 bg-ink"
        initial={{ y: 0 }}
        animate={{ y: "-101%" }}
        transition={{ duration: 1.15, delay: 3.88, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-0 h-1/2 bg-ink"
        initial={{ y: 0 }}
        animate={{ y: "101%" }}
        transition={{ duration: 1.15, delay: 3.88, ease: EASE }}
      />

      <motion.div
        className="hairline-grid absolute inset-0 z-10 bg-ink"
        animate={{ opacity: [1, 1, 0] }}
        transition={{ times: [0, 0.86, 1], duration: 4.18 }}
      >
        <div className="hidden sm:block"><DesktopPathway /></div>
        <div className="sm:hidden"><MobilePathway /></div>

        <motion.p
          className="display-serif absolute left-6 top-[19%] z-20 m-0 max-w-[7ch] text-[clamp(3.2rem,6.8vw,7.7rem)] leading-[0.84] text-[#f1efe7] sm:left-10"
          initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [26, 0, 0, -18],
            filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(5px)"],
          }}
          transition={{ duration: 2.2, times: [0, 0.2, 0.68, 1], ease: EASE }}
        >
          No precedent. One clear path.
        </motion.p>

        <div className="absolute left-6 top-7 sm:left-10 sm:top-9">
          <motion.p
            className="technical-label mb-2 text-mineral"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.75, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
          >
            Regulatory pathway analysis
          </motion.p>
          <motion.p
            className="m-0 text-[0.6rem] text-white/28"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Global signal / GS-01
          </motion.p>
        </div>

        <motion.div
          className="absolute bottom-16 left-6 sm:bottom-10 sm:left-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          <p className="mb-2 text-[0.58rem] tracking-[0.06em] text-white/30">Complexity detected</p>
          <div className="h-px w-36 bg-white/15">
            <motion.div
              className="h-px bg-brand"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.45, delay: 0.92, ease: [0.45, 0, 0.15, 1] }}
            />
          </div>
        </motion.div>

        <motion.div
          className="absolute right-6 top-[16%] text-right sm:right-10 sm:top-9"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.12, duration: 0.55 }}
        >
          <p className="mb-1 text-[0.58rem] tracking-[0.06em] text-white/34">Pathway resolved</p>
          <p className="display-serif m-0 text-[clamp(2.4rem,5vw,5.7rem)] leading-none text-[#f1efe7]">
            Approval.
          </p>
          <p className="mt-2 text-[0.62rem] font-semibold tracking-[0.06em] text-brand sm:text-[0.7rem]">
            10 fastest FDA approvals
          </p>
        </motion.div>
      </motion.div>

      <button
        type="button"
        onClick={() => {
          onReveal();
          onComplete();
        }}
        className="absolute bottom-5 right-5 z-40 border-b border-white/20 pb-1 text-[0.58rem] text-white/42 transition-colors hover:text-white sm:bottom-8 sm:right-10"
      >
        Skip intro
      </button>
    </motion.div>
  );
}
