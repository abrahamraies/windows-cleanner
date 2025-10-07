import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon, StarIcon, UsersIcon, ClockIcon } from '@heroicons/react/24/solid';

const About: React.FC = () => {
  useEffect(() => {
    // Track page view for Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('config', 'G-9C203ZS7LP', {
        page_title: 'About Us - Crystal Clear Windows',
        page_location: window.location.href,
      });
    }
  }, []);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'Sydney, NSW',
      rating: 5,
      text: 'Exceptional service! My windows have never looked better. Professional, reliable, and great value for money.',
    },
    {
      name: 'David Chen',
      location: 'Melbourne, VIC',
      rating: 5,
      text: 'Been using Crystal Clear Windows for 2 years now. Always punctual, thorough, and reasonably priced.',
    },
    {
      name: 'Emma Thompson',
      location: 'Brisbane, QLD',
      rating: 5,
      text: 'Amazing attention to detail! They cleaned both inside and outside perfectly. Highly recommend!',
    },
  ];

  const stats = [
    { icon: UsersIcon, number: '500+', label: 'Happy Customers' },
    { icon: ClockIcon, number: '15+', label: 'Years Experience' },
    { icon: CheckCircleIcon, number: '99%', label: 'Satisfaction Rate' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Professional Window Cleaning Services in
                <span className="text-blue-200 block">Australia</span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                Crystal clear results for residential and commercial properties. 
                Reliable, affordable, and guaranteed satisfaction.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-center"
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'click', {
                        event_category: 'CTA',
                        event_label: 'Hero Get Free Quote',
                      });
                    }
                  }}
                >
                  Get Free Quote Today
                </Link>
                <a
                  href="tel:+61400123456"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 text-center"
                >
                  Call Now: +61 400 123 456
                </a>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.qHu7ThaLtz4lGDcusfY2owHaFq%3Fcb%3D12%26pid%3DApi&f=1&ipt=d34368a643f3fc6779b3e2d74b253cba47e1092d02a69c393c3b82c64a152755&ipo=images"
                alt="Professional window cleaner working on commercial building windows in Australia"
                className="rounded-xl shadow-2xl w-full h-96 object-cover"
                loading="eager"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="h-5 w-5" />
                    ))}
                  </div>
                  <span className="text-gray-800 font-semibold">4.9/5 Rating</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">Based on 200+ reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-12 w-12 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-lg text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white" id="about-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  About Crystal Clear Windows
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  With over <strong>15 years of experience</strong> in professional window cleaning, 
                  we've built our reputation on delivering exceptional results for both residential 
                  and commercial clients across Australia.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Licensed & Insured</h3>
                    <p className="text-gray-600">
                      Fully licensed Australian business with comprehensive insurance coverage 
                      for your peace of mind.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Eco-Friendly Solutions</h3>
                    <p className="text-gray-600">
                      We use environmentally friendly cleaning products that are safe for 
                      your family, pets, and the environment.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Professional Equipment</h3>
                    <p className="text-gray-600">
                      State-of-the-art equipment and tools ensure streak-free, sparkling 
                      clean windows every time.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Satisfaction Guarantee</h3>
                    <p className="text-gray-600">
                      100% satisfaction guaranteed. If you're not happy with our work, 
                      we'll come back and make it right.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <img
                src="https://images.pexels.com/photos/5767932/pexels-photo-5767932.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Before and after comparison of professional window cleaning results"
                className="rounded-xl shadow-lg w-full h-80 object-cover"
                loading="lazy"
              />
              
              <div className="bg-blue-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center space-x-3">
                    <CheckCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span>Free, no-obligation quotes</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span>Flexible scheduling to suit you</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span>Competitive pricing</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span>Regular maintenance programs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers 
              have to say about our window cleaning services.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-gray-600 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </blockquote>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-500 text-sm">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
              onClick={() => {
                if (typeof gtag !== 'undefined') {
                  gtag('event', 'click', {
                    event_category: 'CTA',
                    event_label: 'Testimonials Section',
                  });
                }
              }}
            >
              Get Your Free Quote Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;