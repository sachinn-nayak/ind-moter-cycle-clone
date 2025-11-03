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
│   ├── app/
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx         # Homepage
│   │   └── globals.css      # Global styles
│   └── components/
│       ├── Navigation.tsx   # Navigation bar
│       ├── Hero.tsx         # Hero section
│       ├── Models.tsx       # Model showcase
│       ├── Features.tsx     # Features section
│       └── Footer.tsx       # Footer component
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
- **Models**: Update the models array in `src/components/Models.tsx`
- **Content**: Modify component files to update text and images

## Technologies Used

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React](https://reactjs.org/)

