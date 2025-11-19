import { MapPin, Users, Building2, Mountain } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">About Nagercoil</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The land where mountains embrace the ocean, and heritage meets modernity
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Nagercoil, derived from "Nagaraja Kovil" (Temple of the Serpent King), is a historic city in the southernmost part of India. This picturesque city serves as the administrative headquarters of Kanyakumari district in Tamil Nadu.
                </p>
                <p>
                  Known for its unique geographical position at the confluence of the Western Ghats and the coastal plains, Nagercoil enjoys a pleasant climate throughout the year. The city is a perfect blend of ancient temples, colonial architecture, and natural beauty.
                </p>
                <p>
                  The city has been a significant center of trade and culture for centuries, with influences from various dynasties including the Cheras, Pandyas, and the Travancore Kingdom. Today, it stands as a vibrant city that honors its heritage while embracing progress.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
                <MapPin className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Location</h3>
                <p className="text-white/90">
                  Located in Kanyakumari District, Tamil Nadu, just 20 km from the southern tip of India. Strategically positioned between the Arabian Sea and Western Ghats.
                </p>
              </div>

              <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
                <Users className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Culture</h3>
                <p className="text-white/90">
                  A melting pot of Tamil and Kerala cultures, with rich traditions in arts, music, and cuisine. Home to diverse religious communities living in harmony.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Key Facts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Established</h3>
                <p className="text-gray-600">Ancient Heritage City</p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Altitude</h3>
                <p className="text-gray-600">Sea Level to 1000m</p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-br from-blue-500 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Population</h3>
                <p className="text-gray-600">225,000+ residents</p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-br from-cyan-500 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mountain className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Climate</h3>
                <p className="text-gray-600">Pleasant Year-round</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 rounded-2xl shadow-xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Experience the Magic</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              From ancient temples to pristine beaches, from lush mountains to vibrant markets - Nagercoil offers an unforgettable journey through nature, culture, and spirituality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
