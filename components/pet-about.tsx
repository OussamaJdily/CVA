"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"

const highlights = [
  "Matériel médical de dernière génération",
  "Équipe formée à la médecine féline et canine",
  "Espaces séparés chiens, chats et NAC",
  "Parking privé et accès PMR",
  "Salles d'attente climatisées et apaisantes",
  "Tarifs transparents communiqués à l'avance",
]

export function PetAbout() {
  return (
    <section id="a-propos" className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-xl">
            <Image
              src="/images/clinic-interior.jpg"
              alt="Intérieur du cabinet vétérinaire Pattes de Casa à Maârif Casablanca"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -bottom-8 -right-4 hidden w-48 overflow-hidden rounded-2xl border border-border shadow-xl sm:block md:-right-8 md:w-56"
          >
            <div className="relative aspect-square">
              <Image src="/images/happy-dog.jpg" alt="Chiot joyeux" fill sizes="224px" className="object-cover" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -20, rotate: 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="absolute -top-6 -left-4 hidden w-40 overflow-hidden rounded-2xl border border-border shadow-xl sm:block md:-left-8 md:w-44"
          >
            <div className="relative aspect-square">
              <Image src="/images/happy-cat.jpg" alt="Chat persan" fill sizes="176px" className="object-cover" />
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
            className="absolute bottom-6 left-6 hidden rounded-2xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur sm:flex sm:items-center sm:gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-accent-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">12 ans d&apos;expérience</p>
              <p className="text-xs text-muted-foreground">au service des animaux</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent-foreground">
            À propos du cabinet
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold md:text-5xl">
            Une clinique pensée pour le confort de vos animaux
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Depuis 2013, Pattes de Casa accompagne les familles casablancaises avec une médecine vétérinaire
            douce, moderne et transparente. Nos locaux du quartier Maârif ont été conçus pour réduire le stress
            des animaux — et rassurer leurs humains.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-foreground/90">{h}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
