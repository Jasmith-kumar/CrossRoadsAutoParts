import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Settings, Cog, Lightbulb, Shield, CircleDot, Activity, Wrench } from 'lucide-react';
import { Category } from '../types';

import { ReactNode } from 'react';
const iconMap: Record<string, ReactNode> = {
  Settings: <Settings size={28} />,
  Cog: <Cog size={28} />,
  Lightbulb: <Lightbulb size={28} />,
  Shield: <Shield size={28} />,
  CircleDot: <CircleDot size={28} />,
  Activity: <Activity size={28} />,
};

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link to="/shop" state={{ category: category.name }}>
      <motion.div
        whileHover={{ y: -5 }}
        className="relative overflow-hidden rounded-2xl group shadow-2xl shadow-black/50 hover:shadow-xl transition-all duration-300 aspect-square sm:aspect-[4/3] cursor-pointer"
      >
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1486262715619-6708146fbdc0?auto=format&fit=crop&q=80&w=800';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-base/90 via-bg-base/40 to-transparent" />
        
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white mb-4 shadow-lg ring-1 ring-white/30 transform group-hover:-translate-y-2 transition-transform duration-300">
            {iconMap[category.icon] || <Wrench size={28} />}
          </div>
          <h3 className="text-xl font-display font-bold text-white mb-1 transform group-hover:-translate-y-1 transition-transform duration-300">
            {category.name}
          </h3>
          <p className="text-text-muted text-sm transform group-hover:-translate-y-1 transition-transform duration-300">
            {category.count.toLocaleString()} Parts Available
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
