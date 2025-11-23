# Yusuke Portfolio

A modern portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Modern Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **MDX Content**: Easy project management via markdown files
- **Static Export**: Optimized for GitHub Pages deployment
- **Responsive Design**: Works on desktop and mobile
- **Fast Performance**: Minimal JavaScript bundle

## Project Structure

```
portfolio/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout with header/footer
│   │   └── page.tsx      # Home page
│   ├── components/       # React components
│   │   ├── Header.tsx    # Navigation header
│   │   ├── Hero.tsx      # Profile section
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SocialLinks.tsx
│   │   └── Footer.tsx
│   ├── content/
│   │   └── projects/     # MDX project files
│   └── lib/
│       ├── projects.ts   # Project loader
│       ├── siteConfig.ts # Site configuration
│       └── utils.ts      # Utility functions
├── public/
│   ├── images/           # Project and profile images
│   ├── favicon_io/       # Favicon files
│   └── svg/              # SVG icons
└── .github/
    └── workflows/
        └── deploy.yml    # GitHub Actions deployment
```

## Adding a New Project

1. Create a new MDX file in `src/content/projects/`:

```mdx
---
title: "My New Project"
description: "Brief description of the project"
image: "/images/project-image.png"
link: "https://project-url.com"
linkText: "View Project"
tags: ["React", "TypeScript"]
---
```

2. Add the project image to `public/images/`
3. Push to GitHub - the site will auto-deploy

## Development

```bash
# Install dependencies
npm install

# Start dev server (access at http://localhost:3000/Contextofolio.github.io/)
npm run dev

# Build for production
npm run build

# Preview production build
npx serve out
```

## Deployment

The site automatically deploys to GitHub Pages when you push to the `main` branch.

### Manual Setup

1. Go to repository Settings > Pages
2. Set Source to "GitHub Actions"
3. Push any change to trigger deployment

## Configuration

Edit `src/lib/siteConfig.ts` to update:
- Name and bio
- Navigation links
- Social media links
- Publications

## License

MIT
