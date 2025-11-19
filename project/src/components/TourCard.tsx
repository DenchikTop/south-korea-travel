import { Heart, Info } from 'lucide-react';
import { Tour } from '../lib/supabase';

type TourCardProps = {
  tour: Tour;
  onBook: (tour: Tour) => void;
  onInfo: (tour: Tour) => void;
};

export default function TourCard({ tour, onBook, onInfo }: TourCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden group cursor-pointer" onClick={() => onInfo(tour)}>
        <img
          src={tour.image_url}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <Info className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <button className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
          <Heart className="w-5 h-5 text-blue-600" />
        </button>
        {tour.featured && (
          <div className="absolute top-4 left-4 bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-xs font-bold">
            ИЗБРАННОЕ
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{tour.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tour.description}</p>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm text-gray-500">Длительность</div>
            <div className="text-sm font-semibold text-gray-800">{tour.duration}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">От</div>
            <div className="text-2xl font-bold text-blue-600">${tour.price}</div>
          </div>
        </div>
        <button
          onClick={() => onBook(tour)}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Забронировать
        </button>
      </div>
    </div>
  );
}
