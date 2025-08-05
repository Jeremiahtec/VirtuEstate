'use client';

import { useState, useEffect } from 'react';

export default function FeatureSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('features');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: 'ri-360-line',
      title: '360° Property Tours',
      description: 'Experience properties like never before with immersive 360-degree virtual tours. Walk through every room and explore every corner from the comfort of your home.',
      image: 'https://readdy.ai/api/search-image?query=360%20degree%20virtual%20reality%20property%20tour%20with%20VR%20headset%20and%20immersive%20real%20estate%20viewing%20experience%2C%20modern%20technology%20for%20home%20exploration%2C%20clean%20professional%20setup%20with%20virtual%20reality%20equipment%20and%20property%20visualization%2C%20futuristic%20real%20estate%20technology&width=400&height=300&seq=feature-1&orientation=landscape'
    },
    {
      icon: 'ri-calendar-check-line',
      title: 'Book Viewings Instantly',
      description: 'Schedule property viewings with just a few clicks. Our intelligent booking system connects you with available agents and properties in real-time.',
      image: 'https://readdy.ai/api/search-image?query=Modern%20calendar%20app%20interface%20showing%20property%20viewing%20appointments%2C%20clean%20mobile%20scheduling%20system%20with%20real%20estate%20bookings%2C%20professional%20appointment%20management%20dashboard%20with%20blue%20and%20white%20design%2C%20contemporary%20booking%20platform&width=400&height=300&seq=feature-2&orientation=landscape'
    },
    {
      icon: 'ri-chat-3-line',
      title: 'Direct Agent Chat',
      description: 'Connect instantly with certified real estate agents. Get answers to your questions, negotiate deals, and receive expert guidance throughout your property journey.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20real%20estate%20agent%20using%20modern%20chat%20application%20for%20client%20communication%2C%20clean%20messaging%20interface%20with%20property%20listings%2C%20contemporary%20customer%20service%20technology%20for%20real%20estate%2C%20mobile%20chat%20platform%20with%20blue%20accent%20colors&width=400&height=300&seq=feature-3&orientation=landscape'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Revolutionary Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover why VirtuEstate is transforming how people buy, sell, and explore properties across Nigeria.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative overflow-hidden rounded-xl mb-6">
                <img 
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <div className="w-14 h-14 flex items-center justify-center bg-blue-100 rounded-full mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <i className={`${feature.icon} text-2xl text-blue-600 group-hover:text-white transition-colors duration-300`}></i>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300 whitespace-nowrap cursor-pointer flex items-center gap-2">
                  Learn More
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-arrow-right-line"></i>
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}