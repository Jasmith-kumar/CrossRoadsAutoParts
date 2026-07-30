import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, ShieldCheck, Truck, Package, Info, ChevronRight } from 'lucide-react';
import { products } from '../data/mockData';
import { siteConfig } from '../data/siteConfig';
import { useQuote } from '../context/QuoteContext';

export function ProductDetails() {
  const { id } = useParams();
  const { openQuoteModal } = useQuote();
  const product = products.find(p => p.id === id) || products[0];

  if (!product) return <div>Product not found</div>;

  return (
    <div className="bg-transparent min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-text-main transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-text-main transition-colors">Shop Parts</Link>
          <ChevronRight size={14} />
          <span className="text-text-main font-medium">{product.name}</span>
        </nav>

        <div className="glass-panel rounded-3xl p-6 lg:p-10 shadow-2xl shadow-black/50 border border-border-glass mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Image Gallery */}
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-square bg-white/5 rounded-2xl overflow-hidden border border-border-glass"
              >
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </motion.div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <button key={i} className={`aspect-square rounded-lg border-2 overflow-hidden ${i === 1 ? 'border-accent-500' : 'border-transparent hover:border-border-glass-strong'}`}>
                    <img src={product.image} alt={`${product.name} view ${i}`} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-6 border-b border-border-glass pb-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 size={14} /> In Stock
                  </span>
                  <span className="bg-white/5 text-text-main text-xs font-bold px-3 py-1 rounded-full">
                    {product.condition}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-display font-bold text-text-main mb-4 leading-tight">
                  {product.name}
                </h1>
                <div className="text-4xl font-display font-bold text-accent-500">
                  ${product.price.toLocaleString()}
                </div>
              </div>

              <div className="space-y-6 mb-8 flex-1">
                <p className="text-text-muted leading-relaxed">
                  {product.description}
                </p>

                <div className="bg-transparent rounded-xl p-5 border border-border-glass space-y-3">
                  <h3 className="font-bold text-text-main flex items-center gap-2 mb-4">
                    <Info size={18} className="text-accent-500" /> Specifications
                  </h3>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <span className="text-gray-400">Part Number:</span>
                    <span className="col-span-2 font-medium text-text-main">{product.partNumber}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <span className="text-gray-400">OEM Number:</span>
                    <span className="col-span-2 font-medium text-text-main">{product.oemNumber}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <span className="text-gray-400">Brand:</span>
                    <span className="col-span-2 font-medium text-text-main">{product.brand}</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-text-main mb-3 text-sm uppercase tracking-wider">Features & Testing</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.features?.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-text-muted">
                        <CheckCircle2 size={16} className="text-accent-500 shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Area */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border-glass">
                <button
                  onClick={() => openQuoteModal({ partName: product.name, partNumber: product.partNumber, category: product.category })}
                  className="flex-1 bg-accent-500 hover:bg-accent-600 text-text-main px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-accent-500/30 text-center flex items-center justify-center gap-2"
                >
                  Request Final Quote
                </button>
                <a
                  href={siteConfig.phoneTel}
                  className="sm:w-auto w-full glass-panel border border-border-glass-strong hover:border-accent-500 text-text-main px-8 py-4 rounded-xl text-lg font-bold transition-all flex items-center justify-center"
                >
                  Call {siteConfig.phone}
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-400 justify-center sm:justify-start">
                <div className="flex items-center gap-1.5"><ShieldCheck size={16} /> {product.warranty}</div>
                <div className="flex items-center gap-1.5"><Truck size={16} /> Nationwide Freight</div>
                <div className="flex items-center gap-1.5"><Package size={16} /> Secure Packaging</div>
              </div>

            </div>
          </div>
        </div>

        {/* Compatibility Section */}
        <div className="glass-panel rounded-3xl p-6 lg:p-10 shadow-2xl shadow-black/50 border border-border-glass">
          <h2 className="text-2xl font-display font-bold text-text-main mb-6 flex items-center gap-2">
            <AlertCircle className="text-accent-500" /> Verified Fitment
          </h2>
          <p className="text-text-muted mb-6">This part has been cross-referenced and is guaranteed to fit the following vehicles:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.compatibility.map((vehicle, idx) => (
              <div key={idx} className="bg-transparent py-3 px-4 rounded-lg text-text-main font-medium border border-border-glass flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                {vehicle}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
