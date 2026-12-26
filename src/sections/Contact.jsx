import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'laliseadem8@gmail.com',
    href: 'mailto:laliseadem8@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Available for Remote & Hybrid',
  },
  {
    icon: Clock,
    label: 'Availability',
    value: 'Open to Internships & Junior Roles',
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 relative">
      {/* Ambient Glow */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Let&apos;s build something{' '}
            <span className="font-serif italic text-primary">meaningful</span>
          </h2>
          <p className="text-muted-foreground mt-3">
            Have a project idea, internship opportunity, or question about my work? Feel free to
            reach out.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Left Column: Contact Info */}
          <Reveal className="lg:col-span-5 space-y-4">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-primary/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm sm:text-base font-medium text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delay={150} className="lg:col-span-7">
            <div className="glass-strong rounded-3xl p-6 sm:p-8">
              {isSubmitted ? (
                <div className="py-10 text-center space-y-4 animate-fade-in">
                  <div className="w-14 h-14 rounded-full bg-primary/15 text-primary flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Message Received!</h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Thanks for reaching out. This form currently demonstrates client-side React
                    state—connect a backend or service like Formspree when deploying live.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Johnson"
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Send Message
                    <Send size={16} />
                  </Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
