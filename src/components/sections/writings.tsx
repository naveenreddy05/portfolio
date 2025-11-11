'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import Section, { SectionTitle } from '@/components/common/section';
import { TECHNICAL_WRITINGS } from '@/lib/data';

type Writing = (typeof TECHNICAL_WRITINGS)[number];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
    },
  }),
};

export default function WritingsSection() {
  const [selectedWriting, setSelectedWriting] = useState<Writing | null>(null);

  return (
    <>
      <Section id="writings">
        <div className="flex flex-col items-center gap-12">
          <SectionTitle>Technical Writings & Publications</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNICAL_WRITINGS.map((writing, index) => (
              <motion.div
                key={writing.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
                onClick={() => setSelectedWriting(writing)}
                className="cursor-pointer"
              >
                <Card className="h-full glow-card bg-card/50 backdrop-blur-sm glowing-border flex items-center justify-center p-6 text-center">
                  <CardContent className="p-0">
                    <p className="font-semibold">{writing.title}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
      <Dialog open={!!selectedWriting} onOpenChange={(isOpen) => !isOpen && setSelectedWriting(null)}>
        <DialogContent className="bg-background/80 backdrop-blur-md">
          <DialogHeader>
            <DialogTitle>{selectedWriting?.title}</DialogTitle>
            <DialogDescription className="pt-2">
              {selectedWriting?.description}
            </DialogDescription>
          </DialogHeader>
          <p>
            This is a placeholder for the full content of the article. In a real
            application, this could link to an external blog post or display the
            full content here.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
