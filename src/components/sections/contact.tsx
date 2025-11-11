'use client';

import Section, { SectionTitle } from '@/components/common/section';
import { Button } from '@/components/ui/button';
import { CONTACT_SECTION, PERSONAL_DETAILS } from '@/lib/data';
import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  return (
    <Section id="contact" className="text-center">
      <div className="flex flex-col items-center gap-6">
        <SectionTitle>Get In Touch</SectionTitle>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {CONTACT_SECTION.text}
        </p>
        <div className="flex gap-4">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button variant="outline" size="icon" asChild>
              <a
                href={PERSONAL_DETAILS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button variant="outline" size="icon" asChild>
              <a
                href={PERSONAL_DETAILS.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button variant="outline" size="icon" asChild>
              <a href={`mailto:${PERSONAL_DETAILS.email}`} aria-label="Email">
                <Mail />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
