import { MapPin, Clock, Camera, Star } from 'lucide-react';

export default function Places() {
  const attractions = [
    {
      name: 'Kanyakumari',
      description: 'The southernmost tip of India where three oceans meet - Bay of Bengal, Arabian Sea, and Indian Ocean. Famous for stunning sunrises and sunsets.',
      highlights: ['Vivekananda Rock Memorial', 'Thiruvalluvar Statue', 'Sunrise & Sunset Views'],
      distance: '20 km from Nagercoil',
      category: 'Coastal'
    },
    {
      name: 'Padmanabhapuram Palace',
      description: 'A magnificent wooden palace showcasing Kerala architecture. Once the seat of the rulers of Travancore, now a protected monument.',
      highlights: ['Ancient Architecture', 'Museum', 'Mural Paintings'],
      distance: '35 km from Nagercoil',
      category: 'Heritage'
    },
    {
      name: 'Thiruparappu Waterfalls',
      description: 'A spectacular waterfall on the Kodayar River, creating a natural pool perfect for bathing. Surrounded by lush greenery.',
      highlights: ['Natural Pool', 'Shiva Temple', 'Scenic Beauty'],
      distance: '55 km from Nagercoil',
      category: 'Nature'
    },
    {
      name: 'Nagaraja Temple',
      description: 'The ancient serpent temple from which Nagercoil derives its name. A significant pilgrimage site with unique Dravidian architecture.',
      highlights: ['Ancient Temple', 'Serpent Deity', 'Religious Significance'],
      distance: 'Within City',
      category: 'Spiritual'
    },
    {
      name: 'Mathur Aqueduct',
      description: 'An engineering marvel, this aqueduct is one of the longest and tallest in Asia, offering panoramic views of the surrounding landscape.',
      highlights: ['Engineering Wonder', 'Panoramic Views', 'Photography'],
      distance: '25 km from Nagercoil',
      category: 'Engineering'
    },
    {
      name: 'Sanguthurai Beach',
      description: 'A serene and less crowded beach perfect for relaxation. Known for its clean shores and peaceful atmosphere.',
      highlights: ['Pristine Beach', 'Peaceful Atmosphere', 'Swimming'],
      distance: '18 km from Nagercoil',
      category: 'Coastal'
    },
    {
      name: 'Chitharal Jain Monuments',
      description: 'Ancient rock-cut cave temples dating back to the 9th century, featuring beautiful Jain sculptures and inscriptions.',
      highlights: ['Rock-cut Caves', 'Ancient Sculptures', 'Historical Site'],
      distance: '50 km from Nagercoil',
      category: 'Heritage'
    },
    {
      name: 'Muttom Beach',
      description: 'A picturesque beach with unique rock formations and a historic lighthouse. Less commercialized, ideal for nature lovers.',
      highlights: ['Lighthouse', 'Rock Formations', 'Sunset Views'],
      distance: '35 km from Nagercoil',
      category: 'Coastal'
    }
  ];

  const categories = ['All', 'Coastal', 'Heritage', 'Nature', 'Spiritual', 'Engineering'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">Places to Visit</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore the magnificent attractions that make Nagercoil a must-visit destination
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 text-gray-700 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white font-medium"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {attractions.map((place, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              >
                <div className="h-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-teal-600"></div>
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">{place.name}</h3>
                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm font-medium">
                      {place.category}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {place.description}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-5 w-5 text-cyan-600 mr-3 flex-shrink-0" />
                      <span className="font-medium">{place.distance}</span>
                    </div>

                    <div className="flex items-start text-gray-700">
                      <Star className="h-5 w-5 text-cyan-600 mr-3 flex-shrink-0 mt-1" />
                      <div className="flex flex-wrap gap-2">
                        {place.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 rounded-full text-sm"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-5 w-5 mr-2" />
                      <span className="text-sm">Open daily</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Camera className="h-5 w-5 mr-2" />
                      <span className="text-sm">Photo-friendly</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 rounded-2xl shadow-xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Plan Your Perfect Itinerary</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Each destination offers unique experiences. Take your time to explore the rich tapestry of culture, nature, and heritage that Nagercoil has to offer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
