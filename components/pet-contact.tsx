"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react"

const info = [
  {
    icon: MapPin,
    title: "Adresse",
    lines: ["12, Rue d'Alger", "Quartier Maârif, Casablanca 20330"],
  },
  {
    icon: Phone,
    title: "Téléphone",
    lines: ["+212 522 26 44 00", "Urgences : +212 661 87 45 12"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["bonjour@pattesdecasa.ma", "Réponse sous 24h"],
  },
  {
    icon: Clock,
    title: "Horaires",
    lines: ["Lun – Sam : 8h – 20h", "Dim : 10h – 14h (urgences)"],
  },
]

export function PetContact() {
  return (
    <section id="contact" className="relative bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Nous trouver
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold md:text-5xl">
            Au cœur de Casablanca, facile d&apos;accès
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Quartier Maârif — parking privé gratuit et accès PMR sécurisé pour tous nos patients.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl"
          >
            <div className="relative aspect-[4/3] w-full">
              <iframe
                title="Carte du cabinet vétérinaire à Maârif, Casablanca"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-7.638%2C33.575%2C-7.610%2C33.595&layer=mapnik&marker=33.585%2C-7.624"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col items-start gap-3 border-t border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-lg font-semibold">Pattes de Casa</p>
                <p className="text-sm text-muted-foreground">12, Rue d&apos;Alger · Maârif, Casablanca</p>
              </div>
              <Link
                href="https://www.openstreetmap.org/?mlat=33.585&mlon=-7.624#map=16/33.585/-7.624"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Navigation className="h-4 w-4" />
                Itinéraire
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {info.map((b) => (
              <motion.div
                key={b.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <b.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold">{b.title}</h3>
                <div className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                  {b.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
