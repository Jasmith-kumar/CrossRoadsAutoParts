import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useQuote } from '../context/QuoteContext';

export function ProductCard({ product }: { product: Product }) {
  const { openQuoteModal } = useQuote();
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-panel rounded-2xl shadow-2xl shadow-black/50 hover:shadow-xl hover:shadow-accent-500/5 transition-all duration-300 overflow-hidden border border-border-glass group flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1486262715619-6708146fbdc0?auto=format&fit=crop&q=80&w=800';
          }}
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-black/40 backdrop-blur-md backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full shadow-2xl shadow-black/50">
            {product.condition}
          </span>
        </div>
        <div className="absolute top-4 right-4">
           <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-2xl shadow-black/50">
            {product.availability}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="text-xs text-accent-500 font-bold tracking-wider uppercase mb-2">
          {product.category}
        </div>
        <h3 className="font-display font-bold text-lg text-white mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <div className="space-y-2 mb-6 flex-1">
          <div className="flex items-center text-sm text-text-muted">
            <span className="font-medium w-24">Fits:</span>
            <span className="truncate">{product.compatibility[0]} {product.compatibility.length > 1 && `+${product.compatibility.length - 1} more`}</span>
          </div>
          <div className="flex items-center text-sm text-text-muted">
            <span className="font-medium w-24">Part #:</span>
            <span>{product.partNumber}</span>
          </div>
          <div className="flex items-center text-sm text-text-muted">
            <span className="font-medium w-24">Warranty:</span>
            <span>{product.warranty}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-border-glass flex items-center justify-between mt-auto">
          <div className="text-2xl font-display font-bold text-white">
            ${product.price.toLocaleString()}
          </div>
          <div className="flex gap-2">
            <Link
              to={`/product/${product.id}`}
              className="px-4 py-2 text-sm font-medium text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
            >
              Details
            </Link>
            <button
              onClick={() => openQuoteModal({ partName: product.name, partNumber: product.partNumber, category: product.category })}
              className="px-4 py-2 text-sm font-medium text-white bg-accent-500 hover:bg-accent-600 rounded-lg transition-colors shadow-md shadow-accent-500/20"
            >
              Quote
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
