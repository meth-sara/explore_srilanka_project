import { Search, MapPinned } from 'lucide-react';
import { useState } from 'react';
import PlaceCard from '../components/PlaceCard';
import { places, Place } from '../data/placesData';

interface HomeProps {
  onSelectPlace: (placeId: number) => void;
}

export default function Home({ onSelectPlace }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);

  const filteredPlaces = places.filter((place) =>
    place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.location.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUseLocation = () => {
    setShowLocationSuggestions(true);
    alert('Location access simulated! Showing nearby places.');
  };

  return (
    <div className="min-h-screen">
      <div
        className="relative h-[600px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Discover Hidden Places of Sri Lanka
          </h1>
          <p className="text-xl text-white mb-8 drop-shadow-md">
            Explore breathtaking destinations from misty mountains to golden beaches
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search places by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-lg"
              />
            </div>
            <button
              onClick={handleUseLocation}
              className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-4 rounded-lg font-semibold transition-colors shadow-lg flex items-center justify-center space-x-2"
            >
              <MapPinned className="w-5 h-5" />
              <span>Use My Location</span>
            </button>
          </div>
        </div>
      </div>

      {showLocationSuggestions && (
        <div className="bg-teal-50 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Places Near You
              </h2>
              <p className="text-gray-600">
                Estimated travel time: 1-3 hours from your location
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            {searchQuery ? 'Search Results' : 'Popular Destinations'}
          </h2>
          <p className="text-gray-600 text-lg">
            {searchQuery
              ? `Found ${filteredPlaces.length} place${filteredPlaces.length !== 1 ? 's' : ''}`
              : 'Explore the most beautiful places Sri Lanka has to offer'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlaces.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              onClick={() => onSelectPlace(place.id)}
            />
          ))}
        </div>

        {filteredPlaces.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-xl">
              No places found matching "{searchQuery}"
            </p>
          </div>
        )}
      </div>

      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Why Visit Sri Lanka?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-6">
              <div className="text-5xl mb-4">🏖️</div>
              <h3 className="text-xl font-bold mb-3">Beautiful Beaches</h3>
              <p className="text-gray-300">
                Pristine coastlines with crystal clear waters and golden sands
              </p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🏔️</div>
              <h3 className="text-xl font-bold mb-3">Stunning Mountains</h3>
              <p className="text-gray-300">
                Breathtaking peaks, lush tea plantations, and misty highlands
              </p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold mb-3">Rich Culture</h3>
              <p className="text-gray-300">
                Ancient temples, colonial architecture, and vibrant traditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
