import {
  ArrowLeft,
  MapPin,
  Star,
  DollarSign,
  Navigation,
  Hotel,
  Utensils,
  Map,
} from 'lucide-react';
import { useState } from 'react';
import ImageCarousel from '../components/ImageCarousel';
import FoodOrderModal from '../components/FoodOrderModal';
import HotelBookingModal from '../components/HotelBookingModal';
import { Place } from '../data/placesData';

interface PlaceDetailsProps {
  place: Place;
  onBack: () => void;
  onSelectPlace: (placeId: number) => void;
}

export default function PlaceDetails({
  place,
  onBack,
  onSelectPlace,
}: PlaceDetailsProps) {
  const [selectedRestaurant, setSelectedRestaurant] = useState<{
    name: string;
  } | null>(null);
  const [selectedHotel, setSelectedHotel] = useState<{
    name: string;
    price: number;
  } | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ImageCarousel images={place.images} alt={place.name} />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-800 mb-2">
                    {place.name}
                  </h1>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <span>{place.location.address}</span>
                  </div>
                </div>
                <span className="bg-teal-100 text-teal-800 px-4 py-2 rounded-full font-semibold">
                  {place.category}
                </span>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {place.longDescription}
              </p>

              <div className="border-t pt-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Navigation className="w-6 h-6 text-teal-600" />
                  <h2 className="text-2xl font-bold text-gray-800">How to Reach</h2>
                </div>
                <p className="text-gray-700 leading-relaxed">{place.howToReach}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
              <div className="flex items-center space-x-2 mb-6">
                <Map className="w-6 h-6 text-teal-600" />
                <h2 className="text-2xl font-bold text-gray-800">Video Tour</h2>
              </div>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src={place.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
              <div className="flex items-center space-x-2 mb-6">
                <MapPin className="w-6 h-6 text-teal-600" />
                <h2 className="text-2xl font-bold text-gray-800">Location</h2>
              </div>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src={`https://www.google.com/maps?q=${place.location.lat},${place.location.lng}&z=14&output=embed`}
                  className="w-full h-full"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-teal-600" />
                <span>Nearby Beautiful Places</span>
              </h3>
              <div className="space-y-4">
                {place.nearbyPlaces.map((nearbyPlace) => (
                  <div
                    key={nearbyPlace.id}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => onSelectPlace(nearbyPlace.id)}
                  >
                    <img
                      src={nearbyPlace.image}
                      alt={nearbyPlace.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">
                        {nearbyPlace.name}
                      </h4>
                      <p className="text-sm text-gray-600">{nearbyPlace.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <Utensils className="w-5 h-5 text-teal-600" />
                <span>Nearby Restaurants</span>
              </h3>
              <div className="space-y-4">
                {place.restaurants.map((restaurant) => (
                  <div
                    key={restaurant.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h4 className="font-semibold text-gray-800 mb-1">
                      {restaurant.name}
                    </h4>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">
                        {restaurant.cuisine}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">
                          {restaurant.rating}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setSelectedRestaurant({ name: restaurant.name })
                      }
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-semibold transition-colors"
                    >
                      Order Food
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <Hotel className="w-5 h-5 text-teal-600" />
                <span>Nearby Hotels</span>
              </h3>
              <div className="space-y-4">
                {place.hotels.map((hotel) => (
                  <div
                    key={hotel.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h4 className="font-semibold text-gray-800 mb-1">
                      {hotel.name}
                    </h4>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1 text-teal-600 font-bold">
                        <DollarSign className="w-4 h-4" />
                        <span>{hotel.price}/night</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">
                          {hotel.rating}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setSelectedHotel({ name: hotel.name, price: hotel.price })
                      }
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-semibold transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedRestaurant && (
        <FoodOrderModal
          isOpen={!!selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
          restaurantName={selectedRestaurant.name}
        />
      )}

      {selectedHotel && (
        <HotelBookingModal
          isOpen={!!selectedHotel}
          onClose={() => setSelectedHotel(null)}
          hotelName={selectedHotel.name}
          price={selectedHotel.price}
        />
      )}
    </div>
  );
}
