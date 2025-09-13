import React from 'react';
import { Thermometer, Droplets, Fish, Milk, Package, Zap, Shield, Clock, Users, TrendingUp } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Droplets className="h-8 w-8" />,
      title: 'Vegetable Storage',
      description: 'Optimal temperature and humidity control for fresh vegetables, extending shelf life by up to 3x.',
      features: ['Temperature: 0-4°C', 'Humidity: 85-95%', 'Storage: Up to 30 days', 'Capacity: 20+ tons'],
      color: 'green'
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: 'Meat Preservation',
      description: 'Professional meat storage with precise temperature control to maintain quality and safety.',
      features: ['Temperature: -2 to 2°C', 'Air circulation', 'Storage: Up to 14 days', 'Capacity: 15+ tons'],
      color: 'red'
    },
    {
      icon: <Fish className="h-8 w-8" />,
      title: 'Fish Storage',
      description: 'Specialized fish storage facilities with rapid cooling and optimal preservation conditions.',
      features: ['Temperature: -1 to 2°C', 'Rapid cooling', 'Storage: Up to 7 days', 'Capacity: 10+ tons'],
      color: 'blue'
    },
    {
      icon: <Milk className="h-8 w-8" />,
      title: 'Dairy Products',
      description: 'Controlled environment for dairy products ensuring freshness and preventing spoilage.',
      features: ['Temperature: 2-4°C', 'Clean environment', 'Storage: Up to 21 days', 'Capacity: 8+ tons'],
      color: 'yellow'
    }
  ];

  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Solar Powered',
      description: '100% renewable energy with backup systems for uninterrupted service.'
    },
    {
      icon: <Thermometer className="h-6 w-6" />,
      title: 'Temperature Control',
      description: 'Precise temperature monitoring and control for optimal storage conditions.'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Security',
      description: '24/7 security monitoring and access control for your stored products.'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Flexible Timing',
      description: 'Store your products for as long as needed with flexible storage periods.'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Expert Support',
      description: 'Professional staff available to assist with your storage needs.'
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: 'Cost Effective',
      description: 'Affordable rates that help maximize your profits and reduce waste.'
    }
  ];

  const process = [
    {
      step: '1',
      title: 'Book Storage',
      description: 'Contact us or use our online platform to book storage space for your products.'
    },
    {
      step: '2',
      title: 'Drop Off',
      description: 'Bring your products to our facility where we will inspect and prepare them for storage.'
    },
    {
      step: '3',
      title: 'Storage',
      description: 'Your products are stored in optimal conditions with continuous monitoring.'
    },
    {
      step: '4',
      title: 'Collection',
      description: 'Collect your products when ready, fresh and preserved as promised.'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      green: 'text-green-600 bg-green-100',
      red: 'text-red-600 bg-red-100',
      blue: 'text-blue-600 bg-blue-100',
      yellow: 'text-yellow-600 bg-yellow-100'
    };
    return colors[color] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-600 to-navy-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Cold Storage Services
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Professional cold storage solutions for all your agricultural products. 
              From vegetables to meat and fish, we preserve your products with care.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Store
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized storage solutions for different types of agricultural products, 
              each optimized for maximum freshness and shelf life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-200">
                <div className="p-8">
                  <div className={`inline-flex p-3 rounded-lg ${getColorClasses(service.color)} mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-navy-600 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced technology, professional service, and commitment to quality 
              make us the preferred choice for cold storage in Somalia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="text-navy-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple, straightforward process to get your products stored safely and efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-navy-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Storage Specifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Storage Specifications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Detailed specifications of our cold storage facilities and capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Facility Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Total Capacity</span>
                  <span className="text-gray-900">50+ Tons</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Temperature Range</span>
                  <span className="text-gray-900">-2°C to 4°C</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Humidity Control</span>
                  <span className="text-gray-900">85-95%</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Power Source</span>
                  <span className="text-gray-900">Solar + Backup</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Security</span>
                  <span className="text-gray-900">24/7 Monitoring</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-gray-700">Access Hours</span>
                  <span className="text-gray-900">6 AM - 8 PM</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Additional Services</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Product Inspection</h4>
                    <p className="text-gray-600 text-sm">Quality check before storage</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Packaging Assistance</h4>
                    <p className="text-gray-600 text-sm">Help with proper packaging</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Transportation</h4>
                    <p className="text-gray-600 text-sm">Pickup and delivery service</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Documentation</h4>
                    <p className="text-gray-600 text-sm">Storage certificates and receipts</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Customer Support</h4>
                    <p className="text-gray-600 text-sm">24/7 customer service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Store Your Products?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your storage needs and get a personalized quote 
            for our cold storage services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-navy-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Get a Quote
            </a>
            <a
              href="/pricing"
              className="border-2 border-white text-white hover:bg-white hover:text-navy-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
