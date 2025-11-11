'use client';

import { useEffect, useState } from 'react';
import AnimatedShinyText from './animated-shiny-text';
import { cn } from '@/lib/utils';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mt-24 pb-8 text-center text-muted-foreground">
      <div className="flex items-center justify-center gap-4">
        <AnimatedShinyText
          className={cn(
            'group text-2xl font-bold tracking-tighter text-primary/80 transition-all duration-300 ease-in-out hover:text-primary'
          )}
        >
          NR
        </AnimatedShinyText>
        <p>&copy; {year} Naveen Reddy. All rights reserved.</p>
      </div>
    </footer>
  );
}
