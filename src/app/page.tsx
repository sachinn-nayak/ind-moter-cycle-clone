import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Models from '@/components/Models';
import Features from '@/components/Features';
import Footer from '@/components/Footer';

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

