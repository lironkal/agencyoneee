"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { waLink } from "@/lib/site";

const contactOptions = [
  {
    icon: "WhatsApp",
    label: "WhatsApp",
    desc: "Réponse rapide",
    href: waLink("Bonjour Agency One, je souhaite discuter d'un projet."),
    cta: "Envoyer un message",
    primary: true,
  },
  {
    icon: "Email",
    label: "Email",
    desc: "contact@agencyone.ch",
    href: "mailto:contact@agencyone.ch",
    cta: "Envoyer un email",
    primary: false,
  },
  {
    icon: "30 min",
    label: "Appel découverte",
    desc: "30 min offerts",
    href: waLink("Bonjour Agency One, je souhaite réserver un appel découverte."),
    cta: "Réserver un appel",
    primary: false,
  },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-cream py-24 md:py-32"
    >
      <div className="mx-auto max-w-site px-5 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="mb-4 inline-block rounded-full border border-accent/20 bg-white px-4 py-1.5 text-sm font-semibold text-accent">
            Parlons de votre projet
          </span>
          <h2 className="mb-4 text-4xl font-semibold text-ink md:text-5xl">
            Prêt à clarifier la prochaine étape ?
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted">
            Envoyez quelques lignes sur votre activité, votre objectif et ce qui bloque aujourd'hui. On vous répond avec une première lecture concrète.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {contactOptions.map((option, i) => (
            <motion.a
              key={option.label}
              href={option.href}
              target={option.href.startsWith("https://") ? "_blank" : undefined}
              rel={option.href.startsWith("https://") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: reduce ? 0 : 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { y: -8 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              className="flex flex-col items-center rounded-lg p-8 text-center no-underline transition-all"
              style={
                option.primary
                  ? {
                      background: "#2854C5",
                      boxShadow: "0 18px 45px rgba(40,84,197,0.22)",
                      color: "white",
                    }
                  : {
                      background: "white",
                      border: "1px solid #E4E0D8",
                      boxShadow: "0 10px 30px rgba(22,22,22,0.04)",
                    }
              }
            >
              <div
                className="mb-4 flex h-12 min-w-12 items-center justify-center rounded-full px-4 text-sm font-semibold"
                style={{
                  background: option.primary ? "rgba(255,255,255,0.16)" : "#F7F4ED",
                  color: option.primary ? "white" : "#2854C5",
                }}
              >
                {option.icon}
              </div>
              <h3
                className="text-xl font-bold mb-1"
                style={{ color: option.primary ? "white" : "#0A0A1A" }}
              >
                {option.label}
              </h3>
              <p
                className="text-sm mb-6"
                style={{ color: option.primary ? "rgba(255,255,255,0.8)" : "#6b7280" }}
              >
                {option.desc}
              </p>
              <span
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold"
                style={
                  option.primary
                    ? { background: "rgba(255,255,255,0.2)", color: "white" }
                    : { background: "#2854C5", color: "white" }
                }
              >
                {option.cta}
              </span>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="text-center text-gray-400 text-sm mt-12"
        >
          Premier retour offert. Pas d'engagement. Réponse sous 24h ouvrées.
        </motion.p>
      </div>
    </section>
  );
}
