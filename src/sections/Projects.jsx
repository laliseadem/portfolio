import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/BrandIcons';
import { Reveal } from '@/components/Reveal';

const projects = [
  {
    title: 'Personal Developer Portfolio',
    category: 'Web & React',
    description:
      'A responsive dark-mode portfolio built with React 19, Vite 8, and Tailwind CSS v4—featuring glassmorphism UI, IntersectionObserver scroll-reveal animations, category-filtered projects, and an interactive testimonial carousel.',
    image: `${import.meta.env.BASE_URL}hero.png`,
    tags: ['React 19', 'Vite 8', 'Tailwind CSS v4', 'Lucide React'],
    githubUrl: 'https://github.com/laliseadem/Portfolio',
  },
  {
    title: 'CleanPro — Dry Cleaning Management System',
    category: 'Enterprise & DB',
    description:
      'A 4-layer commercial desktop ERP built with .NET 10, DevExpress WinForms 26.2, EF Core 10, and PostgreSQL 18—featuring order workflows, polymorphic pricing strategies, 7 interactive reports, DPAPI security, and an AI Assistant with live PostgreSQL fallback.',
    image: `${import.meta.env.BASE_URL}projects/project1.jpeg`,
    tags: ['.NET 10', 'C#', 'PostgreSQL 18', 'EF Core 10', 'DevExpress'],
    githubUrl: 'https://github.com/laliseadem/CleanPro-DryCleaningManagement',
  },
  {
    title: 'ML.NET Image Classifier',
    category: 'AI & ML',
    description:
      'A Windows Forms machine learning app using ML.NET and MobileNetV2 transfer learning to train models directly in code, classify images with per-class confidence bars, run batch folder predictions, and export results to CSV.',
    image: `${import.meta.env.BASE_URL}projects/project2.jpeg`,
    tags: ['C#', '.NET 10', 'ML.NET', 'TensorFlow'],
    githubUrl: 'https://github.com/laliseadem/YMH219-ImageClassifier',
  },
  {
    title: 'Real-Time Face Recognition',
    category: 'AI & ML',
    description:
      'A computer vision desktop application built with OpenCvSharp4 featuring Haar Cascade face detection, histogram equalization, multi-sample face capture, and custom LBPH model training with confidence scoring.',
    image: `${import.meta.env.BASE_URL}projects/project3.jpeg`,
    tags: ['C#', '.NET 10', 'OpenCvSharp4', 'Computer Vision'],
    githubUrl: 'https://github.com/laliseadem/YMH219-FaceRecognition',
  },
  {
    title: 'Multilingual Dictionary & Translator',
    category: 'Desktop & API',
    description:
      'An asynchronous Windows Forms translator supporting 14 languages via the MyMemory REST API, complete with alternative dictionary meanings, persistent JSON history, .txt export, and System.Speech text-to-speech playback.',
    image: `${import.meta.env.BASE_URL}projects/project4.jpeg`,
    tags: ['C#', '.NET 10', 'HttpClient', 'REST API', 'System.Speech'],
    githubUrl: 'https://github.com/laliseadem/YMH219-Translator',
  },
];

const categories = ['All', 'Web & React', 'Enterprise & DB', 'AI & ML', 'Desktop & API'];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Projects that{' '}
              <span className="font-serif italic text-primary">solve real problems</span>
            </h2>
            <p className="text-muted-foreground mt-3">
              Software engineering projects from my GitHub—spanning layered .NET &amp; PostgreSQL
              systems, machine learning, computer vision, and API-driven desktop apps.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                      : 'glass text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 100}>
              <article className="h-full group glass rounded-2xl overflow-hidden hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col">
              {/* Project Image */}
              <div className="relative overflow-hidden aspect-video bg-secondary">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-80" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium glass-strong text-primary">
                  {project.category}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} source code on GitHub`}
                        className="p-2 rounded-full glass text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <GithubIcon size={16} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} repository`}
                        className="p-2 rounded-full glass text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
