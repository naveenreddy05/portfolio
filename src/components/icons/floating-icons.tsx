'use client';

import {
  Cloud,
  Code,
  Shield,
  BrainCircuit,
  Database,
  Terminal,
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { LucideProps } from 'lucide-react';

const icons = [
  { component: Cloud, size: 48, x: -200, y: -150, duration: 20 },
  { component: Shield, size: 36, x: 250, y: -100, duration: 18 },
  { component: Code, size: 40, x: -220, y: 120, duration: 22 },
  { component: BrainCircuit, size: 52, x: 180, y: 80, duration: 16 },
  { component: Database, size: 32, x: -100, y: 200, duration: 25 },
  { component: Terminal, size: 44, x: 100, y: -220, duration: 19 },
];

export default function FloatingIcons() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full">
      <div className="relative h-full w-full">
        {icons.map((icon, index) => (
          <motion.div
            key={index}
            initial={{ x: '50%', y: '50%', scale: 0 }}
            animate={{
              x: `calc(50% + ${icon.x}px)`,
              y: `calc(50% + ${icon.y}px)`,
              scale: 1,
            }}
            transition={{
              duration: 1.5,
              delay: index * 0.1,
              ease: 'easeOut',
            }}
            className="absolute"
            style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          >
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: icon.duration,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <icon.component
                className="text-primary/20"
                size={icon.size}
                strokeWidth={1}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
