# Sea Website - Ocean Conservation Landing Page

An immersive, educational landing page about the ocean, designed to inspire awareness and action for ocean conservation.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles + CSS variables
├── components/            # React components
│   ├── sections/         # Page sections (Hero, Footer, etc.)
│   ├── ui/               # Reusable UI components
│   └── effects/          # 3D/animations (Three.js, GSAP)
├── lib/                  # Utilities
│   ├── utils.ts          # Helper functions
│   └── constants.ts     # Constants & config
├── public/               # Static assets
│   ├── images/          # Images
│   ├── videos/          # Video files
│   └── fonts/           # Custom fonts
├── website-guidelines/   # Project documentation
└── website-section/      # Section specifications
```

## 🎨 Design System

All design tokens are defined in `website-guidelines/STYLE_GUIDE.md`. The design system includes:

- **Colors**: Deep ocean blues with accent lighting
- **Typography**: Playfair Display (headlines), Inter (body), Cinzel (accent)
- **Components**: Buttons, Cards, Inputs, Links, Container
- **Effects**: Gradients, glows, blur, parallax
- **Animations**: Smooth, cinematic transitions

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Three.js** - 3D effects and immersive visuals
- **GSAP** - Advanced animations and scroll effects
- **React Hook Form** - Form handling

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📚 Documentation

- [`PROJECT_REQUIREMENTS.md`](./website-guidelines/PROJECT_REQUIREMENTS.md) - Project overview and requirements
- [`STYLE_GUIDE.md`](./website-guidelines/STYLE_GUIDE.md) - Complete design system
- [`tasks.md`](./website-guidelines/tasks.md) - Implementation tasks and progress

## 🎯 Development Status

**Phase 1: Project Setup** ✅ Complete
- Next.js 14 with TypeScript
- All dependencies installed
- Project structure created
- Global styles and design system configured
- Base UI components created
- Root layout configured

**Phase 2: Build Sections** 🚧 In Progress
- Sections will be built according to specifications in `website-section/`

## 📄 License

ISC

