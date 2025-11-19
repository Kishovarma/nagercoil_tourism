import { Waves, MapPin, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Places', id: 'places' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contributor', id: 'contributor' },
  ];

  return (
    <footer className="bg-gradient-to-r from-cyan-700 via-blue-700 to-teal-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Waves className="h-8 w-8" />
              <span className="text-2xl font-bold">Nagercoil</span>
            </div>
            <p className="text-white/80 mb-4">
              Discover the beauty where mountains meet the ocean. Experience the rich heritage and natural wonders of Nagercoil.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-white/80 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Visit Us</h3>
            <div className="space-y-3 text-white/80">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                <span>Nagercoil, Kanyakumari District, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 flex-shrink-0" />
                <span>+91 63834 90905</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 flex-shrink-0" />
                <span>info@nagercoiltourism.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/80">
            &copy; 2025 Nagercoil Tourism. Crafted with passion for travelers.
          </p>
        </div>
      </div>
    </footer>
  );
}
