import { useState } from 'react';
import { X, MapPin, Clock, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { Tour } from '../lib/supabase';

type TourInfoModalProps = {
  tour: Tour | null;
  onClose: () => void;
  onBook: (tour: Tour) => void;
  onNavigateToAgency: () => void;
};

const tourGalleries: { [key: string]: string[] } = {
  'seoul-city-discovery': [
    'https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg',
    'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg',
    'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg',
  ],
  'dmz-border': [
    'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg',
    'https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg',
    'https://images.pexels.com/photos/6567375/pexels-photo-6567375.jpeg',
  ],
  'bukchon-hanok': [
    'https://images.pexels.com/photos/6325007/pexels-photo-6325007.jpeg',
    'https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg',
    'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg',
  ],
  'bulguksa-temple': [
    'https://images.pexels.com/photos/3680316/pexels-photo-3680316.jpeg',
    'https://images.pexels.com/photos/4666750/pexels-photo-4666750.jpeg',
    'https://images.pexels.com/photos/3849167/pexels-photo-3849167.jpeg',
  ],
  'haeinsa-temple': [
    'https://images.pexels.com/photos/3849167/pexels-photo-3849167.jpeg',
    'https://images.pexels.com/photos/3680316/pexels-photo-3680316.jpeg',
    'https://images.pexels.com/photos/4666750/pexels-photo-4666750.jpeg',
  ],
  'jogyesa-temple': [
    'https://images.pexels.com/photos/4666750/pexels-photo-4666750.jpeg',
    'https://images.pexels.com/photos/3680316/pexels-photo-3680316.jpeg',
    'https://images.pexels.com/photos/3849167/pexels-photo-3849167.jpeg',
  ],
  'jeju-island-hiking': [
    'https://images.pexels.com/photos/5850616/pexels-photo-5850616.jpeg',
    'https://images.pexels.com/photos/6567375/pexels-photo-6567375.jpeg',
    'https://images.pexels.com/photos/5934498/pexels-photo-5934498.jpeg',
  ],
  'han-river-kayaking': [
    'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
    'https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg',
    'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg',
  ],
  'nami-island': [
    'https://images.pexels.com/photos/6567375/pexels-photo-6567375.jpeg',
    'https://images.pexels.com/photos/5850616/pexels-photo-5850616.jpeg',
    'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
  ],
  'korean-cooking': [
    'https://images.pexels.com/photos/1907244/pexels-photo-1907244.jpeg',
    'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg',
    'https://images.pexels.com/photos/5737455/pexels-photo-5737455.jpeg',
  ],
  'busan-coastal': [
    'https://images.pexels.com/photos/7534555/pexels-photo-7534555.jpeg',
    'https://images.pexels.com/photos/5850616/pexels-photo-5850616.jpeg',
    'https://images.pexels.com/photos/6567375/pexels-photo-6567375.jpeg',
  ],
  'seoul-night-tour': [
    'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg',
    'https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg',
    'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg',
  ],
};

export default function TourInfoModal({ tour, onClose, onBook, onNavigateToAgency }: TourInfoModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!tour) return null;

  const tourKey = tour.title.toLowerCase().replace(/\s+/g, '-');
  const images = tourGalleries[tourKey] || [tour.image_url];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const tourDetails = {
    'Буддистские святыни': 'Глубоко погруженье в древние буддистские традиции и медитативные практики',
    'Активный туризм': 'Захватывающие приключения и активные занятия',
    'Историческое наследие': 'Откройте богатую историю и культурное наследие Южной Кореи',
    'Городской опыт': 'Исследуйте вибрирующие города с современными достопримечательностями',
    'Приватный опыт': 'Эксклюзивное внимание и персонализированное обслуживание',
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">{tour.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="relative bg-gray-900 rounded-xl overflow-hidden h-96">
            <img
              src={images[currentImageIndex]}
              alt={`${tour.title} - ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-800" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-gray-800" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentImageIndex
                          ? 'bg-white w-6'
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center text-blue-600 mb-2">
                <Clock className="w-5 h-5 mr-2" />
                <span className="font-semibold">Длительность</span>
              </div>
              <p className="text-gray-800 font-bold">{tour.duration}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center text-green-600 mb-2">
                <Users className="w-5 h-5 mr-2" />
                <span className="font-semibold">Группы</span>
              </div>
              <p className="text-gray-800 font-bold">До 20 человек</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="flex items-center text-yellow-600 mb-2">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="font-semibold">Цена</span>
              </div>
              <p className="text-gray-800 font-bold">${tour.price} на человека</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Описание</h3>
              <p className="text-gray-600 leading-relaxed">{tour.description}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Что включено</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Профессиональный гид на русском языке
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Транспортировка на комфортном автобусе
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Входные билеты на все мероприятия
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Страховка и 24/7 техническая поддержка
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Лучше всего для</h3>
              <div className="flex flex-wrap gap-2">
                {['Первый визит', 'Семьи', 'Путешественники', 'Любители культуры'].map((tag) => (
                  <span
                    key={tag}
                    className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-gray-700">
              <span className="font-bold text-blue-600">💡 Совет:</span> Бронирование за 48 часов дает
              скидку 10%. Нажмите кнопку ниже для добавления в базу клиентов и оформления бронирования.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => {
                onNavigateToAgency();
                onClose();
              }}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Добавить в базу клиентов
            </button>
            <button
              onClick={() => {
                onBook(tour);
                onClose();
              }}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Забронировать сейчас
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
