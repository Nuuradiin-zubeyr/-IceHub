import React from 'react';
import { Users, Target, Award, Globe, Heart, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Community First',
      description: 'We prioritize the needs of our local community and work to support farmers and businesses in Somalia.'
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: 'Innovation',
      description: 'We continuously innovate to provide the most efficient and sustainable cold storage solutions.'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Sustainability',
      description: 'Our solar-powered solutions help reduce environmental impact while providing reliable service.'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Quality',
      description: 'We maintain the highest standards in all our services and facilities.'
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Company Founded',
      description: 'IceHub Cold Storage was established by Mohammed Omar and Nuradiin Osman Zubeir with a vision to revolutionize cold storage in Somalia.'
    },
    {
      year: '2021',
      title: 'First Solar Facility',
      description: 'Opened our first solar-powered cold storage facility in Mogadishu, serving 50+ local farmers.'
    },
    {
      year: '2022',
      title: 'Expansion',
      description: 'Expanded operations to serve 200+ customers and stored over 5,000 tons of agricultural products.'
    },
    {
      year: '2023',
      title: 'Technology Upgrade',
      description: 'Implemented advanced temperature monitoring and automated systems for better efficiency.'
    },
    {
      year: '2024',
      title: 'Digital Platform',
      description: 'Launched our online platform for easy booking, management, and payment processing.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-600 to-navy-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About IceHub Cold Storage
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Pioneering sustainable cold storage solutions in Somalia, powered by solar energy 
              and driven by our commitment to supporting local agriculture and food security.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                IceHub Cold Storage was born from a simple yet powerful vision: to provide 
                reliable, sustainable cold storage solutions for Somalia's agricultural sector. 
                Founded by Mohammed Omar and Nuradiin Osman Zubeir, we recognized the critical 
                need for proper storage facilities to reduce food waste and support local farmers.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Starting with a single solar-powered facility in Mogadishu, we have grown to 
                become a trusted partner for hundreds of farmers and businesses across Somalia. 
                Our commitment to sustainability and community development drives everything we do.
              </p>
              <p className="text-lg text-gray-600">
                Today, we continue to innovate and expand our services, always keeping our 
                community's needs at the heart of our operations.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-navy-100 to-navy-200 rounded-2xl p-8">
                <div className="text-center">
                  <div className="text-6xl mb-4">🌱</div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-4">
                    Supporting Local Agriculture
                  </h3>
                  <p className="text-navy-700">
                    Every day, we help farmers preserve their harvests and reach new markets, 
                    contributing to food security and economic growth in Somalia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Founders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The visionaries behind IceHub Cold Storage, dedicated to transforming 
              agriculture in Somalia through innovative cold storage solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mohammed Omar */}
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-32 h-32 bg-navy-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="h-16 w-16 text-navy-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Mohammed Omar</h3>
              <p className="text-navy-600 font-semibold mb-4">Co-Founder & CEO</p>
              <p className="text-gray-600">
                Mohammed brings over 10 years of experience in agricultural technology and 
                sustainable development. His passion for supporting local farmers and 
                reducing food waste drives our mission forward.
              </p>
            </div>

            {/* Nuuradiin Osman Zubeir */}
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-32 h-32 bg-navy-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Target className="h-16 w-16 text-navy-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Nuradiin Osman Zubeir</h3>
              <p className="text-navy-600 font-semibold mb-4">Co-Founder & CTO</p>
              <p className="text-gray-600">
                Nuradiin is a renewable energy expert with extensive experience in solar 
                technology. He leads our technical innovation and ensures our facilities 
                operate at peak efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at IceHub Cold Storage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="text-navy-600 mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Key milestones in our mission to revolutionize cold storage in Somalia.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-navy-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <div className="text-navy-600 font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-navy-600 rounded-full border-4 border-white shadow-md flex-shrink-0"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-navy-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-gray-200 mb-6">
                To provide reliable, sustainable cold storage solutions that support 
                Somalia's agricultural sector, reduce food waste, and contribute to 
                food security and economic development.
              </p>
              <p className="text-lg text-gray-300">
                We believe that every farmer deserves access to quality storage facilities 
                that help preserve their harvests and maximize their profits.
              </p>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-xl text-gray-200 mb-6">
                To become the leading provider of sustainable cold storage solutions 
                in East Africa, empowering communities and transforming the agricultural 
                landscape through innovation and technology.
              </p>
              <p className="text-lg text-gray-300">
                We envision a future where no agricultural product goes to waste due to 
                lack of proper storage, and every farmer has the tools they need to succeed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
