"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const images = [
  { src: "/images/gallery-puppy.jpg", alt: "Chiot Husky", span: "row-span-2" },
  { src: "/images/gallery-exam.jpg", alt: "Examen vétérinaire", span: "" },
  { src: "/images/gallery-rabbit.jpg", alt: "Soin d'un lapin NAC", span: "" },
  { src: "/images/gallery-grooming.jpg", alt: "Toilettage canin", span: "row-span-2" },
  { src: "/images/gallery-parrot.jpg", alt: "Perroquet en consultation", span: "" },
  { src: "/images/happy-cat.jpg", alt: "Chat persan", span: "" },
]

export function PetGallery() {
  return (
    <section aria-labelledby="gallery-title" className="relative bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Galerie
          </span>
          <h2 id="gallery-title" className="mt-4 text-balance font-serif text-4xl font-semibold md:text-5xl">
            Quelques moments au cabinet
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Chiens, chats, lapins, oiseaux — tous nos petits patients méritent ce qu&apos;il y a de mieux.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4"
        >
          {images.map((img) => (
            <motion.figure
              key={img.src}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ y: -4 }}
              className={`group relative overflow-hidden rounded-2xl border border-border shadow-sm ${img.span}`}
            >
              <Image
                src={img.src || "/placeholder.svg"}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <figcaption className="absolute bottom-3 left-3 right-3 translate-y-2 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {img.alt}
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
