import { Globe } from 'lucide-react';

type NavigationProps = {
  currentView: string;
  onNavigate: (view: string) => void;
};

export default function Navigation({ currentView, onNavigate }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Туры в Сеул' },
    { id: 'temple', label: 'Храмы' },
    { id: 'activities', label: 'Активности' },
    { id: 'private', label: 'Приватные туры' },
    { id: 'agency', label: 'База клиентов' },
  ];

  return (
    <nav className="bg-blue-600 text-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-yellow-400 rounded-full p-2">
              <Globe className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <div className="text-xl font-bold">HAPPY TOURS</div>
              <div className="text-xs text-blue-200">Откройте Южную Корею</div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium hover:text-yellow-400 transition-colors ${
                  currentView === item.id ? 'text-yellow-400' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => onNavigate('offers')}
              className="bg-yellow-400 text-blue-900 px-6 py-2 rounded-full font-bold text-sm hover:bg-yellow-300 transition-colors"
            >
              Спецпредложения
            </button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => {
              const menu = document.getElementById('mobile-menu');
              menu?.classList.toggle('hidden');
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="hidden md:hidden bg-blue-700 pb-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              onNavigate(item.id);
              document.getElementById('mobile-menu')?.classList.add('hidden');
            }}
            className={`block w-full text-left px-4 py-2 text-sm hover:bg-blue-800 ${
              currentView === item.id ? 'bg-blue-800' : ''
            }`}
          >
            {item.label}
          </button>
        ))}
        <button
          onClick={() => {
            onNavigate('offers');
            document.getElementById('mobile-menu')?.classList.add('hidden');
          }}
          className="block w-full text-left px-4 py-2 text-sm bg-yellow-400 text-blue-900 font-bold mt-2 mx-4 rounded"
        >
          Спецпредложения
        </button>
      </div>
    </nav>
  );
}
