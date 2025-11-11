import Section, { SectionTitle } from '@/components/common/section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ACHIEVEMENTS } from '@/lib/data';
import { Award } from 'lucide-react';

export default function AchievementsSection() {
  return (
    <Section id="achievements" className="py-12 md:py-0">
      <div className="flex flex-col gap-8">
        <SectionTitle className="text-2xl md:text-3xl">Achievements</SectionTitle>
        <div className="flex flex-col gap-6">
          {ACHIEVEMENTS.map((achievement, index) => (
            <Card key={index} className="bg-card/50 border-border/50">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                <Award className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg font-semibold">{achievement.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{achievement.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
