"use client"

import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Yasmine El Amrani",
    pet: "Maman de Simba (Chat persan)",
    image: "/images/testimonial-1.jpg",
    text: "Une équipe incroyable, très douce avec mon chat. La clinique est moderne et apaisante — Simba n'a plus peur d'y aller !",
    rating: 5,
  },
  {
    name: "Karim Bennani",
    pet: "Papa de Rex (Berger allemand)",
    image: "/images/testimonial-2.jpg",
    text: "Dr. Amine a opéré Rex avec beaucoup de professionnalisme. Suivi exemplaire, et des tarifs transparents. Je recommande vivement.",
    rating: 5,
  },
  {
    name: "Nora Fassi",
    pet: "Maman de Luna (Lapin nain)",
    image: "/images/testimonial-3.jpg",
    text: "Enfin un cabinet qui connaît bien les NAC à Casa ! Dr. Leila est passionnée et prend vraiment le temps d'expliquer.",
    rating: 5,
  },
]

export function PetTestimonials() {
  return (
    <section id="temoignages" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent-foreground">
            Témoignages
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold md:text-5xl">
            Ce que disent nos familles
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Plus de 5 000 patients nous font confiance à Casablanca.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-border bg-card px-5 py-2 shadow-sm">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm font-semibold">4.9 / 5</span>
            <span className="text-sm text-muted-foreground">· 320+ avis Google</span>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ y: -6 }}
              className="relative flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-xl"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/15" />
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-pretty text-base leading-relaxed text-foreground/90">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-primary/20">
                  <Image src={t.image || "/placeholder.svg"} alt={t.name} fill sizes="48px" className="object-cover" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.pet}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
