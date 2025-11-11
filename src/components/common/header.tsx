'use client';

import { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { PERSONAL_DETAILS } from '@/lib/data';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#writings', label: 'Writings' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const controls = useAnimation();
  const activeId = useScrollSpy(
    navLinks.map((link) => link.href.substring(1)),
    { rootMargin: '-30% 0px -70% 0px' }
  );

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    controls.start({
      opacity: isScrolled ? 1 : 0,
      y: isScrolled ? 0 : -20,
      transition: { duration: 0.3 },
    });
  }, [isScrolled, controls]);

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'top-4' : 'top-0'
      )}
      initial={{ opacity: 0, y: -20 }}
      animate={controls}
    >
      <div
        className={cn(
          'container mx-auto flex items-center justify-between p-2 rounded-full transition-all duration-300',
          isScrolled
            ? 'bg-card/50 backdrop-blur-lg border border-border'
            : 'bg-transparent border-transparent'
        )}
      >
        <a href="#home" className="text-xl font-bold text-primary">
          NR
        </a>
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Button
              key={link.href}
              variant="ghost"
              asChild
              className={cn(
                'transition-colors',
                activeId === link.href.substring(1)
                  ? 'text-primary bg-primary/10'
                  : 'text-foreground'
              )}
            >
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
        </nav>
        <Button asChild>
          <a href={`mailto:${PERSONAL_DETAILS.email}`}>Contact Me</a>
        </Button>
      </div>
    </motion.header>
  );
}
