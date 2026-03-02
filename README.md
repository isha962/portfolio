# Isha Kookanapalli Math - Portfolio

A modern, dark-themed single-page portfolio website showcasing professional experience, projects, and skills.

## 🚀 Live Demo

Visit the portfolio at: [https://3000-iw5lb18xqtq2kwp47wpmw-f447d111.us1.manus.computer](https://3000-iw5lb18xqtq2kwp47wpmw-f447d111.us1.manus.computer)

## ✨ Features

- **Animated Aurora Background** - Mesmerizing Three.js shader effects
- **Smooth Scroll Animations** - Framer Motion powered transitions
- **Responsive Design** - Works perfectly on all devices
- **Dark Theme** - Easy on the eyes with beautiful color palette
- **Interactive Components** - Hover effects and smooth interactions
- **Contact Form** - Get in touch directly from the site
- **Social Links** - LinkedIn, GitHub, and email integration

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **3D Graphics:** Three.js
- **Icons:** Lucide React

## 📋 Sections

1. **Hero** - Introduction with rotating job titles
2. **About** - Professional background and skills
3. **Resume** - Education, experience, and achievements
4. **Projects** - Featured projects with descriptions
5. **Contact** - Contact information and message form

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone or download the project
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main portfolio page
│   └── globals.css             # Global styles
├── components/
│   └── ui/
│       ├── animated-hero.tsx
│       ├── animated-shader-background.tsx
│       ├── container-scroll-animation.tsx
│       ├── display-cards.tsx
│       └── [shadcn components]
├── lib/
│   └── utils.ts
├── public/                     # Static files
├── package.json
└── tsconfig.json
```

## 🎨 Customization

### Update Personal Information

Edit `app/page.tsx`:

```typescript
<Hero
  name="Your Name"
  tagline="Your tagline"
  rotatingTitles={["Title 1", "Title 2", "Title 3"]}
  email="your@email.com"
  phone="+1 (XXX) XXX-XXXX"
/>
```

### Modify Colors

Edit `app/globals.css` to change the dark theme colors.

### Add/Remove Projects

Update the `projects` array in `app/page.tsx`.

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`

### Other Platforms

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📱 Responsive Design

- Mobile: 320px and up
- Tablet: 768px and up
- Desktop: 1024px and up
- Large screens: 1280px and up

## ⚡ Performance

- Optimized images
- Code splitting
- CSS-in-JS with Tailwind
- GPU-accelerated animations
- Lazy loading

## 🔧 Available Scripts

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Lint
npm run lint
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

- Email: ik2688@nyu.edu
- Phone: +1 (917) 417-3430
- LinkedIn: [Isha Kookanapalli Math](https://linkedin.com/in/isha-kookanapalli-math-aa4494257)
- GitHub: [@isha962](https://github.com/isha962)

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
