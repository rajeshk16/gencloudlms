import { AnimatedHeroSection } from "@/components/animated-hero-section"
import { StatsSection } from "@/components/stats-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { PricingSection } from "@/components/pricing-section"
import { OwnershipPlansSection } from "@/components/ownership-plans-section"
import { FeaturesGridSection } from "@/components/features-grid-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { DemoFormSection } from "@/components/demo-form-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <AnimatedHeroSection />
      <div id="reviews">
        <StatsSection />
        <TestimonialsSection />
      </div>
      <div id="features">
        <WhyChooseSection />
        <FeaturesGridSection />
      </div>
      <div id="pricing">
        <PricingSection />
        <OwnershipPlansSection />
      </div>
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      <div id="demo-form">
        <DemoFormSection />
      </div>
      <FAQSection />
      <Footer />
    </main>
  )
}
