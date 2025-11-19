import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ClientManagement from './components/ClientManagement';
import SpecialOffers from './components/SpecialOffers';
import BookingModal from './components/BookingModal';
import TourInfoModal from './components/TourInfoModal';
import { Tour } from './lib/supabase';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [infoTour, setInfoTour] = useState<Tour | null>(null);

  const viewConfig = {
    home: {
      title: 'Что выбрать для себя?',
      subtitle: 'Откройте красоту и культуру Южной Кореи',
      backgroundImage: 'https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg',
      category: 'seoul_tours',
    },
    temple: {
      title: 'Священные прогулки по храмам',
      subtitle: 'Путешествие сквозь древние буддистские храмы и мирные святилища',
      backgroundImage: 'https://images.pexels.com/photos/3680316/pexels-photo-3680316.jpeg',
      category: 'temple_walks',
    },
    activities: {
      title: 'Активные приключения',
      subtitle: 'Испытайте захватывающие приключения и культурные занятия',
      backgroundImage: 'https://images.pexels.com/photos/5850616/pexels-photo-5850616.jpeg',
      category: 'activities',
    },
    private: {
      title: 'Приватные эксклюзивные туры',
      subtitle: 'Персонализированные впечатления специально для вас',
      backgroundImage: 'https://images.pexels.com/photos/7534555/pexels-photo-7534555.jpeg',
      category: 'private_tours',
    },
  };

  const handleBookTour = (tour: Tour) => {
    setSelectedTour(tour);
  };

  const renderContent = () => {
    if (currentView === 'agency') {
      return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Портал туристического агентства</h1>
              <p className="text-lg text-gray-600">Управляйте вашими клиентами и бронированиями</p>
            </div>
            <ClientManagement />
          </div>
        </div>
      );
    }

    if (currentView === 'offers') {
      return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
          <div className="max-w-7xl mx-auto px-4">
            <SpecialOffers onBook={handleBookTour} onInfo={setInfoTour} />
          </div>
        </div>
      );
    }

    const config = viewConfig[currentView as keyof typeof viewConfig];

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="pt-20">
          <Hero
            title={config.title}
            subtitle={config.subtitle}
            backgroundImage={config.backgroundImage}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <CategorySection
            category={config.category}
            onBook={handleBookTour}
            onInfo={setInfoTour}
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      {renderContent()}
      {infoTour && (
        <TourInfoModal
          tour={infoTour}
          onClose={() => setInfoTour(null)}
          onBook={handleBookTour}
          onNavigateToAgency={() => setCurrentView('agency')}
        />
      )}
      {selectedTour && (
        <BookingModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
    </>
  );
}

export default App;
