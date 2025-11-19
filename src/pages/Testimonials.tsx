import { Quote, Star, User } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai, Maharashtra',
      image: 'PS',
      rating: 5,
      text: 'Nagercoil exceeded all my expectations! The blend of coastal beauty and mountain landscapes is breathtaking. The Thiruparappu Waterfalls were absolutely stunning, and the local cuisine was delightful. A perfect destination for nature lovers!',
      visit: 'Visited in December 2024'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Bangalore, Karnataka',
      image: 'RK',
      rating: 5,
      text: 'The Padmanabhapuram Palace is a masterpiece of architecture. I was amazed by the intricate woodwork and the historical significance of this place. Nagercoil has so much to offer in terms of heritage and culture. Highly recommended!',
      visit: 'Visited in October 2024'
    },
    {
      name: 'Sarah Johnson',
      location: 'London, UK',
      image: 'SJ',
      rating: 5,
      text: 'As an international traveler, I found Nagercoil to be a hidden gem. The warmth of the local people, the spiritual atmosphere of the temples, and the pristine beaches made my trip unforgettable. The Vivekananda Rock Memorial at nearby Kanyakumari was a highlight!',
      visit: 'Visited in November 2024'
    },
    {
      name: 'Arun Menon',
      location: 'Kochi, Kerala',
      image: 'AM',
      rating: 5,
      text: 'Being from Kerala, I thought I had seen it all, but Nagercoil surprised me! The Mathur Aqueduct is an engineering marvel, and the views are spectacular. The peaceful beaches like Sanguthurai are perfect for a quiet getaway.',
      visit: 'Visited in September 2024'
    },
    {
      name: 'Meera Patel',
      location: 'Ahmedabad, Gujarat',
      image: 'MP',
      rating: 5,
      text: 'A spiritual journey like no other! The Nagaraja Temple has such a serene atmosphere. Combined with visits to the beautiful waterfalls and beaches, this trip rejuvenated my soul. The sunset at Kanyakumari was magical!',
      visit: 'Visited in January 2025'
    },
    {
      name: 'David Chen',
      location: 'Singapore',
      image: 'DC',
      rating: 5,
      text: 'Nagercoil offers incredible value for travelers. The food is authentic and delicious, accommodation is comfortable, and there is so much to explore. The Chitharal Jain Monuments were fascinating. I will definitely return!',
      visit: 'Visited in December 2024'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">What Travelers Say</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real experiences from visitors who have discovered the magic of Nagercoil
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl relative"
              >
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="h-16 w-16 text-cyan-600" />
                </div>

                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{testimonial.name}</h3>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-600 leading-relaxed mb-4 relative z-10">
                  {testimonial.text}
                </p>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500 italic">{testimonial.visit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 rounded-2xl shadow-xl p-8 md:p-12 text-white">
            <div className="text-center">
              <User className="h-16 w-16 mx-auto mb-6 text-white/90" />
              <h2 className="text-3xl font-bold mb-4">Share Your Experience</h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto mb-6">
                Visited Nagercoil? We would love to hear about your journey and experiences!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full text-white border border-white/30">
                  <span className="font-semibold">5000+ Happy Visitors</span>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full text-white border border-white/30">
                  <span className="font-semibold">4.9/5 Average Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
