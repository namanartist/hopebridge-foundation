import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-white mb-6">
              <Heart className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl tracking-tight">HopeBridge</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Empowering underserved communities through sustainable programs that create lasting social impact across the globe.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm font-semibold">Facebook</a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm font-semibold">Twitter</a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm font-semibold">Instagram</a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm font-semibold">LinkedIn</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="text-sm hover:text-primary transition-colors">Our Programs</Link></li>
              <li><Link to="/volunteer" className="text-sm hover:text-primary transition-colors">Become a Volunteer</Link></li>
              <li><Link to="/gallery" className="text-sm hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="text-sm hover:text-primary transition-colors">Latest News</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">123 Impact Avenue, Social District,<br />New Delhi, India 110001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm">hello@hopebridge.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to our newsletter to get latest updates and news about our impact.</p>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary text-white text-sm"
                required
              />
              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-2 rounded-lg transition-colors text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} HopeBridge Foundation. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="#" className="text-xs text-slate-500 hover:text-slate-300">Privacy Policy</Link>
            <Link to="#" className="text-xs text-slate-500 hover:text-slate-300">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
