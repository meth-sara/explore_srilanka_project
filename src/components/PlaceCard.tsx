import { ArrowRight, MapPin } from 'lucide-react';
import { Place } from '../data/placesData';

interface PlaceCardProps {
  place: Place;
  onClick: () => void;
}

export default function PlaceCard({ place, onClick }: PlaceCardProps) {
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      onClick={onClick}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {place.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{place.name}</h3>
        <div className="flex items-start space-x-2 text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
          <p className="text-sm">{place.location.address}</p>
        </div>
        <p className="text-gray-600 mb-4 line-clamp-2">{place.description}</p>
        <button className="flex items-center space-x-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors group">
          <span>Explore</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
