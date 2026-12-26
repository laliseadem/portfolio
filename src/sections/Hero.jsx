import { ArrowDown, ArrowRight, Mail, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons';
import { Button } from '@/components/Button';

const ambientDots = [
  { top: '18%', left: '12%', size: 'w-2 h-2', color: 'bg-primary/50', delay: '0s' },
  { top: '30%', right: '14%', size: 'w-2.5 h-2.5', color: 'bg-accent/50', delay: '0.4s' },
  { bottom: '28%', left: '18%', size: 'w-1.5 h-1.5', color: 'bg-accent/40', delay: '0.8s' },
  { bottom: '22%', right: '22%', size: 'w-2 h-2', color: 'bg-primary/40', delay: '1.2s' },
];

const socialLinks = [
  { icon: GithubIcon, href: 'https://github.com/laliseadem', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Mail, href: '#contact', label: 'Email' },
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={`${import.meta.env.BASE_URL}hero.png`}
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/85 to-background" />
      </div>

      {/* Ambient Turquoise & Purple Glows */}
      <div className="absolute top-1/4 -left-24 w-80 h-80 rounded-full bg-primary/15 blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 rounded-full bg-accent/15 blur-3xl pointer-events-none animate-pulse-glow" />

      {/* Subtle Floating Dots */}
      {ambientDots.map((dot, index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{ top: dot.top, left: dot.left, right: dot.right, bottom: dot.bottom, animationDelay: dot.delay }}
          className={`absolute rounded-full ${dot.size} ${dot.color} animate-pulse pointer-events-none`}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
              <Sparkles size={16} />
              <span>Software Engineering Student &bull; Open to Opportunities</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Aspiring{' '}
              <span className="bg-gradient-to-r from-primary via-teal-300 to-accent bg-clip-text text-transparent animate-gradient-x">
                Software Developer
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-semibold text-muted-foreground mt-3">
                Building Meaningful Solutions
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Hi, I&apos;m <span className="text-foreground font-medium">Lalise Adem Wado</span>. I design and build
              responsive, user-focused web applications with React, JavaScript, and modern CSS—turning
              ideas into clean, reliable software.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="#projects" size="lg">
                View My Work
                <ArrowRight size={18} />
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                Contact Me
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-4">
              <span className="text-sm text-muted-foreground mr-1">Connect:</span>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="p-2.5 rounded-full glass text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Profile Card */}
          <div className="lg:col-span-5 flex justify-center animate-fade-in">
            <div className="relative w-full max-w-sm animate-float">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-primary/40 via-accent/30 to-primary/20 blur-xl opacity-70 animate-pulse-glow" />
              <div className="relative glass-strong rounded-3xl p-4 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-secondary">
                  <img
                    src={`${import.meta.env.BASE_URL}profile-pcs.jpeg`}
                    alt="Portrait of Lalise Adem Wado, Software Engineering student"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Focus</p>
                      <p className="text-sm font-semibold text-foreground">Full-Stack &amp; UI Engineering</p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={18} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
