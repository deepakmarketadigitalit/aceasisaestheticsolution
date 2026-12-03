import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Hair Treatments', path: '/hair-treatments' },
    { name: 'Skin Treatments', path: '/skin-treatments' },
    { name: 'Before & After', path: '/before-after' },
    { name: 'Team', path: '/team' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">
                Aceasis
              </span>
              <span className="text-xl ml-2">Aesthetic Solution</span>
            </div>
            <p className="text-gray-300 mb-4">
              Best Hair & Skin Clinic in Kolkata. Advanced treatments with FDA-approved technologies.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-amber-600 hover:to-rose-600 flex items-center justify-center transition-all duration-300"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-amber-600 hover:to-rose-600 flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-amber-600 hover:to-rose-600 flex items-center justify-center transition-all duration-300"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block text-amber-400">Quick Links</span>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block text-amber-400">Contact Info</span>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-400 flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  Ramtanu Lahiri Road, New Alipore,<br />Kolkata 700053
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <a href="tel:9674188313" className="text-gray-300 hover:text-amber-400 transition-colors">
                  9674188313
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block text-amber-400">Hours of Operation</span>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Monday - Saturday</p>
                  <p>10:00 AM - 8:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Sunday</p>
                  <p>10:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Aceasis Aesthetic Solution. All rights reserved.</p>
          <p className="mt-2 text-sm">Best Hair & Skin Clinic in Kolkata</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;