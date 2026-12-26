import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const testimonials = [
  {
    quote:
      'Lalise approaches every engineering challenge with genuine curiosity. Instead of rushing to copy a snippet, she takes time to understand the underlying architecture and write clean, reliable code.',
    author: 'Project Mentor',
    role: 'Senior Software Engineer',
  },
  {
    quote:
      'Working alongside Lalise on team projects is always smooth. She communicates clearly, keeps Git branches tidy, and cares deeply about making the user interface intuitive on both mobile and desktop.',
    author: 'Capstone Teammate',
    role: 'Software Engineering Student',
  },
  {
    quote:
      'A fast learner with a strong eye for detail. Lalise turns design feedback into polished, responsive React components remarkably quickly.',
    author: 'Study Group Lead',
    role: 'Full-Stack Developer',
  },
];

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Kind words from{' '}
            <span className="font-serif italic text-primary">peers &amp; mentors</span>
          </h2>
        </div>

        {/* Carousel Card */}
        <Reveal className="max-w-3xl mx-auto">
          <div className="glass-strong rounded-3xl p-8 sm:p-10 relative">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
              <Quote size={24} />
            </div>

            <div key={activeIndex} className="animate-fade-in">
              <blockquote className="text-lg sm:text-xl text-foreground leading-relaxed mb-8 min-h-[100px]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                <div>
                  <p className="font-semibold text-foreground">{current.author}</p>
                  <p className="text-sm text-muted-foreground">{current.role}</p>
                </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="p-2.5 rounded-full glass text-muted-foreground hover:text-foreground hover:border-primary/50 cursor-pointer transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex items-center gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.author}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`View testimonial ${index + 1}`}
                      className={`h-2 rounded-full cursor-pointer transition-all ${
                        index === activeIndex
                          ? 'w-6 bg-primary'
                          : 'w-2 bg-muted-foreground/40 hover:bg-muted-foreground'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="p-2.5 rounded-full glass text-muted-foreground hover:text-foreground hover:border-primary/50 cursor-pointer transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
