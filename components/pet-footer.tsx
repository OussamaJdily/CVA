"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, Facebook, Mail, Send, MapPin, Phone, Clock } from "lucide-react"

export function PetFooter() {
  const [email, setEmail] = React.useState("")
  const [done, setDone] = React.useState(false)

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="#" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <PawIcon className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-semibold">Pattes de Casa</span>
                <span className="text-xs text-muted-foreground">Cabinet Vétérinaire · Maârif</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Cabinet vétérinaire moderne à Casablanca. Soins, chirurgie, toilettage et pension pour chiens,
              chats et NAC — avec douceur et transparence depuis 2013.
            </p>

            {/* Newsletter */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (email) setDone(true)
              }}
              className="mt-6 max-w-sm"
            >
              <label className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Conseils & actus santé
              </label>
              <div className="mt-2 flex overflow-hidden rounded-full border border-border bg-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre email"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none"
                  aria-label="Adresse email"
                />
                <button
                  type="submit"
                  className="flex items-center gap-1.5 bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {done ? "Inscrit !" : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      OK
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">1 newsletter par mois. Pas de spam.</p>
            </form>

            <div className="mt-6 flex gap-3">
              {[
                { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { icon: Mail, href: "mailto:bonjour@pattesdecasa.ma", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.div key={label} whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-foreground/80 transition hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
              Cabinet
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link href="#services" className="hover:text-primary">Services</Link></li>
              <li><Link href="#a-propos" className="hover:text-primary">À propos</Link></li>
              <li><Link href="#equipe" className="hover:text-primary">Notre équipe</Link></li>
              <li><Link href="#temoignages" className="hover:text-primary">Avis clients</Link></li>
              <li><Link href="#faq" className="hover:text-primary">FAQ</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>Consultations</li>
              <li>Vaccinations</li>
              <li>Chirurgie</li>
              <li>Toilettage</li>
              <li>Pension</li>
              <li>Urgences 24/7</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>12, Rue d&apos;Alger<br />Maârif, Casablanca 20330</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="tel:+212522264400" className="hover:text-primary">+212 522 26 44 00</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="mailto:bonjour@pattesdecasa.ma" className="hover:text-primary">
                  bonjour@pattesdecasa.ma
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 flex-shrink-0 text-primary" />
                <span>Lun – Sam · 8h – 20h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Pattes de Casa — Cabinet Vétérinaire. Tous droits réservés.
          </p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-primary">Mentions légales</Link>
            <Link href="#" className="hover:text-primary">Confidentialité</Link>
            <Link href="#" className="hover:text-primary">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function PawIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <ellipse cx="6" cy="9" rx="2" ry="2.6" />
      <ellipse cx="10" cy="5.5" rx="2" ry="2.6" />
      <ellipse cx="14" cy="5.5" rx="2" ry="2.6" />
      <ellipse cx="18" cy="9" rx="2" ry="2.6" />
      <path d="M12 11.5c-3 0-5.5 2.5-5.5 5.2 0 1.7 1.3 3.1 3 3.1 1 0 1.7-.4 2.5-.8.8.4 1.5.8 2.5.8 1.7 0 3-1.4 3-3.1 0-2.7-2.5-5.2-5.5-5.2z" />
    </svg>
  )
}
