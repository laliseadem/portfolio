# Lalise Adem Wado — Personal Portfolio

A responsive, dark-themed personal portfolio website built with **React**, **Vite**, **Tailwind CSS v4**, and **Lucide React**.

> **Aspiring Software Developer | Building Meaningful Solutions**

## Features

- **Responsive Navigation** — Fixed glassmorphism navbar with scroll detection and animated mobile menu.
- **Hero Section** — Introduction, custom studio portrait, floating card animation, and social links.
- **About & Experience** — Software engineering background at Firat University, core technologies, and timeline milestones.
- **Projects Showcase** — Interactive category filtering (`All`, `Enterprise & DB`, `AI & ML`, `Desktop & API`) featuring real GitHub repositories.
- **Testimonials & Contact** — Interactive testimonial carousel and a controlled React contact form.
- **Scroll-Reveal Animations** — Custom `IntersectionObserver`-based `Reveal` component and CSS keyframe animations with `prefers-reduced-motion` support.

## Tech Stack

- **Frontend:** React 19, JavaScript (ES6+)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React & custom SVG brand icons

## Project Structure

```text
dev-pesonal-portifolio/
├── public/
│   ├── projects/          # Project preview images
│   ├── hero.png           # Hero background image
│   └── profile-photo.jpg  # Portfolio portrait
├── src/
│   ├── components/        # Reusable UI (Button, BrandIcons, Reveal)
│   ├── layouts/           # Navbar and Footer
│   ├── sections/          # Hero, About, Projects, Experience, Testimonials, Contact
│   ├── App.jsx
│   ├── index.css          # Tailwind v4 theme tokens & animations
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## Contact

- **GitHub:** [github.com/laliseadem](https://github.com/laliseadem)
- **Email:** [laliseadem8@gmail.com](mailto:laliseadem8@gmail.com)
