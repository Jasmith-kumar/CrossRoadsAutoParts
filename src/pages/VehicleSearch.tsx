import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, CarFront, CheckCircle2 } from 'lucide-react';
import { years, brands } from '../data/mockData';

export function VehicleSearch() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');

  return (
    <div className="min-h-screen bg-transparent py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-white mb-4">Find Parts By Vehicle</h1>
          <p className="text-text-muted text-lg">Select your vehicle details to guarantee 100% fitment.</p>
        </div>

        <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl shadow-black/50 border border-border-glass">
          
          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center w-full max-w-2xl">
              {[
                { num: 1, label: 'Year', active: step >= 1 },
                { num: 2, label: 'Make', active: step >= 2 },
                { num: 3, label: 'Model', active: step >= 3 },
                { num: 4, label: 'Parts', active: step >= 4 },
              ].map((s, idx, arr) => (
                <div key={s.num} className="flex-1 flex flex-col items-center relative">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm z-10 transition-colors duration-300 ${s.active ? 'bg-accent-500 text-white' : 'bg-white/5 text-gray-400'}`}>
                    {s.active && s.num < step ? <CheckCircle2 size={20} /> : s.num}
                  </div>
                  <span className={`mt-2 text-xs font-medium ${s.active ? 'text-white' : 'text-gray-400'}`}>{s.label}</span>
                  {idx < arr.length - 1 && (
                    <div className={`absolute top-5 left-1/2 w-full h-1 -translate-y-1/2 transition-colors duration-300 ${step > s.num ? 'bg-accent-500' : 'bg-white/5'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3"
                >
                  {years.slice(0, 20).map(year => (
                    <button
                      key={year}
                      onClick={() => { setSelectedYear(year); setStep(2); }}
                      className="py-3 rounded-xl border border-border-glass hover:border-accent-500 hover:bg-accent-500/10 text-white font-medium transition-all"
                    >
                      {year}
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
                >
                  {brands.map(brand => (
                    <button
                      key={brand}
                      onClick={() => { setSelectedMake(brand); setStep(3); }}
                      className="py-6 flex flex-col items-center justify-center gap-3 rounded-xl border border-border-glass hover:border-accent-500 hover:bg-accent-500/10 text-white font-medium transition-all"
                    >
                      <CarFront size={32} className="text-gray-400" />
                      {brand}
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {['Camry', 'Corolla', 'RAV4', 'Highlander', 'Tacoma'].map(model => (
                    <button
                      key={model}
                      onClick={() => { setSelectedModel(model); setStep(4); }}
                      className="py-4 px-6 text-left rounded-xl border border-border-glass hover:border-accent-500 hover:bg-accent-500/10 text-white font-medium transition-all flex justify-between items-center"
                    >
                      {model}
                      <CheckCircle2 size={18} className="text-transparent" />
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-green-500" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">Vehicle Selected!</h3>
                  <p className="text-lg text-text-muted mb-8">
                    {selectedYear} {selectedMake} {selectedModel}
                  </p>
                  <button
                    className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-accent-500/30 flex items-center justify-center gap-2 mx-auto"
                    onClick={() => navigate('/shop', { state: { year: selectedYear, make: selectedMake, model: selectedModel } })}
                  >
                    <Search size={20} />
                    View Guaranteed Fit Parts
                  </button>
                  <button 
                    onClick={() => setStep(1)}
                    className="mt-6 text-gray-400 hover:text-white font-medium text-sm transition-colors"
                  >
                    Start Over
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
