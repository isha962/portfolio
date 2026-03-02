# Portfolio Deployment Guide

## Project Overview

This is a modern, dark-themed single-page portfolio website built with:
- **Next.js 16** (App Router)
- **React 19** with TypeScript
- **Tailwind CSS v4**
- **shadcn/ui** components
- **Framer Motion** for animations
- **Three.js** for shader-based background effects

## Quick Start

### Installation

```bash
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with dark mode
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles and animations
├── components/
│   └── ui/
│       ├── animated-hero.tsx              # Hero section with rotating titles
│       ├── animated-shader-background.tsx # Three.js aurora background
│       ├── container-scroll-animation.tsx # Scroll animation wrapper
│       ├── display-cards.tsx              # Project cards component
│       ├── button.tsx                     # shadcn button
│       ├── badge.tsx                      # shadcn badge
│       └── card.tsx                       # shadcn card
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Features

### 1. **Animated Background**
- Three.js shader-based aurora effect
- Responsive to window resize
- Smooth performance with requestAnimationFrame

### 2. **Hero Section**
- Rotating titles with smooth animations
- Call-to-action buttons
- Contact buttons (email, phone)
- Responsive typography

### 3. **About Section**
- Personal introduction
- Skills grid layout
- Responsive design

### 4. **Resume Section**
- Education timeline
- Work experience with achievements
- Download PDF button
- Scroll-triggered animations

### 5. **Projects Section**
- Featured projects with icons
- Hover effects with gradient overlays
- Links to GitHub repositories
- Responsive grid layout

### 6. **Contact Section**
- Contact information display
- Copy-to-clipboard functionality
- Contact form (client-side)
- Social media links (LinkedIn, GitHub)

## Customization

### Update Personal Information

Edit `/app/page.tsx`:

```typescript
// Hero section
name="Your Name"
tagline="Your tagline"
email="your@email.com"
phone="+1 (XXX) XXX-XXXX"

// Rotating titles
rotatingTitles={[
  "Your Title 1",
  "Your Title 2",
  "Your Title 3",
]}

// Projects
const projects = [
  {
    title: "Project Name",
    description: "Project description",
    href: "https://github.com/username/repo",
    icon: "🎯",
  },
  // Add more projects...
];
```

### Modify Colors

Edit `/app/globals.css` to change the color scheme:

```css
.dark {
  --primary: oklch(0.922 0 0);
  --secondary: oklch(0.269 0 0);
  /* Update other colors as needed */
}
```

### Update Metadata

Edit `/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Name - Portfolio",
  description: "Your description",
};
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Click "Deploy"

Vercel will automatically detect Next.js and configure everything.

### Option 2: Netlify

1. Build the project: `npm run build`
2. Connect your GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

### Option 3: Self-Hosted (VPS/Dedicated Server)

1. Build the project: `npm run build`
2. Upload the entire `portfolio` folder to your server
3. Install Node.js on the server
4. Run: `npm install --production`
5. Start with: `npm start`

Use PM2 for process management:
```bash
npm install -g pm2
pm2 start "npm start" --name "portfolio"
pm2 startup
pm2 save
```

### Option 4: Docker

Create a `Dockerfile`:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## Environment Variables

Currently, no environment variables are required. If you add external APIs in the future, create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=https://api.example.com
```

## Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting with dynamic imports
- ✅ CSS-in-JS with Tailwind (no runtime overhead)
- ✅ Responsive design for all devices
- ✅ Smooth animations with GPU acceleration

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Build Errors

If you encounter TypeScript errors:
```bash
npm run build -- --verbose
```

### Port Already in Use

If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```

### Missing Dependencies

Reinstall all dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

## License

This portfolio is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Tailwind CSS docs](https://tailwindcss.com/docs)
3. Check [shadcn/ui components](https://ui.shadcn.com)

---

**Last Updated:** March 2, 2026
