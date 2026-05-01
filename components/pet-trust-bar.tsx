"use client"

import { motion } from "framer-motion"
import { Award, HeartPulse, Sparkles, Stethoscope, Truck, Wallet } from "lucide-react"

const items = [
  { icon: Award, label: "Vétérinaires diplômés ENVA" },
  { icon: Stethoscope, label: "Échographie & radio numérique" },
  { icon: HeartPulse, label: "Urgences 24h/24, 7j/7" },
  { icon: Truck, label: "Visite à domicile sur Casablanca" },
  { icon: Sparkles, label: "Espaces séparés chiens & chats" },
  { icon: Wallet, label: "Devis transparents avant soin" },
]

export function PetTrustBar() {
  return (
    <section aria-label="Nos engagements" className="border-y border-border bg-secondary/40 py-6">
      <div className="mx-auto max-w-7xl overflow-hidden gradient-mask-r">
        <motion.ul
          className="flex w-max gap-12 px-8 animate-marquee"
          aria-hidden={false}
        >
          {[...items, ...items].map((it, i) => (
            <li key={i} className="flex flex-shrink-0 items-center gap-3 text-sm font-medium text-foreground/80">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-primary">
                <it.icon className="h-4 w-4" strokeWidth={2.2} />
              </span>
              {it.label}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
