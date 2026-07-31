"use client";

import { motion, useScroll } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <div className="fixed left-0 right-0 top-0 z-[999] h-px bg-mineral/20">
      <motion.div
        className="relative h-px origin-left bg-mineral"
        style={{ scaleX: scrollYProgress }}
      >
        <span className="absolute -right-px -top-[2px] h-[5px] w-[5px] bg-brand" />
      </motion.div>
    </div>
  );
}
