'use client';

import { useState, useEffect } from 'react';

export default function SubscriptionForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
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

    const element = document.getElementById('contact');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitted(true);
    setIsSubmitting(false);
    setEmail('');
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Get Notified When We Launch
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Be among the first to experience the future of property viewing. 
            Join our exclusive waitlist and get early access to VirtuEstate.
          </p>

          <div className="max-w-2xl mx-auto">
            {!isSubmitted ? (
              <form id="newsletter-subscription" onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full px-6 py-4 rounded-full text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300"
                      disabled={isSubmitting}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        Subscribing...
                      </>
                    ) : (
                      <>
                        Subscribe Now
                        <div className="w-5 h-5 flex items-center justify-center">
                          <i className="ri-arrow-right-line"></i>
                        </div>
                      </>
                    )}
                  </button>
                </div>

                {error && (
                  <div className="bg-red-500/20 border border-red-300 text-red-100 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                <p className="text-blue-100 text-sm">
                  By subscribing, you agree to receive launch updates and exclusive offers. 
                  We respect your privacy and won't spam you.
                </p>
              </form>
            ) : (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-green-500 rounded-full mx-auto mb-4">
                  <i className="ri-check-line text-2xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                <p className="text-blue-100">
                  You've been successfully added to our waitlist. 
                  We'll notify you as soon as VirtuEstate launches!
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setEmail('');
                  }}
                  className="mt-4 text-blue-200 hover:text-white transition-colors duration-300 whitespace-nowrap cursor-pointer"
                >
                  Subscribe another email
                </button>
              </div>
            )}
          </div>

          <div className={`mt-16 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-4">
                  <i className="ri-gift-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Early Access</h4>
                <p className="text-blue-100">Get exclusive early access to all features</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-4">
                  <i className="ri-discount-percent-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Special Offers</h4>
                <p className="text-blue-100">Receive exclusive discounts and promotions</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-4">
                  <i className="ri-vip-crown-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">VIP Support</h4>
                <p className="text-blue-100">Priority customer support and assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}