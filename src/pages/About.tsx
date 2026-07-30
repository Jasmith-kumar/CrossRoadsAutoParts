import { motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../data/siteConfig';
import { ShieldCheck, Truck, Users, Medal } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-40 bg-transparent overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1632823462948-43305417eb2c?auto=format&fit=crop&q=80&w=2000"
            alt="Warehouse team"
            className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl font-display font-bold text-text-main mb-6"
          >
            Setting the Standard in <br/><span className="text-accent-500">Auto Parts Reliability</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-muted max-w-3xl mx-auto"
          >
            <strong>Crossroads Auto Parts</strong><br/>
            Newfield, New Jersey – Serving customers nationwide with quality used engines, transmissions, transfer cases, and OEM auto parts.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 glass-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold text-text-main mb-6">Our Mission</h2>
              <p className="text-text-muted text-lg leading-relaxed mb-6">
                {siteConfig.companyDescription}
              </p>
              <p className="text-text-muted text-lg leading-relaxed mb-6">
                {siteConfig.logisticsAdvantage}
              </p>
              <p className="text-text-muted text-lg leading-relaxed">
                Located at {siteConfig.address.full}, we serve customers nationwide with quality used engines, transmissions, transfer cases, and OEM auto parts.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Mechanic inspecting parts" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass-panel p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="text-4xl font-display font-bold text-accent-500 mb-1">20+</div>
                <div className="text-sm font-bold text-text-main uppercase tracking-wider">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Core Values" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              { icon: <ShieldCheck size={32} />, title: "Uncompromising Quality", desc: "If a part doesn't pass our rigorous 50-point inspection, it doesn't get sold." },
              { icon: <Truck size={32} />, title: "Speed & Reliability", desc: "We know downtime costs money. We process and ship orders with urgency." },
              { icon: <Users size={32} />, title: "Customer First", desc: "Our sales team acts as consultants to ensure you get the exact right fit." },
              { icon: <Medal size={32} />, title: "Integrity", desc: "Honest condition descriptions, transparent pricing, and honored warranties." }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-8 rounded-3xl shadow-2xl shadow-black/50 border border-border-glass text-center"
              >
                <div className="w-16 h-16 bg-header/5 rounded-2xl flex items-center justify-center text-text-main mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-display font-bold text-text-main mb-4">{value.title}</h3>
                <p className="text-text-muted">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Information */}
      <section className="py-24 glass-panel">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-display font-bold text-text-main mb-6">Company Information</h2>
            <p className="text-text-muted text-lg leading-relaxed mb-4">
              <strong className="text-text-main">Legal Business Name:</strong> RRT IT Solutions
            </p>
            <p className="text-text-muted text-lg leading-relaxed mb-8">
              Crossroads Auto Parts is a brand operated and managed by RRT IT Solutions. RRT IT Solutions provides online automotive parts sourcing, customer support, and order management services for Crossroads Auto Parts.
            </p>

            <div className="text-left glass-panel rounded-2xl p-8 border border-border-glass">
              <h3 className="text-xl font-display font-bold text-text-main mb-2">Contact Information</h3>
              <p className="text-text-muted">
                <strong className="text-text-main">Email:</strong>{' '}
                <a
                  href={`mailto:${siteConfig.contactPerson.email}`}
                  className="text-accent-500 hover:text-accent-600 transition-colors"
                >
                  {siteConfig.contactPerson.email}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
