import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Clock, Send } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

export function Contact() {
  return (
    <div className="bg-transparent min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          title="Contact Our Sales Team"
          subtitle="Need a quote, checking fitment, or have questions about a warranty? We're here to help."
          centered
        />

        <div className="mt-16 glass-panel rounded-3xl shadow-2xl shadow-black/50 border border-border-glass overflow-hidden flex flex-col lg:flex-row">
          
          {/* Contact Info */}
          <div className="lg:w-2/5 bg-transparent p-10 lg:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-accent-500 rounded-full mix-blend-multiply opacity-50 blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-white/50 rounded-full mix-blend-multiply opacity-50 blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl font-display font-bold mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg shrink-0">
                    <Phone className="text-accent-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-text-muted mb-2">Toll-Free Sales & Support</p>
                    <a href="tel:1-800-555-0199" className="text-xl font-bold hover:text-accent-500 transition-colors">1-800-555-0199</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg shrink-0">
                    <Mail className="text-accent-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-text-muted mb-2">Send us your request</p>
                    <a href="mailto:sales@crossroadsauto.com" className="text-lg font-medium hover:text-accent-500 transition-colors">sales@crossroadsauto.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg shrink-0">
                    <MapPin className="text-accent-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Headquarters</h4>
                    <p className="text-text-muted leading-relaxed">
                      1234 Automotive Blvd<br/>
                      Detroit, MI 48201<br/>
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg shrink-0">
                    <Clock className="text-accent-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                    <p className="text-text-muted">Monday - Friday: 8:00 AM - 6:00 PM EST</p>
                    <p className="text-text-muted">Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-3/5 p-10 lg:p-12">
            <h3 className="text-2xl font-display font-bold text-white mb-6">Request a Quote or Ask a Question</h3>
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">First Name</label>
                  <input type="text" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">Last Name</label>
                  <input type="text" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">Email Address</label>
                  <input type="email" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">Phone Number</label>
                  <input type="tel" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors" placeholder="(555) 123-4567" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white">Vehicle Details (Optional)</label>
                <input type="text" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors" placeholder="e.g. 2018 Toyota Camry LE 2.5L" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white">Message</label>
                <textarea rows={5} className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors" placeholder="Tell us what you're looking for..."></textarea>
              </div>

              <button className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-accent-500/30 flex items-center justify-center gap-2 w-full">
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
