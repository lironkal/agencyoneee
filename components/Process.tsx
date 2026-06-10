"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Audit & stratégie",
    desc: "Analyse de votre présence actuelle, de vos concurrents et des points de friction qui freinent la conversion.",
    icon: "Diagnostic",
  },
  {
    num: "02",
    title: "Plan d'action",
    desc: "Priorités, messages, calendrier, budget et indicateurs. Chaque action a une raison d'exister.",
    icon: "Priorités",
  },
  {
    num: "03",
    title: "Création & lancement",
    desc: "Production des pages, contenus ou campagnes, avec une attention portée aux détails visibles et aux parcours.",
    icon: "Production",
  },
  {
    num: "04",
    title: "Optimisation continue",
    desc: "Lecture des résultats, ajustements et arbitrages réguliers pour ne pas piloter à l'intuition.",
    icon: "Pilotage",
  },
];

export function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  return (
    <section
      id="process"
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: "#ffffff" }}
    >
      <div className="mx-auto max-w-site px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-accent/20 bg-cream px-4 py-1.5 text-sm font-semibold text-accent">
            Notre méthode
          </span>
          <h2 className="mb-4 text-4xl font-semibold text-ink md:text-5xl">
            Une méthode simple, tenue jusqu'au bout
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted">
            Le but n'est pas d'empiler les livrables, mais de garder une direction claire du brief aux résultats.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: reduce ? 0 : -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { x: 8 }}
              className="flex gap-6 rounded-lg p-6 transition-all"
              style={{
                background: "white",
                border: "1px solid #E4E0D8",
                boxShadow: "0 10px 30px rgba(22,22,22,0.04)",
              }}
            >
              <div
                className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white"
                style={{ background: "#2854C5" }}
              >
                {step.num}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-accent">
                    {step.icon}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                </div>
                <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              </div>

              <motion.div
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ delay: i * 0.15 + 0.3, duration: 0.4 }}
                className="flex-shrink-0 w-1 self-stretch rounded-full"
                style={{ background: "#2854C5" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
