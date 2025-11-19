import { Github, Linkedin, Mail, Heart, Coffee } from "lucide-react";
import contributor from "../images/contributor_potrait.jpg";

export default function Contributor() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <div className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Meet the Developer
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The creative mind behind this Nagercoil tourism experience
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-cyan-500 via-blue-600 to-teal-600"></div>

            <div className="px-8 pb-12">
              <div className="flex flex-col items-center -mt-20 mb-8">
                <div className="w-40 h-40 rounded-full overflow-hidden shadow-2xl border-8 border-white">
                  <img
                    src={contributor}
                    alt="Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-gray-800 mb-3">
                  Priyadharshini Senthilkumar
                </h2>
                <p className="text-xl text-gray-600 mb-4">
                  Full Stack Developer & Tourism Enthusiast
                </p>
                <div className="flex justify-center gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg"
                  >
                    <Github className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg"
                  >
                    <Mail className="h-6 w-6" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                    <Heart className="h-6 w-6 text-cyan-600 mr-2" />
                    About Me
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    A passionate developer dedicated to showcasing the beauty
                    and culture of Nagercoil through modern web technologies. I
                    believe in creating digital experiences that inspire people
                    to explore and appreciate the rich heritage of South India.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                    <Coffee className="h-6 w-6 text-teal-600 mr-2" />
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "React",
                      "TypeScript",
                      "Tailwind CSS",
                      "Vite",
                      "Lucide Icons",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  Project Vision
                </h3>
                <p className="text-gray-600 leading-relaxed text-center max-w-3xl mx-auto mb-6">
                  This website was created with love to promote the beautiful
                  city of Nagercoil and its surrounding attractions. The goal is
                  to provide travelers with an immersive digital experience that
                  captures the essence of this remarkable destination,
                  encouraging them to visit and explore the natural beauty,
                  cultural heritage, and spiritual significance of the region.
                </p>
              </div>

              <div className="mt-8 bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 rounded-2xl p-8 text-white text-center">
                <Coffee className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Let's Connect</h3>
                <p className="text-white/90 mb-6">
                  Have questions about the website or want to collaborate? Feel
                  free to reach out!
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="mailto:your.email@example.com"
                    className="px-6 py-3 bg-white text-blue-600 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg"
                  >
                    Send Email
                  </a>
                  <a
                    href="#"
                    className="px-6 py-3 bg-white/20 backdrop-blur-md text-white rounded-full font-semibold hover:scale-105 transition-transform duration-300 border border-white/30"
                  >
                    View Portfolio
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 flex items-center justify-center gap-2">
              Made with <Heart className="h-5 w-5 text-red-500 fill-red-500" />{" "}
              for Nagercoil
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
