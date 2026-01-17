import React from 'react';
import Icon from '../shared/Icon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-pink-50 pt-16 pb-8 border-t border-pink-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4 group">
              <div className="bg-crushed-berry-500 text-white p-1.5 rounded-lg">
                 <Icon name="palette" size={18} />
              </div>
              <span className="text-xl font-serif font-bold text-gray-900 tracking-tight">
                Cakelora<span className="text-crushed-berry-500">.</span>
              </span>
            </a>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Premium custom cakes baked fresh for your special moments. Design your perfect cake today.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-crushed-berry-500 transition-colors">
                <Icon name="instagram" size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-crushed-berry-500 transition-colors">
                <Icon name="facebook" size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-crushed-berry-500 transition-colors">
                <Icon name="twitter" size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#features" className="hover:text-crushed-berry-500 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-crushed-berry-500 transition-colors">How It Works</a></li>
              <li><a href="#testimonials" className="hover:text-crushed-berry-500 transition-colors">Testimonials</a></li>
              <li><a href="#pricing" className="hover:text-crushed-berry-500 transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <Icon name="map" size={16} className="mt-0.5 text-crushed-berry-500" />
                <span>123 Baker Street,<br />Sweet City, CA 90210</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="phone" size={16} className="text-crushed-berry-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="mail" size={16} className="text-crushed-berry-500" />
                <span>hello@cakelora.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Newsletter</h4>
            <p className="text-gray-600 text-sm mb-4">Subscribe to verify fresh news.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 px-3 py-2 bg-white border border-pink-200 rounded-lg text-sm focus:outline-none focus:border-crushed-berry-500 focus:ring-1 focus:ring-crushed-berry-500"
              />
              <button className="bg-crushed-berry-500 text-white px-3 py-2 rounded-lg hover:bg-pink-700 transition-colors">
                <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Cakelora. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-crushed-berry-500">Privacy Policy</a>
            <a href="#" className="hover:text-crushed-berry-500">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
