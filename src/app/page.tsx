import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedWorkGrid } from "@/components/sections/FeaturedWorkGrid";
import { SkillsBentoGrid } from "@/components/sections/SkillsBentoGrid";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedWorkGrid />
      <SkillsBentoGrid />
      <ContactSection />
    </>
  );
}
