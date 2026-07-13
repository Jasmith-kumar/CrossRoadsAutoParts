import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export function QuoteModal() {
  const { isOpen, quoteData, closeQuoteModal } = useQuote();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');
    
    // Construct part info string
    const partInfoParts = [];
    if (quoteData?.year) partInfoParts.push(quoteData.year);
    if (quoteData?.make) partInfoParts.push(quoteData.make);
    if (quoteData?.model) partInfoParts.push(quoteData.model);
    if (quoteData?.category) partInfoParts.push(quoteData.category);
    if (quoteData?.partName) partInfoParts.push(quoteData.partName);
    if (quoteData?.partNumber) partInfoParts.push(`(Part #: ${quoteData.partNumber})`);
    
    const partInfo = partInfoParts.length > 0 ? partInfoParts.join(' ') : 'General Inquiry';

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          partInfo
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to send email');
      
      setStatus('success');
      setTimeout(() => {
        closeQuoteModal();
        setStatus('idle');
        setFormData({ name: '', email: '', phone: '', notes: '' });
      }, 2500);
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || 'Unknown error');
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuoteModal}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-bg-base border border-border-glass shadow-2xl rounded-2xl overflow-hidden z-10"
        >
          <div className="flex justify-between items-center p-6 border-b border-border-glass bg-header text-on-header">
            <h2 className="text-xl font-display font-bold">Request Full Details / Quote</h2>
            <button onClick={closeQuoteModal} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-6">
            <div className="mb-6 p-4 rounded-xl bg-accent-500/10 border border-accent-500/20">
              <h3 className="text-sm font-bold text-text-main mb-2">Part Information</h3>
              <p className="text-sm text-text-muted">
                {quoteData?.year} {quoteData?.make} {quoteData?.model} {quoteData?.category}
              </p>
              {quoteData?.partName && <p className="text-sm text-text-muted mt-1">{quoteData.partName}</p>}
              {quoteData?.partNumber && <p className="text-sm text-text-muted mt-1">Part #: {quoteData.partNumber}</p>}
              {(!quoteData || Object.keys(quoteData).length === 0) && <p className="text-sm text-text-muted">General Part Inquiry</p>}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Name *</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-border-glass rounded-lg px-4 py-2 text-text-main focus:outline-none focus:border-accent-500 transition-colors" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Phone *</label>
                  <input 
                    required 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-white/5 border border-border-glass rounded-lg px-4 py-2 text-text-main focus:outline-none focus:border-accent-500 transition-colors" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Email *</label>
                <input 
                  required 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-border-glass rounded-lg px-4 py-2 text-text-main focus:outline-none focus:border-accent-500 transition-colors" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Additional Details (Optional)</label>
                <textarea 
                  rows={3} 
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="E.g. VIN number, specific condition requirements..."
                  className="w-full bg-white/5 border border-border-glass rounded-lg px-4 py-2 text-text-main focus:outline-none focus:border-accent-500 transition-colors resize-none" 
                />
              </div>

              <div className="pt-4 space-y-3">
                {status === 'success' && (
                  <div className="bg-green-500/20 text-green-400 p-3 rounded-lg text-sm font-medium text-center border border-green-500/30">
                    Request sent successfully! We will contact you soon.
                  </div>
                )}
                {status === 'error' && (
                  <div className="bg-red-500/20 text-red-400 p-3 rounded-lg text-sm font-medium text-center border border-red-500/30">
                    Failed to send request. {errorMessage && <span className="block mt-1 text-xs opacity-75">Error: {errorMessage}</span>}
                  </div>
                )}
                <button 
                  type="submit" 
                  disabled={isSubmitting || status === 'success'}
                  className="w-full bg-accent-500 hover:bg-accent-600 disabled:opacity-50 disabled:cursor-not-allowed text-on-accent font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-accent-500/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={18} />
                      Send Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
