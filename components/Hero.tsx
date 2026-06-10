"use client";

import Image from "next/image";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import { waLink } from "@/lib/site";

const titleLines = [
  ["Une", "présence"],
  ["digitale", "qui"],
  ["travaille", "vraiment."],
];

const signalCards = [
  { label: "Trafic qualifié", value: "+38%", width: "76%" },
  { label: "Demandes entrantes", value: "+21%", width: "58%" },
  { label: "Coût par lead", value: "-14%", width: "44%" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const fadeUp = {
    hidden: { opacity: 0, y: reduce ? 0 : 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const glowVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-ink"
    >
      <Image
        src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1800&q=85&auto=format&fit=crop"
        alt="Atelier de stratégie digitale"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,26,0.92)_0%,rgba(10,10,26,0.74)_45%,rgba(10,10,26,0.38)_100%)]" />
      <motion.div
        aria-hidden="true"
        animate={
          reduce
            ? {}
            : {
                backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(115deg, transparent 0%, rgba(40,84,197,0.24) 32%, transparent 62%), radial-gradient(circle at 78% 24%, rgba(255,255,255,0.2), transparent 28%)",
          backgroundSize: "220% 220%, 100% 100%",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />

      <div className="relative z-10 mx-auto max-w-site px-5 py-24 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_430px]">
          <div className="max-w-4xl">
          <motion.div
            variants={glowVariant}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-sm font-medium tracking-wide text-white/85">
              Studio marketing digital à Genève
            </span>
          </motion.div>

          <h1 className="mb-6 text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl">
            <span className="sr-only">
              Une présence digitale qui travaille vraiment.
            </span>
            {titleLines.map((words, li) => (
              <span key={li} className="block overflow-hidden" aria-hidden="true">
                <motion.span
                  className="block"
                  custom={li}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                >
                  {words.map((w, wi) => (
                    <span
                      key={wi}
                      className={
                        (li === 0 && wi === 1) || (li === 2 && wi === 2)
                          ? "mr-3 text-accent"
                          : "mr-3 text-white"
                      }
                    >
                      {w}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mb-10 max-w-2xl text-lg leading-relaxed text-white/74 md:text-xl"
          >
            Sites web, acquisition et contenu de marque pour les entreprises qui veulent une image nette, des parcours clairs et des résultats suivis.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-wrap gap-4 items-center"
          >
            <motion.a
              href={waLink("Bonjour Agency One, je souhaite discuter d'un projet.")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduce ? {} : { scale: 1.05, boxShadow: "0 0 30px #0066FF88" }}
              whileTap={reduce ? {} : { scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-semibold text-white transition-all"
              style={{
                background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                boxShadow: "0 4px 20px #0066FF55",
              }}
            >
              Démarrer un projet
              <motion.span
                animate={reduce ? {} : { x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </motion.a>

            <motion.a
              href="#services"
              whileHover={reduce ? {} : { scale: 1.05 }}
              whileTap={reduce ? {} : { scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/15"
            >
              Voir nos services
            </motion.a>
          </motion.div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mt-16 flex flex-wrap gap-8 border-t border-white/15 pt-8"
          >
            {[
              { number: "Audit", label: "avant chaque recommandation" },
              { number: "24h", label: "délai de réponse ouvré" },
              { number: "CH/FR", label: "marchés francophones" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-3xl font-semibold text-accent">
                  {stat.number}
                </span>
                <span className="mt-1 text-sm text-white/62">{stat.label}</span>
              </div>
            ))}
          </motion.div>
          </div>

          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: reduce ? 0 : 36, scale: reduce ? 1 : 0.96 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden min-h-[520px] lg:block"
          >
            <motion.div
              animate={reduce ? {} : { y: [0, -18, 0], rotate: [0, 1.2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 top-10 w-[410px] rounded-lg border border-white/18 bg-white/12 p-5 shadow-2xl shadow-black/25 backdrop-blur-xl"
            >
              <div className="mb-7 flex items-center justify-between border-b border-white/12 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-wider2 text-white/45">
                    Pilotage
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    Acquisition Q3
                  </p>
                </div>
                <span className="rounded-full bg-white/14 px-3 py-1 text-xs font-semibold text-white/80">
                  live
                </span>
              </div>

              <div className="space-y-4">
                {signalCards.map((card, index) => (
                  <div key={card.label} className="rounded-lg bg-white/10 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-white/70">{card.label}</span>
                      <span className="text-sm font-semibold text-white">{card.value}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/12">
                      <motion.div
                        initial={{ width: "12%" }}
                        animate={isInView ? { width: card.width } : {}}
                        transition={{ delay: 0.8 + index * 0.15, duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {["SEO", "Ads", "Social"].map((item, index) => (
                  <motion.div
                    key={item}
                    animate={reduce ? {} : { opacity: [0.55, 1, 0.55] }}
                    transition={{ delay: index * 0.4, duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-lg border border-white/12 bg-white/8 px-3 py-4 text-center text-sm font-semibold text-white/80"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              animate={reduce ? {} : { y: [0, 20, 0], x: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute left-2 top-52 w-48 rounded-lg border border-white/16 bg-ink/65 p-4 shadow-xl shadow-black/20 backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-wider2 text-white/45">Focus</p>
              <p className="mt-2 text-2xl font-semibold text-white">+12</p>
              <p className="mt-1 text-xs leading-relaxed text-white/60">
                opportunités suivies cette semaine
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
