import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Leaf, Users, Award, CheckCircle } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Reliable Storage',
      description: 'Advanced cold storage technology ensures your products stay fresh for longer periods.'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Solar Powered',
      description: '100% renewable energy solution that reduces costs and environmental impact.'
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Eco-Friendly',
      description: 'Sustainable storage solutions that help preserve the environment for future generations.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community Focused',
      description: 'Supporting local farmers and businesses in Somalia with affordable storage solutions.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '10,000+', label: 'Tons Stored' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' }
  ];

  const benefits = [
    'Extend product shelf life by up to 3x',
    'Reduce food waste and losses',
    'Lower energy costs with solar power',
    'Professional temperature monitoring',
    'Flexible storage periods',
    'Easy online booking and management'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-600 to-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Reliable Solar Cold Storage for{' '}
                <span className="text-yellow-400">Vegetables, Meat, and Fish</span>{' '}
                in Somalia
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Preserve your agricultural products and perishables with our state-of-the-art 
                solar-powered cold storage facilities. Sustainable, reliable, and affordable 
                solutions for farmers and businesses across Somalia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="bg-yellow-500 hover:bg-yellow-600 text-navy-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 flex items-center justify-center"
                >
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-white text-white hover:bg-white hover:text-navy-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 flex items-center justify-center"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-center">
                  <div className="text-6xl mb-4">❄️</div>
                  <h3 className="text-2xl font-bold mb-4">Solar Cold Storage</h3>
                  <p className="text-gray-200 mb-6">
                    Advanced temperature control powered by renewable energy
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-white/10 rounded-lg p-3">
                      <div className="font-semibold">Temperature</div>
                      <div className="text-yellow-400">-2°C to 4°C</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3">
                      <div className="font-semibold">Capacity</div>
                      <div className="text-yellow-400">50+ Tons</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-navy-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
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
              Why Choose IceHub Cold Storage?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide cutting-edge cold storage solutions that combine reliability, 
              sustainability, and affordability to meet your business needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Maximize Your Profits with Our Cold Storage Solutions
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Our advanced cold storage technology helps you preserve your products 
                longer, reduce waste, and increase your market reach.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/pricing"
                  className="btn-primary text-lg px-8 py-3"
                >
                  View Pricing Plans
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-navy-100 to-navy-200 rounded-2xl p-8">
                <div className="text-center">
                  <Award className="h-16 w-16 text-navy-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-navy-900 mb-4">
                    Trusted by Local Farmers
                  </h3>
                  <p className="text-navy-700 mb-6">
                    Join hundreds of satisfied customers who trust IceHub for their 
                    cold storage needs.
                  </p>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-sm text-gray-600 mb-2">Average Customer Rating</div>
                    <div className="text-3xl font-bold text-yellow-500">4.9/5</div>
                    <div className="text-sm text-gray-600">Based on 200+ reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Preserve Your Products?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join IceHub Cold Storage today and start preserving your agricultural 
            products with our reliable solar-powered cold storage solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-yellow-500 hover:bg-yellow-600 text-navy-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Start Your Free Trial
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-navy-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
