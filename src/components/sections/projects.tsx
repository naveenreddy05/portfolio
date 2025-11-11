'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Section, { SectionTitle } from '@/components/common/section';
import { FEATURED_PROJECTS } from '@/lib/data';
import { summarizeProjectArchitecture } from '@/ai/flows/summarize-project-architecture';

type Project = (typeof FEATURED_PROJECTS)[number];

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
};

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSummarize = async (project: Project) => {
    setSelectedProject(project);
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeProjectArchitecture({ projectDescription: project.description });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error summarizing project:', error);
      setSummary('Sorry, I couldn\'t generate a summary at this moment.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Section id="projects">
        <div className="flex flex-col items-center gap-12">
          <SectionTitle>Featured Projects</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {FEATURED_PROJECTS.map((project, index) => (
              <motion.div
                key={project.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={cardVariants}
              >
                <Card className="h-full flex flex-col glow-card bg-card/50 backdrop-blur-sm glowing-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{project.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      onClick={() => handleSummarize(project)}
                      className="w-full"
                    >
                      <Sparkles className="mr-2 h-4 w-4 text-primary" />
                      Summarize Architecture
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Dialog open={!!selectedProject} onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}>
        <DialogContent className="max-w-2xl bg-background/80 backdrop-blur-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProject?.title}</DialogTitle>
            <DialogDescription className="pt-2">
              AI-generated architecture summary.
            </DialogDescription>
          </DialogHeader>
          <div className="prose prose-invert max-h-[60vh] overflow-y-auto pr-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-32">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <p>{summary}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
