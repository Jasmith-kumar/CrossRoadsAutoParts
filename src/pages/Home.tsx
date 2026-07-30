import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ShieldCheck, Truck, Clock, Wrench, Users, CreditCard, Map } from 'lucide-react';
import { products, categories, testimonials, years, brands } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import { SectionHeader } from '../components/SectionHeader';
import { TrustElements } from '../components/TrustElements';
import { siteConfig } from '../data/siteConfig';

export function Home() {
  const [searchParams, setSearchParams] = useState({
    year: '',
    make: '',
    model: '',
    category: ''
  });
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 4);

  const handleVehicleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/shop', { state: searchParams });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden bg-transparent">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486262715619-6708146fbdc0?auto=format&fit=crop&q=80&w=2000"
            alt="Auto parts warehouse"
            className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/90 to-bg-base/40" />
        </div>

        {/* Floating Shapes */}
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-64 h-64 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        />
        <motion.div
          animate={{ y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-20 w-72 h-72 bg-white/50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-accent-500/20 text-accent-400 font-bold tracking-wider text-sm mb-6 border border-accent-500/30">
                PREMIUM DIGITAL SHOWROOM
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
                Premium Used Engines, Transmissions & Auto Parts <span className="text-accent-500">Across the USA</span>
              </h1>
              <p className="text-xl text-text-muted mb-10 max-w-2xl leading-relaxed">
                Search thousands of inspected auto parts ready for immediate delivery. Our premium showroom connects you directly with our expert sales team.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-accent-500/30 text-center flex items-center justify-center gap-2 group"
                >
                  <Search size={20} className="group-hover:scale-110 transition-transform" />
                  Browse Parts
                </Link>
                <Link
                  to="/vehicle-search"
                  className="bg-white/10 hover:bg-white/10/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-bold transition-all text-center flex items-center justify-center"
                >
                  Find My Vehicle
                </Link>
              </div>
            </motion.div>
          </div>

          <TrustElements />
        </div>
      </section>

      {/* Vehicle Search Section */}
      <section className="relative -mt-24 z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl shadow-accent-500/10 border border-border-glass"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="p-3 bg-white/5 rounded-lg text-white">
              <Search size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white">Find the Right Part</h2>
              <p className="text-text-muted text-sm">Select your vehicle details to see compatible parts</p>
            </div>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4" onSubmit={handleVehicleSearch}>
            <select 
              value={searchParams.year}
              onChange={(e) => setSearchParams({...searchParams, year: e.target.value})}
              className="bg-transparent border border-border-glass text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 font-medium [&>option]:bg-zinc-900 [&>option]:text-white"
            >
              <option value="">Year</option>
              {years.slice(0, 15).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <select 
              value={searchParams.make}
              onChange={(e) => setSearchParams({...searchParams, make: e.target.value})}
              className="bg-transparent border border-border-glass text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 font-medium [&>option]:bg-zinc-900 [&>option]:text-white"
            >
              <option value="">Make</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
            <select 
              value={searchParams.model}
              onChange={(e) => setSearchParams({...searchParams, model: e.target.value})}
              className="bg-transparent border border-border-glass text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 font-medium [&>option]:bg-zinc-900 [&>option]:text-white"
            >
              <option value="">Model</option>
              <option value="camry">Camry</option>
              <option value="civic">Civic</option>
              <option value="f150">F-150</option>
            </select>
            <select 
              value={searchParams.category}
              onChange={(e) => setSearchParams({...searchParams, category: e.target.value})}
              className="bg-transparent border border-border-glass text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 font-medium [&>option]:bg-zinc-900 [&>option]:text-white"
            >
              <option value="">Category</option>
              {categories.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
            <button type="submit" className="bg-transparent hover:bg-white/10/5 text-white rounded-xl px-6 py-3 font-bold transition-colors md:col-span-4 lg:col-span-1 shadow-md">
              Search
            </button>
          </form>
        </motion.div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Browse by Category"
            subtitle="Explore our massive inventory of inspected parts across major automotive systems."
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-12">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/categories" className="inline-flex items-center gap-2 text-white font-bold hover:text-accent-500 transition-colors">
              View All Categories <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 glass-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <SectionHeader
              title="Featured Arrivals"
              subtitle="Recently inspected and added to our premium inventory."
            />
            <Link to="/shop" className="hidden md:inline-flex items-center gap-2 bg-white/5 text-white px-6 py-3 rounded-full font-bold hover:bg-white/10 transition-colors mb-4">
              View All Parts
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Sourcing */}
      <section className="py-24 bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            title="South Jersey Parts Sourcing Hub"
            subtitle={siteConfig.companyDescription}
            centered
          />
          <p className="text-text-muted text-lg leading-relaxed max-w-3xl mx-auto">
            {siteConfig.logisticsAdvantage}
          </p>
          <p className="mt-8 text-text-main font-semibold">
            <a href={siteConfig.phoneTel} className="hover:text-accent-500 transition-colors">
              Call {siteConfig.phone}
            </a>
            <span className="text-text-muted font-normal"> · {siteConfig.address.full}</span>
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-header text-on-header relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40V0h40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)"/>
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Choose Us?"
            subtitle={siteConfig.logisticsAdvantage}
            centered
            inverted
          />
          <div className="flex flex-wrap justify-center gap-6 mt-16 text-center">
            {[
              { icon: <Map size={40} />, title: siteConfig.whyChooseUs[0] },
              { icon: <ShieldCheck size={40} />, title: siteConfig.whyChooseUs[1] },
              { icon: <Truck size={40} />, title: siteConfig.whyChooseUs[2] },
              { icon: <Clock size={40} />, title: siteConfig.whyChooseUs[3] },
              { icon: <Users size={40} />, title: siteConfig.whyChooseUs[4] },
              { icon: <Wrench size={40} />, title: siteConfig.whyChooseUs[5] },
              { icon: <CreditCard size={40} />, title: siteConfig.whyChooseUs[6] },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(25%-1.5rem)] p-6 rounded-2xl bg-on-header/10 border border-on-header/15 hover:bg-on-header/15 transition-colors flex flex-col items-center"
              >
                <div className="text-accent-400 mb-6">{feature.icon}</div>
                <h3 className="text-lg font-display font-bold text-on-header">{feature.title}</h3>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-on-header/15">
            {[
              { number: "50,000+", label: "Available Parts" },
              { number: "10,000+", label: "Satisfied Customers" },
              { number: "500+", label: "Trusted Suppliers" },
              { number: "20+", label: "Years Experience" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-display font-bold text-on-header mb-2">{stat.number}</div>
                <div className="text-accent-400 font-bold uppercase tracking-wider text-xs md:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Customer Reviews"
            subtitle="See what our clients say about our service and parts quality."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-8 rounded-3xl shadow-2xl shadow-black/50 border border-border-glass relative"
              >
                <div className="flex gap-1 text-accent-500 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-text-muted italic mb-8 line-clamp-4">"{testimonial.review}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/20" />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-xs text-gray-400">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ArrowRight({ size = 24, className = "" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
