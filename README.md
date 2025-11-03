# Indian Motorcycle Website Clone

A modern, responsive website clone of Indian Motorcycle built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Beautiful, modern UI matching Indian Motorcycle's design
- 📱 Fully responsive design for all devices
- ⚡ Built with Next.js 14 App Router
- 🎯 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 🚀 Optimized performance

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── configurator/
│   │   │   └── page.tsx              # Configurator page
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Homepage
│   │   └── globals.css                # Global styles
│   ├── components/                   # React components
│   │   ├── layout/                   # Layout components
│   │   │   ├── Navigation/
│   │   │   │   └── index.tsx          # Main navigation
│   │   │   └── Footer/
│   │   │       └── index.tsx          # Footer component
│   │   ├── sections/                 # Page sections
│   │   │   ├── Hero/
│   │   │   │   └── index.tsx          # Hero section
│   │   │   ├── Models/
│   │   │   │   └── index.tsx          # Models showcase
│   │   │   └── Features/
│   │   │       └── index.tsx          # Features section
│   │   └── configurator/              # Configurator components
│   │       └── ModelConfigurator/
│   │           └── index.tsx           # Main configurator
│   ├── lib/                           # Utility functions & constants
│   │   ├── constants.ts               # App constants (models, footer links)
│   │   └── configurator.ts            # Configurator utilities
│   └── types/                         # TypeScript type definitions
│       └── configurator.ts            # Configurator types
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Build for Production

```bash
npm run build
npm start
```

## Customization

- **Colors**: Edit `tailwind.config.ts` to customize the color scheme
- **Models**: Update the models array in `src/lib/constants.ts`
- **Configurator Options**: Modify types and utilities in `src/types/configurator.ts` and `src/lib/configurator.ts`
- **Content**: Modify component files to update text and images

## Technologies Used

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React](https://reactjs.org/)

