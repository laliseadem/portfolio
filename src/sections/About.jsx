import { Code2, Layers, Sparkles, Users } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const highlights = [
  {
    icon: Code2,
    title: 'Clean, Readable Code',
    description:
      'Writing modular React components and maintainable JavaScript with a strong focus on fundamentals.',
    accent: 'text-primary bg-primary/10',
  },
  {
    icon: Layers,
    title: 'Full-Stack Mindset',
    description:
      'Exploring how frontend interfaces connect with APIs, databases, and scalable backend architecture.',
    accent: 'text-accent bg-accent/10',
  },
  {
    icon: Sparkles,
    title: 'Thoughtful UI/UX',
    description:
      'Crafting responsive, accessible layouts with smooth animations and clear visual hierarchy.',
    accent: 'text-primary bg-primary/10',
  },
  {
    icon: Users,
    title: 'Collaborative Spirit',
    description:
      'Communicating clearly, welcoming code reviews, and learning quickly alongside fellow engineers.',
    accent: 'text-accent bg-accent/10',
  },
];

const techStack = [
  'React.js',
  'JavaScript (ES6+)',
  'Tailwind CSS',
  'C# / .NET 10',
  'PostgreSQL',
  'EF Core',
  'Git & GitHub',
  'REST APIs',
];

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Narrative */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 leading-tight">
                Turning curiosity into{' '}
                <span className="font-serif italic text-primary">practical software</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I&apos;m a Software Engineering student dedicated to understanding how modern web
                applications work from the ground up. Rather than relying on black-box shortcuts, I
                enjoy breaking problems down into clear, reusable components.
              </p>
              <p>
                My current focus is sharpening my skills in React, responsive design with Tailwind
                CSS, and software engineering best practices—building projects that solve real,
                everyday problems.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="pt-2">
              <h3 className="text-sm font-semibold text-foreground mb-3">Core Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-medium rounded-full glass text-muted-foreground hover:text-foreground hover:border-primary/40 hover:-translate-y-0.5 transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Highlight Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 100}>
                  <div className="h-full glass rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary/10">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${item.accent}`}>
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
