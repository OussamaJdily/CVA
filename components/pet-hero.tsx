"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, ShieldCheck, Clock, PawPrint, Phone } from "lucide-react"
import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function PetHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-foreground/80">Ouvert aujourd&apos;hui · 8h — 20h</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 text-balance font-serif text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
          >
            Des soins <span className="italic text-primary">attentionnés</span>
            <br />
            pour vos compagnons
            <br />à <span className="relative inline-block">
              Casablanca
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                className="absolute -bottom-2 left-0 h-2 w-full text-accent"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8 C 50 2, 150 12, 198 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Cabinet vétérinaire moderne au cœur du quartier Maârif. Consultations, chirurgie, vaccinations,
            toilettage et pension — une équipe passionnée au service de vos chiens, chats et NAC.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="#rendez-vous"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
            >
              <PawPrint className="h-5 w-5 transition-transform group-hover:rotate-12" />
              Prendre rendez-vous
            </Link>
            <Link
              href="tel:+212522264400"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-7 py-4 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <Phone className="h-5 w-5 text-primary" />
              <span>+212 522 26 44 00</span>
            </Link>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-8"
          >
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Patients</dt>
              <dd className="mt-1 font-serif text-2xl font-semibold md:text-3xl">5 000+</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Années</dt>
              <dd className="mt-1 font-serif text-2xl font-semibold md:text-3xl">12</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Avis Google</dt>
              <dd className="mt-1 flex items-center gap-1 font-serif text-2xl font-semibold md:text-3xl">
                4.9
                <Star className="h-5 w-5 fill-accent text-accent" />
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Image with floating cards */}
        <div className="relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="relative aspect-[4/5] w-full max-w-lg overflow-hidden rounded-[2rem] border border-border bg-secondary shadow-2xl"
          >
            <Image
              src="/images/pet-hero.jpg"
              alt="Un chien et un chat heureux au cabinet vétérinaire de Casablanca"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="animate-float absolute -left-4 top-10 w-56 rounded-2xl border border-border bg-card p-4 shadow-xl md:-left-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Certifié</p>
                <p className="text-xs text-muted-foreground">Ordre des Vétérinaires</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="animate-float-slow absolute -right-4 bottom-10 w-60 rounded-2xl border border-border bg-card p-4 shadow-xl md:-right-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Urgences 24/7</p>
                <p className="text-xs text-muted-foreground">+212 661 87 45 12</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
