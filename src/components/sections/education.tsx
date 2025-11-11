import Section, { SectionTitle } from '@/components/common/section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EDUCATION } from '@/lib/data';
import { GraduationCap } from 'lucide-react';

export default function EducationSection() {
  return (
    <Section id="education" className="py-12 md:py-0">
      <div className="flex flex-col gap-8">
        <SectionTitle className="text-2xl md:text-3xl">Education</SectionTitle>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-4">
              <GraduationCap className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="text-lg font-semibold">{EDUCATION.degree}</CardTitle>
                <p className="text-muted-foreground">{EDUCATION.institution}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-muted-foreground">{EDUCATION.duration}</p>
            <p className="font-medium">CGPA: {EDUCATION.cgpa}</p>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
