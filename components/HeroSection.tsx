'use client';

import { useState, useEffect } from 'react';
import CountdownTimer from './CountdownTimer';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20luxury%20real%20estate%20property%20with%20beautiful%20architecture%20and%20landscaping%2C%20clean%20minimalist%20background%20with%20soft%20blue%20and%20white%20colors%2C%20aerial%20view%20of%20elegant%20homes%20and%20buildings%20with%20green%20spaces%2C%20professional%20real%20estate%20photography%20style%20with%20natural%20lighting%20and%20contemporary%20design%20elements&width=1920&height=1080&seq=hero-bg&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-white/70"></div>
      
      <div className="relative z-10 container mx-auto px-6 text-left max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Explore Properties
              <span className="block text-blue-600">Virtually</span>
              <span className="text-3xl lg:text-4xl font-normal text-gray-700">
                — Anytime, Anywhere
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover land and homes across Nigeria in 3D without leaving your home. 
              Experience the future of property viewing with immersive virtual tours.
            </p>

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                🚀 Limited Time Launch Offer
              </h3>
              <CountdownTimer />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToFeatures}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
              >
                Explore Now
              </button>
              <a 
                href="https://wa.me/2348123456789" 
                target="_blank" 
                rel="noopener noreferrer"
                className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-whatsapp-line"></i>
                </div>
                Contact via WhatsApp
              </a>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%20smartphone%20displaying%20virtual%20reality%20property%20tour%20app%20interface%20with%203D%20home%20model%2C%20clean%20UI%20design%20with%20blue%20and%20white%20color%20scheme%2C%20professional%20real%20estate%20technology%20visualization%2C%20contemporary%20mobile%20app%20mockup%20with%20property%20listings%20and%20VR%20elements%2C%20high-tech%20real%20estate%20platform%20design&width=600&height=800&seq=hero-phone&orientation=portrait"
                alt="VirtuEstate Mobile App"
                className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                New Launch!
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={scrollToFeatures}
          className="w-8 h-8 flex items-center justify-center text-blue-600 cursor-pointer"
        >
          <i className="ri-arrow-down-line text-2xl"></i>
        </button>
      </div>
    </section>
  );
}