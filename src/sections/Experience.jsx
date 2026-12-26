import { Award, Briefcase, Calendar, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const experiences = [
  {
    period: '2024 – Present',
    role: 'B.Sc. in Software Engineering',
    organization: 'Firat University',
    type: 'Education',
    icon: GraduationCap,
    description:
      'Studying data structures, algorithms, object-oriented programming, database systems, and software architecture.',
    highlights: ['Data Structures & Algorithms', 'Web Engineering', 'Team Capstone Projects'],
  },
  {
    period: '2025 – Present',
    role: 'Frontend & React Self-Directed Builder',
    organization: 'Personal Portfolio & Open Projects',
    type: 'Projects',
    icon: Briefcase,
    description:
      'Building real-world web interfaces from scratch using React, Vite, and Tailwind CSS v4 while practicing clean component design.',
    highlights: ['React Hooks & State', 'Responsive Design', 'Component Architecture'],
  },
  {
    period: '2024',
    role: 'Collaborative Hackathon & Peer Coding',
    organization: 'Student Developer Community',
    type: 'Community',
    icon: Award,
    description:
      'Partnered with fellow students to prototype web tools under tight deadlines, practicing Git workflows and code reviews.',
    highlights: ['Git & Pull Requests', 'Rapid Prototyping', 'UI Accessibility'],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      {/* Subtle Ambient Accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl mb-14">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Journey &amp; Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Learning by{' '}
            <span className="font-serif italic text-primary">building &amp; shipping</span>
          </h2>
          <p className="text-muted-foreground mt-3">
            My academic foundation and hands-on development milestones as I grow into a full-stack
            software engineer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-8 before:absolute before:left-5 md:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-border">
          {experiences.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.role} delay={index * 120} className="relative pl-14 md:pl-16">
                {/* Timeline Dot */}
                <div className="absolute left-0 top-1 w-10 h-10 md:w-12 md:h-12 rounded-full glass-strong border border-primary/40 flex items-center justify-center text-primary">
                  <Icon size={20} />
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-6 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      <Calendar size={12} />
                      {item.period}
                    </span>
                    <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mt-3">{item.role}</h3>
                  <p className="text-sm text-primary/90 font-medium mb-3">{item.organization}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground border border-border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
