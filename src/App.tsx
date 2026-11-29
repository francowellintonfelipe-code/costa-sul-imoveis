import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PropertyGrid from '@/components/PropertyGrid';
import PropertyModal from '@/components/PropertyModal';
import WhyChooseUs from '@/components/WhyChooseUs';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';
import ItemsPanel from '@/components/ItemsPanel';
import { AuthProvider } from '@/context/AuthContext';
import { SocketProvider } from '@/context/SocketContext';
import AlertToast from '@/components/AlertToast';
import { properties, type Property, type PropertyType, type Purpose } from '@/data/properties';

function AppContent() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchType, setSearchType] = useState<PropertyType | 'Todos'>('Todos');
  const [searchPurpose, setSearchPurpose] = useState<Purpose>('Comprar');
  const [authOpen, setAuthOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  const scrollToSection = (section: string) => {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearch = (type: PropertyType | 'Todos', _purpose: Purpose) => {
    setSearchType(type);
    scrollToSection('imoveis');
  };

  const handleCardClick = useCallback((property: Property) => {
    setSelectedProperty(property);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header
        onNavigate={scrollToSection}
        onLogin={() => setAuthOpen(true)}
        onOpenPanel={() => setPanelOpen(true)}
      />
      <Hero
        onSearch={handleSearch}
        searchType={searchType}
        searchPurpose={searchPurpose}
        setSearchType={setSearchType}
        setSearchPurpose={setSearchPurpose}
      />
      <PropertyGrid
        properties={properties}
        filterType={searchType}
        filterPurpose={searchPurpose}
        onCardClick={handleCardClick}
      />
      <WhyChooseUs />
      <Footer />
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
      {authOpen && (
        <AuthModal
          onClose={() => setAuthOpen(false)}
          onSuccess={() => {
            setAuthOpen(false);
            setPanelOpen(true);
          }}
        />
      )}
      {panelOpen && <ItemsPanel onClose={() => setPanelOpen(false)} />}
      <AlertToast />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <AppContent />
      </SocketProvider>
    </AuthProvider>
  );
}
