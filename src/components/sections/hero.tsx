'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import FloatingIcons from '@/components/icons/floating-icons';
import { PERSONAL_DETAILS, HERO_SECTION } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Section from '../common/section';

const avatar = PlaceHolderImages.find((img) => img.id === 'avatar');

export default function HeroSection() {
  return (
    <Section id="home" className="pt-32 md:pt-48 pb-24">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12 relative">
        <FloatingIcons />
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          {avatar && (
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
              <Image
                src={avatar.imageUrl}
                alt={avatar.description}
                width={400}
                height={400}
                priority
                className="rounded-full object-cover border-4 border-primary/50 shadow-2xl shadow-primary/20"
                data-ai-hint={avatar.imageHint}
              />
            </div>
          )}
        </motion.div>
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4">
            Hi, I’m <span className="text-primary">{PERSONAL_DETAILS.name}</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground whitespace-pre-line mb-6">
            {HERO_SECTION.headline}
          </p>
          <p className="text-primary font-semibold text-lg mb-8">
            {HERO_SECTION.subText}
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <Button size="lg" asChild>
              <a href={PERSONAL_DETAILS.resume} target="_blank" rel="noreferrer">
                View Resume
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
