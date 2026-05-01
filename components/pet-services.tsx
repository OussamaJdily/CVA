"use client"

import { motion } from "framer-motion"
import {
  Stethoscope,
  Syringe,
  Scissors,
  Heart,
  Hotel,
  Microscope,
  Ambulance,
  Bone,
  Sparkles,
} from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "Consultations générales",
    desc: "Examens cliniques complets, bilans de santé annuels et diagnostics personnalisés.",
    price: "À partir de 250 MAD",
    accent: "primary" as const,
  },
  {
    icon: Syringe,
    title: "Vaccinations & rappels",
    desc: "Protocoles adaptés (rage, CHPPi, leucose, typhus) pour chaque espèce et âge.",
    price: "À partir de 200 MAD",
    accent: "primary" as const,
  },
  {
    icon: Heart,
    title: "Chirurgie & stérilisation",
    desc: "Bloc opératoire moderne, anesthésie sécurisée et suivi post-opératoire rigoureux.",
    price: "Devis personnalisé",
    accent: "accent" as const,
  },
  {
    icon: Scissors,
    title: "Toilettage professionnel",
    desc: "Bain, coupe ciseaux, tonte, soins des oreilles et des griffes dans un cadre apaisant.",
    price: "À partir de 180 MAD",
    accent: "primary" as const,
  },
  {
    icon: Hotel,
    title: "Pension & garde",
    desc: "Chambres individuelles climatisées, promenades quotidiennes et soins inclus.",
    price: "À partir de 150 MAD/nuit",
    accent: "accent" as const,
  },
  {
    icon: Microscope,
    title: "Imagerie & laboratoire",
    desc: "Analyses sanguines, radiologie numérique et échographie sur place — résultats rapides.",
    price: "À partir de 300 MAD",
    accent: "primary" as const,
  },
  {
    icon: Ambulance,
    title: "Urgences 24/7",
    desc: "Une équipe de garde joignable jour et nuit pour les urgences vitales.",
    price: "Ligne directe",
    accent: "accent" as const,
  },
  {
    icon: Bone,
    title: "Nutrition & diététique",
    desc: "Plans alimentaires adaptés (croissance, séniors, pathologies, surpoids).",
    price: "Conseil offert",
    accent: "primary" as const,
  },
  {
    icon: Sparkles,
    title: "Identification (puce)",
    desc: "Pose de puce électronique ICAD et passeport pour voyager en toute sérénité.",
    price: "À partir de 350 MAD",
    accent: "accent" as const,
  },
]

export function PetServices() {
  return (
    <section id="services" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Nos services
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold md:text-5xl">
            Tout ce dont votre animal a besoin, sous un même toit
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Une offre complète pensée pour le bien-être et la santé de vos compagnons à quatre pattes.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
          }}
          className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <motion.article
              key={s.title}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-shadow hover:border-primary/40 hover:shadow-xl"
            >
              <div
                aria-hidden
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${
                  s.accent === "primary" ? "bg-primary/10" : "bg-accent/15"
                } blur-2xl transition-all duration-500 group-hover:scale-150`}
              />
              <div className="relative">
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${
                    s.accent === "primary"
                      ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                      : "bg-accent/20 text-accent-foreground group-hover:bg-accent group-hover:text-accent-foreground"
                  }`}
                >
                  <s.icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{s.desc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-sm font-medium text-foreground/70">{s.price}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-transform group-hover:translate-x-1">
                    En savoir plus →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
