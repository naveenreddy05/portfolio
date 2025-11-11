'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { HTMLMotionProps } from 'framer-motion';

interface SectionProps extends HTMLMotionProps<'section'> {
  children: React.ReactNode;
  className?: string;
  id: string;
}

export default function Section({
  children,
  className,
  id,
  ...props
}: SectionProps) {
  return (
    <motion.section
      id={id}
      className={cn('w-full py-12 md:py-24', className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.section>
  );
}

interface SectionTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function SectionTitle({ children, className, ...props }: SectionTitleProps) {
  return (
    <h2
      className={cn(
        'text-3xl font-bold tracking-tight text-center sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground',
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
}
