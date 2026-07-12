import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

const faqs = [
  {
    question: "Do you offer warranties on your used parts?",
    answer: "Yes. Most standard parts come with a 90-day warranty. Premium items like low-mileage engines and remanufactured transmissions come with up to 1-year or 12,000-mile warranties. Please check the specific part details or ask our sales team for exact coverage."
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping for small to medium parts takes 3-5 business days. Freight shipping for large items (engines, transmissions, doors) typically takes 5-7 business days depending on your location. We use trusted nationwide carriers."
  },
  {
    question: "Can I return a part if I ordered the wrong one?",
    answer: "Yes, we accept returns within 30 days of delivery. The part must be uninstalled and in its original condition. A 20% restocking fee may apply, and the buyer is responsible for return shipping unless the error was on our end."
  },
  {
    question: "Are your parts tested before shipping?",
    answer: "Absolutely. Every part goes through a rigorous inspection. Engines are compression tested, transmissions are bench-tested when possible, and electronics are verified for functionality. We do not sell parts that fail our quality assurance process."
  },
  {
    question: "How do I know if a part will fit my vehicle?",
    answer: "The best way is to use our 'Find By Vehicle' tool or provide us with your VIN (Vehicle Identification Number). Our team uses professional dealer-level software to cross-reference OEM numbers and guarantee fitment."
  },
  {
    question: "Do you sell to the general public or just businesses?",
    answer: "We sell to both! Whether you're an independent repair shop, a dealership, or a DIY enthusiast working in your garage, you can purchase directly from CrossRoads Auto Parts."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-transparent min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our parts, warranties, and shipping processes."
          centered
        />

        <div className="mt-12 space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-panel border border-border-glass rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:bg-white/5 transition-colors"
              >
                <span className="font-bold text-white text-lg pr-8">{faq.question}</span>
                <ChevronDown 
                  className={`text-accent-500 shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} 
                  size={24} 
                />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-2 text-text-muted leading-relaxed border-t border-border-glass">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center p-8 bg-transparent rounded-3xl text-white">
          <h3 className="text-2xl font-display font-bold mb-4">Still have questions?</h3>
          <p className="text-text-muted mb-6">Our expert sales team is ready to help you find exactly what you need.</p>
          <a href="/contact" className="inline-block bg-accent-500 hover:bg-accent-600 px-8 py-3 rounded-xl font-bold transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
