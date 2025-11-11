'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import Section, { SectionTitle } from '@/components/common/section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WORK_EXPERIENCE } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ExperienceSection() {
  return (
    <Section id="experience">
      <div className="flex flex-col items-center gap-12">
        <SectionTitle>Work Experience</SectionTitle>
        <div className="relative w-full max-w-4xl">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
          {WORK_EXPERIENCE.map((job, index) => (
            <motion.div
              key={index}
              className="relative mb-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
              transition={{ duration: 0.5 }}
            >
              <div
                className={`flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <div
                  className={`w-1/2 ${
                    index % 2 === 0 ? 'pr-8' : 'pl-8'
                  } relative`}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-center">
                    <div className="h-4 w-4 rounded-full bg-primary border-4 border-background absolute -translate-x-1/2 left-1/2"></div>
                  </div>
                  <Card className="glow-card bg-card/50 backdrop-blur-sm glowing-border">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-bold">{job.company}</CardTitle>
                        <Badge variant="secondary">{job.duration}</Badge>
                      </div>
                      <p className="text-primary font-semibold">{job.role}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        {job.tasks.map((task, i) => (
                          <li key={i}>{task}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
