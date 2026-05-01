"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"

const faqs = [
  {
    q: "Quels animaux soignez-vous ?",
    a: "Nous prenons en charge les chiens, chats et NAC (lapins, rongeurs, oiseaux, reptiles). Pour les espèces très exotiques, nous vous orientons vers un confrère spécialisé.",
  },
  {
    q: "Comment prendre rendez-vous ?",
    a: "Vous pouvez réserver en ligne via le formulaire ci-dessus, par téléphone au +212 522 26 44 00 ou directement au cabinet. Confirmation sous 2 heures ouvrées.",
  },
  {
    q: "Avez-vous un service d'urgence ?",
    a: "Oui — une équipe est joignable 24h/24, 7j/7 au +212 661 87 45 12 pour toute urgence vitale. En dehors des horaires d'ouverture, un vétérinaire de garde se déplace si nécessaire.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Espèces, cartes bancaires marocaines et internationales (Visa, Mastercard), virements et paiement mobile. Un devis détaillé est toujours remis avant tout soin important.",
  },
  {
    q: "Faites-vous des visites à domicile ?",
    a: "Oui, sur l'ensemble de Casablanca pour les vaccinations, les bilans seniors et les fins de vie. Réservation préalable obligatoire.",
  },
  {
    q: "Est-ce que je peux assurer mon animal ?",
    a: "Nous travaillons avec les principales mutuelles santé animale du Maroc et vous accompagnons dans le montage de votre dossier de remboursement.",
  },
]

export function PetFaq() {
  const [open, setOpen] = React.useState<number | null>(0)

  return (
    <section id="faq" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            FAQ
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold md:text-5xl">
            Questions fréquentes
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Tout ce qu&apos;il faut savoir avant votre première visite.
          </p>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          className="mt-12 flex flex-col gap-3"
        >
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <motion.li
                key={f.q}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/50"
                >
                  <span className="font-serif text-lg font-semibold text-foreground">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
