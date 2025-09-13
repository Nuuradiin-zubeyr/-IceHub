import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center relative">
                {/* Snowflake Icon */}
                <div className="text-white text-2xl font-bold relative">
                  ❄️
                </div>
                {/* Radiating lines */}
                <div className="absolute -left-2 top-1/2 transform -translate-y-1/2">
                  <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-blue-500 rounded-full mt-1"></div>
                </div>
              </div>
              <div className="ml-3">
                <span className="text-xl font-bold text-white">IceHub</span>
                <div className="text-sm text-blue-300 font-medium">Cold Storage</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              Reliable Solar Cold Storage for Vegetables, Meat, and Fish in Somalia. 
              Providing sustainable cold storage solutions powered by solar energy.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="text-gray-300 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" className="text-gray-300 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" className="text-gray-300 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">Vegetable Storage</li>
              <li className="text-gray-300 text-sm">Meat Preservation</li>
              <li className="text-gray-300 text-sm">Fish Storage</li>
              <li className="text-gray-300 text-sm">Dairy Products</li>
              <li className="text-gray-300 text-sm">Solar Power Solutions</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-navy-300 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">
                    Mogadishu, Somalia
                  </p>
                  <p className="text-gray-300 text-sm">
                    Near Bakara Market
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-navy-300" />
                <p className="text-gray-300 text-sm">+252 61 123 4567</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-navy-300" />
                <p className="text-gray-300 text-sm">info@icehub.so</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-navy-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm">
              <p>&copy; 2024 IceHub Cold Storage. All rights reserved.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-gray-300 text-sm">
                Founded by <span className="font-semibold">Mohammed Omar</span> and{' '}
                <span className="font-semibold">Nuuradiin Zubeir</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
