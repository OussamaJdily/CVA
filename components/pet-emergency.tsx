"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Phone, AlertCircle } from "lucide-react"

export function PetEmergency() {
  return (
    <section aria-labelledby="emergency-title" className="relative py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-border bg-foreground p-8 text-background md:p-12"
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />

          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-background">
                <AlertCircle className="h-3.5 w-3.5" />
                Urgence vétérinaire
              </span>
              <h3 id="emergency-title" className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
                Une urgence ? Nous sommes là 24h/24, 7j/7.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-background/80">
                Un vétérinaire de garde est joignable à toute heure pour les urgences vitales sur Casablanca.
                Appelez immédiatement.
              </p>
            </div>

            <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link
                href="tel:+212661874512"
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-base font-semibold text-accent-foreground shadow-lg transition-shadow hover:shadow-2xl"
              >
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-background text-accent-foreground">
                  <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-background" />
                  <Phone className="relative h-5 w-5" />
                </span>
                <span>+212 661 87 45 12</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
