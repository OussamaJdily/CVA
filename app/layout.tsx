import type React from "react"
import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackToTop } from "@/components/back-to-top"
import { ThreeBackgroundLoader } from "@/components/three-background-loader"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://pattesdecasa.ma"),
  title: {
    default: "Pattes de Casa — Cabinet Vétérinaire à Casablanca",
    template: "%s · Pattes de Casa",
  },
  description:
    "Cabinet vétérinaire moderne au quartier Maârif, Casablanca. Consultations, vaccins, chirurgie, toilettage et pension pour chiens, chats et NAC. Urgences 24/7 et prise de rendez-vous en ligne.",
  keywords: [
    "vétérinaire Casablanca",
    "cabinet vétérinaire Maârif",
    "vaccination chien chat Casablanca",
    "urgences vétérinaires Casa",
    "toilettage Casablanca",
    "pension animaux Casablanca",
  ],
  openGraph: {
    title: "Pattes de Casa — Cabinet Vétérinaire à Casablanca",
    description:
      "Soins, chirurgie, toilettage et pension pour vos compagnons. Une équipe passionnée au cœur de Casablanca.",
    locale: "fr_MA",
    type: "website",
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f5ee" },
    { media: "(prefers-color-scheme: dark)", color: "#1d2a30" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className="bg-background">
      <body className={`${plusJakarta.variable} ${fraunces.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <ThreeBackgroundLoader />
          {/* soft veil over the 3D scene to keep text legible */}
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-[5] bg-[radial-gradient(ellipse_at_center,transparent_0%,color-mix(in_oklab,var(--background)_55%,transparent)_55%,color-mix(in_oklab,var(--background)_85%,transparent)_100%)]"
          />
          <ScrollProgress />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
