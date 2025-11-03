import Navigation from '@/components/layout/Navigation';
import Hero from '@/components/sections/Hero';
import Models from '@/components/sections/Models';
import Features from '@/components/sections/Features';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Models />
      <Features />
      <Footer />
    </main>
  );
}
