import Section, { SectionTitle } from '@/components/common/section';
import { Button } from '@/components/ui/button';
import { ABOUT_SECTION, PERSONAL_DETAILS } from '@/lib/data';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function AboutSection() {
  return (
    <Section id="about">
      <div className="flex flex-col items-center gap-8">
        <SectionTitle>About Me</SectionTitle>
        <p className="max-w-3xl text-center text-lg text-muted-foreground">
          {ABOUT_SECTION.paragraph}
        </p>
        <div className="flex gap-4">
          <Button variant="outline" size="icon" asChild>
            <a href={PERSONAL_DETAILS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href={PERSONAL_DETAILS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href={`mailto:${PERSONAL_DETAILS.email}`} aria-label="Email">
              <Mail />
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}
