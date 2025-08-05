'use client';

import { useState, useEffect } from 'react';

export default function TestimonialSection() {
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

    const element = document.getElementById('testimonials');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Adebayo Johnson',
      role: 'Property Investor',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Nigerian%20businessman%20in%20modern%20business%20attire%20smiling%20confidently%2C%20clean%20corporate%20headshot%20with%20neutral%20background%2C%20professional%20portrait%20photography%20for%20real%20estate%20testimonials%2C%20contemporary%20business%20professional%20with%20warm%20expression&width=200&height=200&seq=testimonial-1&orientation=squarish',
      quote: 'VirtuEstate completely transformed my property search experience. I was able to explore over 20 properties in Lagos from my home in Abuja. The 360° tours are incredibly detailed and saved me countless trips. Found my dream home in just two weeks!',
      rating: 5
    },
    {
      name: 'Chioma Okafor',
      role: 'First-time Homebuyer',
      image: 'https://readdy.ai/api/search-image?query=Young%20professional%20Nigerian%20woman%20with%20bright%20smile%20in%20modern%20office%20setting%2C%20confident%20female%20entrepreneur%20headshot%20with%20clean%20background%2C%20professional%20portrait%20for%20real%20estate%20testimonials%2C%20contemporary%20business%20woman%20with%20warm%20personality&width=200&height=200&seq=testimonial-2&orientation=squarish',
      quote: 'As a busy professional, I had limited time to visit properties. VirtuEstate made it so easy to narrow down my choices before scheduling actual visits. The agent chat feature was incredibly helpful, and I got instant responses to all my questions. Highly recommend!',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied customers who have found their perfect properties through VirtuEstate.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-gray-50 rounded-2xl p-8 transition-all duration-1000 transform hover:-translate-y-1 hover:shadow-xl ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 300}ms` }}
            >
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-3 border-blue-100"
                />
                <div>
                  <h4 className="text-xl font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.role}</p>
                </div>
                <div className="ml-auto flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-star-fill text-yellow-400"></i>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-double-quotes-l text-3xl text-blue-200"></i>
                </div>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed italic">
                {testimonial.quote}
              </p>

              <div className="mt-6 flex items-center space-x-4 text-sm text-gray-500">
                <span>Verified Purchase</span>
                <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                <span>2 weeks ago</span>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="inline-flex items-center space-x-8 bg-blue-50 rounded-full px-8 py-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">1,000+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">5,000+</div>
              <div className="text-sm text-gray-600">Properties Listed</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">4.9</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}