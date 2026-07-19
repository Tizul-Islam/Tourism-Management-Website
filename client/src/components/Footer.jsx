import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Mountain } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="pr-4">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#c58a3f] flex items-center justify-center">
                <Mountain className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-gray-900 font-serif">Explore Bangladesh</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Discover the beauty of Bangladesh — from the mangroves of the Sundarbans to the coral shores of Saint Martin Island.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors"><FaFacebookF className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors"><FaTwitter className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors"><FaInstagram className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors"><FaYoutube className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 font-serif">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="text-gray-500 hover:text-bolt-green transition-colors">Home</Link></li>
              <li><Link to="/all-spots" className="text-gray-500 hover:text-bolt-green transition-colors">All Tourist Spots</Link></li>
              <li><Link to="/add-spot" className="text-gray-500 hover:text-bolt-green transition-colors">Add Tourist Spot</Link></li>
              <li><Link to="/my-list" className="text-gray-500 hover:text-bolt-green transition-colors">My List</Link></li>
              <li><a href="#" className="text-gray-500 hover:text-bolt-green transition-colors">Bangladesh</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 font-serif">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin className="w-4 h-4 text-bolt-green shrink-0 mt-0.5" />
                <span>Pan Pacific Sonargaon, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Phone className="w-4 h-4 text-bolt-green shrink-0" />
                <span>+880 1700 000000</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Mail className="w-4 h-4 text-bolt-green shrink-0" />
                <span>hello@explorebd.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 font-serif">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Get travel tips and new spots in your inbox.</p>
            <div className="relative">
              <input type="email" placeholder="Your email" className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-bolt-green bg-transparent text-gray-800" />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bolt-green flex items-center justify-center text-white hover:bg-[#1f7c50] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© 2026 Explore Bangladesh. All rights reserved.</p>
          <p>Crafted with care for travelers worldwide.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
