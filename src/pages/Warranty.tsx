import { ShieldCheck, Settings, CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

export function Warranty() {
  return (
    <div className="bg-transparent min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          title="CrossRoads Protection Plan"
          subtitle="Buy with confidence knowing your parts are protected by our industry-leading warranties."
          centered
        />

        <div className="mt-12 glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl shadow-black/50 border border-border-glass">
          
          <div className="flex items-center gap-4 mb-8 border-b border-border-glass pb-8">
            <div className="w-16 h-16 bg-accent-500/10 rounded-2xl flex items-center justify-center shrink-0">
              <ShieldCheck className="text-accent-500" size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white">Standard Warranty Coverage</h2>
              <p className="text-text-muted">Included free on every eligible part.</p>
            </div>
          </div>

          <div className="space-y-8 text-text-muted leading-relaxed">
            <p>
              At CrossRoads Auto Parts, we stand behind the quality of our products. Our standard warranty guarantees that the part you receive will function as intended and match the condition described at the time of purchase.
            </p>

            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-green-500" size={20} /> What is Covered
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2.5 shrink-0" />
                  <span><strong>Engines:</strong> Covered for internal block and cylinder head components. Accessories (alternators, starters, steering pumps) left on the engine are not covered and should be swapped from your original engine.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2.5 shrink-0" />
                  <span><strong>Transmissions:</strong> Covered for internal gears, bearings, and shafts. Filters and fluids must be replaced prior to installation.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2.5 shrink-0" />
                  <span><strong>Body Parts:</strong> Guaranteed to be free from major undisclosed rust or structural damage. Minor scratches typical of used parts are expected.</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="text-accent-500" size={20} /> Important Conditions
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2.5 shrink-0" />
                  <span>Parts must be installed by an ASE certified mechanic or licensed repair shop for the warranty to remain valid.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2.5 shrink-0" />
                  <span>Labor costs associated with installation or removal are not covered under standard warranties.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2.5 shrink-0" />
                  <span>Improper installation, overheating, or failure to maintain proper fluid levels will void the warranty immediately.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/20 mt-8">
              <div className="flex items-start gap-4">
                <Settings className="text-white shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-white mb-2">Quality Assurance Process</h4>
                  <p className="text-sm">Before any part is shipped, it undergoes a final secondary inspection by our quality control team. Engines are checked for compression and leak-down, while electrical components are bench-tested. We ensure you get a reliable part the first time.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
