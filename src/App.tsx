import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PlaceDetails from './pages/PlaceDetails';
import { places } from './data/placesData';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'details'>('home');
  const [selectedPlaceId, setSelectedPlaceId] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedPlaceId]);

  const handleSelectPlace = (placeId: number) => {
    setSelectedPlaceId(placeId);
    setCurrentPage('details');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedPlaceId(null);
  };

  const selectedPlace = selectedPlaceId
    ? places.find((p) => p.id === selectedPlaceId)
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onNavigate={handleBackToHome} currentPage={currentPage} />
      <div className="pt-16">
        {currentPage === 'home' && <Home onSelectPlace={handleSelectPlace} />}
        {currentPage === 'details' && selectedPlace && (
          <PlaceDetails
            place={selectedPlace}
            onBack={handleBackToHome}
            onSelectPlace={handleSelectPlace}
          />
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;
