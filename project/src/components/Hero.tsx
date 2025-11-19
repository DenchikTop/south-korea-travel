import { Calendar } from 'lucide-react';

type HeroProps = {
  title: string;
  subtitle: string;
  backgroundImage: string;
};

export default function Hero({ title, subtitle, backgroundImage }: HeroProps) {
  return (
    <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-800/60 to-blue-900/70"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">{title}</h1>
        <p className="text-xl md:text-2xl mb-8 text-blue-100">{subtitle}</p>
        <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-xl flex items-center space-x-2 mx-auto">
          <Calendar className="w-6 h-6" />
          <span>Посмотреть доступность</span>
        </button>
      </div>
    </div>
  );
}
