import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Clock, Send } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../data/siteConfig';

export function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    vehicle: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          partInfo: formData.vehicle,
          notes: formData.message,
          subject: 'Contact Page Inquiry'
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to send email');
      
      setStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', vehicle: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || 'Unknown error');
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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
                    <a href={siteConfig.phoneTel} className="text-xl font-bold hover:text-accent-500 transition-colors">{siteConfig.phone}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg shrink-0">
                    <Mail className="text-accent-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-text-muted mb-2">Send us your request</p>
                    <a href={`mailto:${siteConfig.email}`} className="text-lg font-medium hover:text-accent-500 transition-colors">{siteConfig.email}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg shrink-0">
                    <MapPin className="text-accent-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">US Customer Support</h4>
                    <p className="text-text-muted leading-relaxed">
                      {siteConfig.address.line1}<br/>
                      {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br/>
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
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">First Name *</label>
                  <input required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} type="text" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 text-white transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">Last Name *</label>
                  <input required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} type="text" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 text-white transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">Email Address *</label>
                  <input required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 text-white transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white">Phone Number *</label>
                  <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} type="tel" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 text-white transition-colors" placeholder={siteConfig.phone} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white">Vehicle Details (Optional)</label>
                <input value={formData.vehicle} onChange={e => setFormData({...formData, vehicle: e.target.value})} type="text" className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 text-white transition-colors" placeholder="e.g. 2018 Toyota Camry LE 2.5L" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white">Message *</label>
                <textarea required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} rows={5} className="w-full bg-transparent border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 text-white transition-colors" placeholder="Tell us what you're looking for..."></textarea>
              </div>

              <div className="pt-2 space-y-4">
                {status === 'success' && (
                  <div className="bg-green-500/20 text-green-400 p-4 rounded-xl text-center border border-green-500/30">
                    Message sent successfully! Our team will get back to you shortly.
                  </div>
                )}
                {status === 'error' && (
                  <div className="bg-red-500/20 text-red-400 p-4 rounded-xl text-center border border-red-500/30">
                    Failed to send message. {errorMessage && <span className="block mt-1 text-xs opacity-75">Error: {errorMessage}</span>}
                  </div>
                )}
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-accent-500 hover:bg-accent-600 disabled:opacity-50 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-accent-500/30 flex items-center justify-center gap-2 w-full"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
