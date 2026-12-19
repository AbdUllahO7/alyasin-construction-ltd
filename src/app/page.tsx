import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { VideoShowcaseSection } from "@/components/sections/VideoShowcaseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { StatisticsBand } from "@/components/sections/StatisticsBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection limit={9} />
      <WhyChooseUsSection />
      <FeaturedProjectsSection />
      <BeforeAfterSection />
      <VideoShowcaseSection limit={6} />
      <ProcessSection />
      <TestimonialsSection />
      <StatisticsBand />
      <FaqSection />
      <ContactSection />
    </>
  );
}
