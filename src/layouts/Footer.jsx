import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons';

const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <a href="#" className="text-lg sm:text-xl font-bold tracking-tight hover:text-primary transition-colors">
            Lalise Adem Wado<span className="text-primary">.</span>
          </a>
          <p className="text-xs text-muted-foreground mt-1">
            Lalise Adem Wado &bull; Aspiring Software Developer
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/laliseadem"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full glass text-muted-foreground hover:text-foreground transition-colors"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full glass text-muted-foreground hover:text-foreground transition-colors"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href="#contact"
            aria-label="Contact"
            className="p-2 rounded-full glass text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};
