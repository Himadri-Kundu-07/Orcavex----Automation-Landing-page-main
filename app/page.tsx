import { Navigation } from "@/components/landing/navigation"
import { HeroSection } from "@/components/landing/hero-section"
import { SitesSection } from "@/components/landing/sites-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { UseCasesSection } from "@/components/landing/use-cases-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { ContactSection } from "@/components/landing/contact-section"
import { CtaSection } from "@/components/landing/cta-section"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Navigation />
      <HeroSection />
      <SitesSection />
      <HowItWorksSection />
      <UseCasesSection />
      <FeaturesSection />
      <ContactSection />
      <CtaSection />
    </main>
  )
}
