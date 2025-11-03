import Navigation from '@/components/layout/Navigation';
import ModelConfigurator from '@/components/configurator/ModelConfigurator';
import Footer from '@/components/layout/Footer';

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
