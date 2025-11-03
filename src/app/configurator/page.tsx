import Navigation from '@/components/Navigation';
import ModelConfigurator from '@/components/ModelConfigurator';
import Footer from '@/components/Footer';

export default function ConfiguratorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ModelConfigurator 
        modelName="CHIEFTAIN POWERPLUS"
        basePrice={31499}
      />
      <Footer />
    </main>
  );
}

