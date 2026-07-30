import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-transparent text-white pt-20 pb-10 border-t-[6px] border-accent-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 glass-panel rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">CR</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-tight text-white">CrossRoads</span>
                <span className="text-xs font-semibold text-accent-500 uppercase tracking-wider">Auto Parts</span>
              </div>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed">
              Your Trusted Source for Quality Used Auto Parts. We provide reliable used auto parts solutions backed by warranty and customer support.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-500 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-500 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-500 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-500 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Shop Parts', path: '/shop' },
                { name: 'Find By Vehicle', path: '/vehicle-search' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-text-muted hover:text-accent-500 transition-colors text-sm flex items-center gap-2 group">
                    <ArrowRight size={14} className="text-accent-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Support</h3>
            <ul className="space-y-3">
              {[
                { name: 'Warranty Information', path: '/warranty' },
                { name: 'Shipping Policy', path: '/shipping' },
                { name: 'Returns & Refunds', path: '/faq' },
                { name: 'FAQ', path: '/faq' },
                { name: 'Terms & Conditions', path: '#' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-text-muted hover:text-accent-500 transition-colors text-sm flex items-center gap-2 group">
                    <ArrowRight size={14} className="text-accent-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent-500 shrink-0 mt-1" size={18} />
                <span className="text-text-muted text-sm">
                  <span className="block font-bold text-white mb-1">US Customer Support</span>
                  {siteConfig.address.line1},<br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent-500 shrink-0" size={18} />
                <a href={siteConfig.phoneTel} className="text-text-muted hover:text-white text-sm font-medium">{siteConfig.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent-500 shrink-0" size={18} />
                <a href={`mailto:${siteConfig.email}`} className="text-text-muted hover:text-white text-sm">{siteConfig.email}</a>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-white/5 rounded-xl">
              <h4 className="text-sm font-bold mb-2">Business Hours</h4>
              <p className="text-xs text-text-muted flex justify-between mb-1"><span>Mon - Fri:</span> <span>8:00 AM - 6:00 PM EST</span></p>
              <p className="text-xs text-text-muted flex justify-between"><span>Sat - Sun:</span> <span>Closed</span></p>
            </div>
          </div>

        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 py-8 mb-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display font-bold text-xl mb-2">Subscribe to Our Newsletter</h3>
            <p className="text-text-muted text-sm mb-6">Get updates on new inventory arrivals and exclusive discounts.</p>
            <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-accent-500 transition-colors"
              />
              <button className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg text-sm font-bold transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <div className="text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} CrossRoads Auto Parts. All rights reserved.</p>
            <p className="mt-1">Affiliated to RRT IT Solutions and Timmareddy</p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
