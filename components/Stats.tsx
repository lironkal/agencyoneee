"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 24, suffix: "h", label: "pour revenir vers vous", icon: "01" },
  { value: 4, suffix: "", label: "semaines pour une première version", icon: "02" },
  { value: 3, suffix: "", label: "leviers maximum au lancement", icon: "03" },
  { value: 1, suffix: "", label: "point de pilotage clair", icon: "04" },
];

function AnimatedNumber({ target, suffix, isInView }: { target: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (reduce) { setCount(target); return; }
    const duration = 1800;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target, reduce]);

  return <span>{count}{suffix}</span>;
}

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  return (
    <section
      id="stats"
      ref={ref}
      className="relative overflow-hidden bg-ink py-24 md:py-32"
    >
      <div className="mx-auto max-w-site px-5 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white">
            Notre cadre de travail
          </span>
          <h2 className="text-4xl font-semibold text-white md:text-5xl">
            Moins d'effets d'annonce, plus de suivi
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: reduce ? 0 : 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { scale: 1.05, y: -4 }}
              className="rounded-lg p-6 text-center"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white/80">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-semibold text-white mb-2">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              <p className="text-sm text-white/80 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
