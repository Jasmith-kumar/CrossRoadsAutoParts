import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import { products, categories, conditions, brands } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { useQuote } from '../context/QuoteContext';

export function Shop() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  
  const location = useLocation();
  const searchState = location.state as { year?: string; make?: string; model?: string; category?: string } | null;
  const { openQuoteModal } = useQuote();

  let filteredProducts = activeCategory 
    ? products.filter(p => p.category === activeCategory)
    : products;

  if (searchState?.make || searchState?.model) {
    filteredProducts = filteredProducts.filter(p => p.compatibility.some(c => c.toLowerCase().includes(searchState.model?.toLowerCase() || '') || c.toLowerCase().includes(searchState.make?.toLowerCase() || '')));
  }

  return (
    <div className="bg-transparent min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">Shop Parts</h1>
            <p className="text-text-muted text-sm">Showing {filteredProducts.length} results</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden flex-1 md:flex-none flex items-center justify-center gap-2 glass-panel border border-border-glass px-4 py-2 rounded-lg font-medium text-white"
            >
              <Filter size={18} />
              Filters
            </button>
            
            <div className="flex items-center gap-2 flex-1 md:flex-none glass-panel border border-border-glass px-4 py-2 rounded-lg">
              <SlidersHorizontal size={18} className="text-gray-400" />
              <select className="bg-transparent border-none focus:outline-none text-sm font-medium text-white w-full cursor-pointer [&>option]:bg-zinc-900 [&>option]:text-white">
                <option>Newest Arrivals</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Brand: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className={`lg:w-64 shrink-0 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="glass-panel rounded-2xl p-6 shadow-2xl shadow-black/50 border border-border-glass space-y-8 sticky top-28">
              
              <div>
                <h3 className="font-bold text-white mb-4 flex items-center justify-between">
                  Categories
                  <ChevronDown size={16} />
                </h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => setActiveCategory(null)}
                    className={`text-sm text-left w-full transition-colors ${activeCategory === null ? 'text-accent-500 font-bold' : 'text-text-muted hover:text-white'}`}
                  >
                    All Categories
                  </button>
                  {categories.map(c => (
                    <button 
                      key={c.id}
                      onClick={() => setActiveCategory(c.name)}
                      className={`text-sm text-left w-full transition-colors ${activeCategory === c.name ? 'text-accent-500 font-bold' : 'text-text-muted hover:text-white'}`}
                    >
                      {c.name} <span className="text-gray-400 text-xs ml-1">({c.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-px bg-white/5" />

              <div>
                <h3 className="font-bold text-white mb-4 flex items-center justify-between">
                  Condition
                  <ChevronDown size={16} />
                </h3>
                <div className="space-y-3">
                  {conditions.map(condition => (
                    <label key={condition} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-border-glass-strong flex items-center justify-center group-hover:border-accent-500 transition-colors">
                        {/* Custom checkbox styled with Tailwind */}
                      </div>
                      <span className="text-sm text-text-muted group-hover:text-white">{condition}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="h-px bg-white/5" />

              <div>
                <h3 className="font-bold text-white mb-4 flex items-center justify-between">
                  Brand
                  <ChevronDown size={16} />
                </h3>
                <div className="space-y-3">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-border-glass-strong flex items-center justify-center group-hover:border-accent-500 transition-colors">
                      </div>
                      <span className="text-sm text-text-muted group-hover:text-white">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full bg-white/5 text-white font-bold py-2 rounded-lg hover:bg-white/10 transition-colors text-sm">
                Apply Filters
              </button>

            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-2xl p-12 text-center flex flex-col items-center border border-border-glass">
                <Search size={48} className="text-gray-400 mb-4" />
                <h3 className="text-2xl font-display font-bold text-white mb-2">No Parts Found</h3>
                <p className="text-text-muted mb-8 max-w-md">
                  We couldn't find any exact matches in our online inventory for your search. We might have it in our warehouse or can source it for you.
                </p>
                <button
                  onClick={() => openQuoteModal({ 
                    year: searchState?.year,
                    make: searchState?.make,
                    model: searchState?.model,
                    category: activeCategory || searchState?.category 
                  })}
                  className="bg-accent-500 hover:bg-accent-600 text-on-accent font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-accent-500/20"
                >
                  Request Full Details
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
