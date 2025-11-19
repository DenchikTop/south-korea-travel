import { useEffect, useState } from 'react';
import { supabase, Tour } from '../lib/supabase';
import TourCard from './TourCard';
import { Sparkles, Loader2 } from 'lucide-react';

type SpecialOffersProps = {
  onBook: (tour: Tour) => void;
  onInfo?: (tour: Tour) => void;
};

export default function SpecialOffers({ onBook, onInfo }: SpecialOffersProps) {
  const [featuredTours, setFeaturedTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedTours();
  }, []);

  async function fetchFeaturedTours() {
    setLoading(true);
    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setFeaturedTours(data);
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center justify-center bg-yellow-100 text-yellow-800 px-6 py-2 rounded-full mb-4">
          <Sparkles className="w-5 h-5 mr-2" />
          <span className="font-bold">Ограниченное предложение</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Эксклюзивные туристические пакеты</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Откройте нашу тщательно отобранную коллекцию лучших туров по Южной Корее по специальным ценам
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredTours.map((tour) => (
          <TourCard key={tour.id} tour={tour} onBook={onBook} onInfo={onInfo || (() => {})} />
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
        <h3 className="text-3xl font-bold mb-4">Не нашли то, что ищете?</h3>
        <p className="text-lg mb-6 text-blue-100">
          Позвольте нам создать специальный туристический пакет только для вас
        </p>
        <button className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-300 transition-colors">
          Свяжитесь с нами для пользовательских туров
        </button>
      </div>
    </div>
  );
}
