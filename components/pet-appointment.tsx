"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PawPrint, CheckCircle2, CalendarDays, Clock4 } from "lucide-react"

export function PetAppointment() {
  const [submitted, setSubmitted] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  // Min date = tomorrow
  const tomorrow = React.useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().slice(0, 10)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate request
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 900)
  }

  return (
    <section id="rendez-vous" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-xl md:p-14"
        >
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                Rendez-vous en ligne
              </span>
              <h2 className="mt-4 text-balance font-serif text-3xl font-semibold md:text-4xl">
                Réservez une consultation en 2 minutes
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Remplissez le formulaire et notre équipe vous recontacte sous 2 heures ouvrées pour confirmer
                votre créneau. Pour les urgences, appelez directement.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Confirmation sous 2 heures ouvrées",
                  "Premier rendez-vous offert pour les chiots",
                  "Urgences 24/7 au +212 661 87 45 12",
                  "Annulation gratuite jusqu'à 4h avant",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center rounded-2xl border border-primary/30 bg-primary/5 p-10 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold">Demande envoyée !</h3>
                  <p className="mt-2 text-muted-foreground">
                    Merci, nous vous recontactons très vite pour confirmer votre rendez-vous.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    Nouvelle demande
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Votre nom">
                      <input
                        required
                        type="text"
                        placeholder="Nom complet"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </Field>
                    <Field label="Téléphone">
                      <input
                        required
                        type="tel"
                        placeholder="+212 6 .. .. .. .."
                        pattern="[+0-9 ]{8,}"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Nom de l'animal">
                      <input
                        required
                        type="text"
                        placeholder="Ex : Simba"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </Field>
                    <Field label="Espèce">
                      <select
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="" disabled>
                          Choisir…
                        </option>
                        <option>Chien</option>
                        <option>Chat</option>
                        <option>Lapin</option>
                        <option>Oiseau</option>
                        <option>Rongeur</option>
                        <option>Reptile</option>
                        <option>Autre NAC</option>
                      </select>
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Date souhaitée" icon={<CalendarDays className="h-4 w-4" />}>
                      <input
                        required
                        type="date"
                        min={tomorrow}
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </Field>
                    <Field label="Heure préférée" icon={<Clock4 className="h-4 w-4" />}>
                      <select
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="" disabled>
                          Choisir…
                        </option>
                        <option>Matin (8h - 12h)</option>
                        <option>Après-midi (14h - 17h)</option>
                        <option>Fin de journée (17h - 20h)</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Motif de la consultation">
                    <textarea
                      rows={3}
                      placeholder="Décrivez brièvement le motif…"
                      className="w-full resize-none rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </Field>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <PawPrint className="h-5 w-5" />
                        Réserver mon rendez-vous
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    Vos données sont confidentielles et ne sont pas partagées.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Field({
  label,
  icon,
  children,
}: {
  label: string
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground">
        {icon ? <span className="text-primary">{icon}</span> : null}
        {label}
      </span>
      {children}
    </label>
  )
}
