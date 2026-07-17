import { GraduationCap, MapPin, CalendarRange } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { education } from "@/data/site";

export function Education() {
  return (
    <Section id="education">
      <Container>
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="mt-12 flex flex-col gap-6">
          {education.map((edu) => (
            <Reveal key={edu.school}>
              <Card className="flex flex-col gap-6 p-7 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-display text-xl font-semibold">{edu.degree}</h3>
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                      <CalendarRange className="h-4 w-4" /> {edu.startYear} – {edu.endYear}
                    </span>
                  </div>
                  <p className="mt-1 font-medium text-accent">{edu.school}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="h-3.5 w-3.5" /> {edu.location}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Badge variant="accent">GPA {edu.gpa}</Badge>
                  </div>

                  <p className="mt-4 text-sm font-medium text-foreground/80">Relevant Coursework</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <Badge key={course} variant="outline">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
