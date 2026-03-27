import type { TourismItem } from '../../types/tourism';
import { MapPin, Star, Route, Info } from 'lucide-react';

interface TourismCardProps {
  item: TourismItem;
}

export function TourismCard({ item }: TourismCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={item.image || "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=800&auto=format&fit=crop"} 
          alt={item.name} 
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=800&auto=format&fit=crop";
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold rounded-full shadow-sm capitalize inline-block self-start">
            {item.category}
          </span>
          <span className={`px-3 py-1 backdrop-blur-sm text-white text-xs font-bold rounded-full shadow-sm capitalize inline-block self-start ${
            item.budget === 'premium' ? 'bg-morocco-gold/90' :
            item.budget === 'medium' ? 'bg-gray-600/90' : 'bg-green-600/90'
          }`}>
            {item.budget} Budget
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="w-4 h-4 text-morocco-gold fill-current" />
          <span className="font-bold text-sm text-gray-900">{item.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
          {item.name}
        </h3>

        <div className="flex items-center gap-1 text-sm text-gray-500 mb-4">
          <MapPin className="w-4 h-4 text-morocco-red" />
          <span className="line-clamp-1">{item.address}</span>
        </div>

        <p className="text-gray-600 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
          {item.description}
        </p>

        <div className="grid grid-cols-2 gap-3 mt-auto">
          <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold rounded-xl transition-colors text-sm">
            <Info className="w-4 h-4" />
            More Info
          </button>
          <button 
            onClick={() => item.routeUrl && window.open(item.routeUrl, '_blank')}
            disabled={!item.routeUrl}
            className={`flex items-center justify-center gap-2 py-3 font-semibold rounded-xl transition-colors shadow-sm text-sm ${
              item.routeUrl 
                ? 'bg-morocco-red hover:bg-red-700 text-white cursor-pointer' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Route className="w-4 h-4" />
            Route
          </button>
        </div>
      </div>
    </div>
  );
}
