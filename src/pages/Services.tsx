import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  HomeIcon, 
  BuildingOfficeIcon, 
  SparklesIcon, 
  ShieldCheckIcon,
  ClockIcon,
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

const Services: React.FC = () => {
  useEffect(() => {
    // Track page view for Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('config', 'G-9C203ZS7LP', {
        page_title: 'Our Services - Window Cleaning Australia',
        page_location: window.location.href,
      });
    }
  }, []);

  const services = [
    {
      icon: HomeIcon,
      title: 'Residential Window Cleaning',
      description: 'Professional house window cleaning services for homes across Australia. Inside and outside cleaning with streak-free guarantee.',
      features: ['Interior & exterior windows', 'Screen cleaning', 'Window frame cleaning', 'Sill wiping'],
      image: 'https://images.pexels.com/photos/6195049/pexels-photo-6195049.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 'From $80'
    },
    {
      icon: BuildingOfficeIcon,
      title: 'Commercial Window Cleaning',
      description: 'Reliable commercial window cleaning for offices, retail stores, and businesses. Regular maintenance programs available.',
      features: ['High-rise window cleaning', 'Storefront cleaning', 'Regular maintenance', 'Emergency cleaning'],
      image: 'https://images.pexels.com/photos/5767932/pexels-photo-5767932.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 'From $120'
    },
    {
      icon: SparklesIcon,
      title: 'Deep Clean Service',
      description: 'Comprehensive deep cleaning service for windows that haven\'t been cleaned in a while. Includes frame and sill restoration.',
      features: ['Heavy buildup removal', 'Frame restoration', 'Sill deep clean', 'Glass protection coating'],
      image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.SDXEy-iH4YiyqQZeisPhkwHaEK%3Fcb%3D12%26pid%3DApi&f=1&ipt=4985727a3428c0983af1a01e3b76c59dac07be95884672c213bebe073e18159f&ipo=images',
      price: 'From $150'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Post-Construction Cleaning',
      description: 'Specialized window cleaning service for newly constructed or renovated buildings. Removes construction debris and adhesive residue.',
      features: ['Adhesive removal', 'Paint splash cleaning', 'Debris removal', 'Final polish'],
      image: 'https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 'Quote on request'
    },
  ];

  const features = [
    {
      icon: ClockIcon,
      title: 'Flexible Scheduling',
      description: 'We work around your schedule with early morning, evening, and weekend appointments available.'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Fully Insured',
      description: 'Complete liability insurance and workers compensation for your peace of mind.'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Competitive Pricing',
      description: 'Fair, transparent pricing with no hidden fees. Free quotes for all services.'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Professional Window Cleaning Services
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Comprehensive window cleaning solutions for residential and commercial properties 
              across Australia. Quality results, competitive prices, guaranteed satisfaction.
            </p>
            <Link
              to="/contact"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Window Cleaning Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer a complete range of professional window cleaning services 
              tailored to meet your specific needs and budget.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <div className="aspect-w-16 aspect-h-9 relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.title} - Professional window cleaning service in Australia`}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full font-semibold">
                    {service.price}
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <service.icon className="h-8 w-8 text-blue-600 mr-3" />
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <SparklesIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to="/contact"
                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg font-semibold transition-colors duration-300"
                    onClick={() => {
                      if (typeof gtag !== 'undefined') {
                        gtag('event', 'click', {
                          event_category: 'Service',
                          event_label: service.title,
                        });
                      }
                    }}
                  >
                    Get Quote for {service.title}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              See the Difference
            </h2>
            <p className="text-xl text-gray-600">
              Professional window cleaning results speak for themselves
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                before: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.Kt_f1fjY1TZZNi3tBbPT2QHaH6%3Fcb%3D12%26pid%3DApi&f=1&ipt=1c751311247cab6457f35fdb0a629093864caa5338004ec806e4d4fcafab16c0&ipo=images',
                after: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.tBL1xy9vpnFZVCL6aApCjAHaE6%3Fcb%3D12%26pid%3DApi&f=1&ipt=e6ab66a55d30cbb3b71cac06431ffd158e0ebd2042eaec96001e5e9bc5076cb3&ipo=images',
                title: 'Residential Window Cleaning'
              },
              {
                before: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.9zZnEXnqBMeLAqCLgnAatgHaHQ%3Fcb%3D12%26pid%3DApi&f=1&ipt=bc3faa61dc5d72f5b5360bbcffeedd588400814052d743fb8de22fcc97837135&ipo=images',
                after: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.lYtl91X9yMu_A7EisgDPewHaFj%3Fcb%3D12%26pid%3DApi&f=1&ipt=345985e6aa5e7cb75a093e62c791fb0cc61d6922dfd8c8a24910a85068859eb4&ipo=images',
                title: 'Commercial Building'
              },
              {
                before: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.rd9ypnt-qSWYxpS6Y_kmCwHaE6%3Fcb%3D12%26pid%3DApi&f=1&ipt=6a6594b2fba4781ac229f1bbe0820b0ac0f393317c629264ac5f74aed6045440&ipo=images',
                after: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIF.nJuRdqbBcmlqQSVCy1eGZQ%3Fcb%3D12%26pid%3DApi&f=1&ipt=33296895760e0b5a55ec92438357702583dba60a386177fef417a7d92bc3430b&ipo=images',
                title: 'High-Rise Windows'
              },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={item.before}
                      alt={`Before professional window cleaning - ${item.title}`}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                    <div className="absolute bottom-2 left-2 bg-red-500 text-white px-3 py-1 rounded text-sm font-semibold">
                      Before
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={item.after}
                      alt={`After professional window cleaning - ${item.title}`}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                    <div className="absolute bottom-2 right-2 bg-green-500 text-white px-3 py-1 rounded text-sm font-semibold">
                      After
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose Our Services?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="flex justify-center mb-6">
                  <feature.icon className="h-16 w-16 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready for Crystal Clear Windows?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get your free, no-obligation quote today. Professional window cleaning 
            services across Australia with satisfaction guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Free Quote Now
            </Link>
            <a
              href="tel:+61400123456"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
            >
              Call: +61 400 123 456
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;