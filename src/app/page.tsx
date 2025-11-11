import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ExperienceSection from '@/components/sections/experience';
import WritingsSection from '@/components/sections/writings';
import ProjectsSection from '@/components/sections/projects';
import AchievementsSection from '@/components/sections/achievements';
import EducationSection from '@/components/sections/education';
import ContactSection from '@/components/sections/contact';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col gap-24">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <WritingsSection />
      <ProjectsSection />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <AchievementsSection />
        <EducationSection />
      </div>
      <ContactSection />
    </div>
  );
}
