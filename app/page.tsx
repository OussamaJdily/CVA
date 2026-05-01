import { SiteNav } from "@/components/site-nav"
import { PetHero } from "@/components/pet-hero"
import { PetTrustBar } from "@/components/pet-trust-bar"
import { PetServices } from "@/components/pet-services"
import { PetAbout } from "@/components/pet-about"
import { PetGallery } from "@/components/pet-gallery"
import { PetTeam } from "@/components/pet-team"
import { PetTestimonials } from "@/components/pet-testimonials"
import { PetEmergency } from "@/components/pet-emergency"
import { PetFaq } from "@/components/pet-faq"
import { PetAppointment } from "@/components/pet-appointment"
import { PetContact } from "@/components/pet-contact"
import { PetFooter } from "@/components/pet-footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <PetHero />
        <PetTrustBar />
        <PetServices />
        <PetAbout />
        <PetGallery />
        <PetTeam />
        <PetTestimonials />
        <PetEmergency />
        <PetFaq />
        <PetAppointment />
        <PetContact />
      </main>
      <PetFooter />
    </div>
  )
}
