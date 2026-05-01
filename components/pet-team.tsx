"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, Linkedin, Mail } from "lucide-react"

const team = [
  {
    name: "Dr. Amine Benali",
    role: "Vétérinaire · Fondateur",
    image: "/images/vet-dr-amine.jpg",
    bio: "Spécialisé en chirurgie des tissus mous, diplômé de l'École Vétérinaire d'Alfort (Paris).",
    tags: ["Chirurgie", "Orthopédie", "Médecine canine"],
  },
  {
    name: "Dr. Leila Chaoui",
    role: "Vétérinaire · Médecine interne",
    image: "/images/vet-dr-leila.jpg",
    bio: "Passionnée par la médecine féline et les nouveaux animaux de compagnie (NAC).",
    tags: ["Médecine féline", "NAC", "Dermatologie"],
  },
  {
    name: "Sarah Tazi",
    role: "ASV · Toiletteuse",
    image: "/images/vet-assistant.jpg",
    bio: "Auxiliaire de santé animale certifiée, responsable du pôle toilettage et bien-être.",
    tags: ["Toilettage", "Comportement", "Soins"],
  },
]

export function PetTeam() {
  return (
    <section id="equipe" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Notre équipe
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold md:text-5xl">
            Des professionnels qui aiment vraiment les animaux
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Une équipe soudée, formée en continu, à l&apos;écoute de vous et de vos compagnons.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {team.map((m) => (
            <motion.article
              key={m.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={m.image || "/placeholder.svg"}
                  alt={`Portrait de ${m.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/0 to-transparent opacity-60"
                />
                <div className="absolute bottom-4 left-4 right-4 flex translate-y-2 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {[Instagram, Linkedin, Mail].map((Icon, i) => (
                    <Link
                      key={i}
                      href="#"
                      aria-label="Réseau social"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold">{m.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{m.role}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{m.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
