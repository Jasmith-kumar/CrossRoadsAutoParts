import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Search, Phone, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop Parts', path: '/shop' },
  { name: 'Find By Vehicle', path: '/vehicle-search' },
  { name: 'Categories', path: '/categories' },
  { name: 'About Us', path: '/about' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 glass-panel border-x-0 border-t-0 rounded-none backdrop-blur-md border-b border-border-glass shadow-2xl shadow-black/50">
      {/* Top Bar */}
      <div className="bg-transparent text-white text-xs sm:text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <p className="hidden sm:block">Your Trusted Source for Quality Used Auto Parts</p>
          <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
            <a href="tel:1-800-555-0199" className="flex items-center gap-2 hover:text-accent-500 transition-colors">
              <Phone size={14} />
              <span className="font-medium">1-800-555-0199</span>
            </a>
            <div className="flex gap-4">
              <Link to="/warranty" className="hover:text-accent-500 transition-colors">Warranty</Link>
              <Link to="/shipping" className="hover:text-accent-500 transition-colors">Shipping</Link>
              <Link to="/faq" className="hover:text-accent-500 transition-colors">FAQ</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-transparent rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-xl">CR</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-tight text-white">CrossRoads</span>
              <span className="text-xs font-semibold text-accent-500 uppercase tracking-wider">Auto Parts</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent-500",
                  isActive(link.path) ? "text-accent-500" : "text-text-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search parts, OEM..."
                className="pl-10 pr-4 py-2 border border-border-glass rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 w-64 transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            </div>
            <Link
              to="/contact"
              className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-md shadow-accent-500/20 hover:shadow-lg hover:shadow-accent-500/30"
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border-glass overflow-hidden glass-panel"
          >
            <div className="px-4 py-6 space-y-4">
              <div className="relative mb-6">
                <input
                  type="text"
                  placeholder="Search parts, OEM..."
                  className="w-full pl-10 pr-4 py-3 border border-border-glass rounded-lg text-sm focus:outline-none focus:border-accent-500"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
              
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-lg font-medium p-2 rounded-lg transition-colors",
                      isActive(link.path) ? "bg-white/5 text-white" : "text-text-muted"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              
              <div className="pt-6 mt-6 border-t border-border-glass">
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center bg-accent-500 text-white px-6 py-3 rounded-lg font-medium"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
