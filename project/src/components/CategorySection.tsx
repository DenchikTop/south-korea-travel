import { useEffect, useState } from 'react';
import { supabase, Tour } from '../lib/supabase';
import TourCard from './TourCard';
import { Loader2 } from 'lucide-react';

type CategorySectionProps = {
  category: string;
  onBook: (tour: Tour) => void;
  onInfo: (tour: Tour) => void;
};

export default function CategorySection({ category, onBook, onInfo }: CategorySectionProps) {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTours();
  }, [category]);

  async function fetchTours() {
    setLoading(true);
    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .eq('category', category)
      .order('featured', { ascending: false });

    if (!error && data) {
      setTours(data);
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} onBook={onBook} onInfo={onInfo} />
      ))}
    </div>
  );
}
