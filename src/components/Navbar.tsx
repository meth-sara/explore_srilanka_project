import { MapPin, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <MapPin className="w-8 h-8 text-teal-600" />
            <span className="text-xl font-bold text-gray-800">Explore Sri Lanka</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className={`${
                currentPage === 'home'
                  ? 'text-teal-600 font-semibold'
                  : 'text-gray-600 hover:text-teal-600'
              } transition-colors`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-600 hover:text-teal-600 transition-colors"
            >
              Places
            </button>
            <button
              onClick={() => {}}
              className="text-gray-600 hover:text-teal-600 transition-colors"
            >
              Contact
            </button>
          </div>

          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => {
                onNavigate('home');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left text-gray-600 hover:text-teal-600 py-2"
            >
              Home
            </button>
            <button
              onClick={() => {
                onNavigate('home');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left text-gray-600 hover:text-teal-600 py-2"
            >
              Places
            </button>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-left text-gray-600 hover:text-teal-600 py-2"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
