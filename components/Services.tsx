"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    icon: "01",
    title: "Stratégie de contenu",
    desc: "Ligne éditoriale, calendrier de publication et formats adaptés à vos canaux prioritaires.",
    features: ["Instagram & TikTok", "LinkedIn", "Guidelines éditoriales"],
  },
  {
    icon: "02",
    title: "Acquisition payante",
    desc: "Campagnes Meta, Google et TikTok construites autour d'objectifs, de budgets et de suivis clairs.",
    features: ["Meta Ads", "Google Ads", "Tests créatifs"],
    highlight: true,
  },
  {
    icon: "03",
    title: "Création de contenu",
    desc: "Photos, vidéos courtes, visuels et textes pensés pour servir une marque, pas juste remplir un feed.",
    features: ["Reels & vidéos", "Photographie", "Design social"],
  },
  {
    icon: "04",
    title: "SEO & référencement",
    desc: "Bases techniques, architecture de contenu et optimisation locale pour gagner en visibilité durable.",
    features: ["SEO technique", "Contenu long terme", "SEO local"],
  },
  {
    icon: "05",
    title: "Sites web",
    desc: "Sites rapides, crédibles et faciles à faire évoluer, avec une attention forte portée à la conversion.",
    features: ["Design UI/UX", "Développement", "Optimisation conversion"],
  },
  {
    icon: "06",
    title: "Mesure & pilotage",
    desc: "Tableaux de bord simples, lecture des KPIs et décisions guidées par les données utiles.",
    features: ["GA4", "Looker Studio", "Reporting mensuel"],
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      ref={ref}
      className="bg-cream py-24 md:py-32"
    >
      <div className="mx-auto max-w-site px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-accent/20 bg-white px-4 py-1.5 text-sm font-semibold text-accent">
            Ce que nous faisons
          </span>
          <h2 className="mb-4 text-4xl font-semibold text-ink md:text-5xl">
            Des expertises reliées entre elles
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted">
            On part de vos objectifs, puis on choisit les leviers qui ont vraiment du sens pour votre marché.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: reduce ? 0 : 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { y: -8 }}
              className="relative cursor-default rounded-lg p-7 transition-all"
              style={
                service.highlight
                  ? {
                      background: "#2854C5",
                      boxShadow: "0 18px 45px rgba(40,84,197,0.22)",
                    }
                  : {
                      background: "white",
                      border: "1px solid #E4E0D8",
                      boxShadow: "0 10px 30px rgba(22,22,22,0.04)",
                    }
              }
            >
              {service.highlight && (
                <span
                  className="absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
                >
                  Prioritaire
                </span>
              )}
              <div
                className="mb-5 flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold"
                style={{
                  background: service.highlight ? "rgba(255,255,255,0.16)" : "#F7F4ED",
                  color: service.highlight ? "white" : "#2854C5",
                }}
              >
                {service.icon}
              </div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: service.highlight ? "white" : "#0A0A1A" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: service.highlight ? "rgba(255,255,255,0.85)" : "#6b7280" }}
              >
                {service.desc}
              </p>
              <ul className="flex flex-col gap-1.5">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: service.highlight ? "rgba(255,255,255,0.9)" : "#374151" }}
                  >
                    <span style={{ color: service.highlight ? "rgba(255,255,255,0.8)" : "#2854C5", fontWeight: "bold" }}>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
