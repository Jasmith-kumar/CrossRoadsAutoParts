import { Truck, Package, Map, Clock } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

export function Shipping() {
  return (
    <div className="bg-transparent min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          title="Shipping & Delivery"
          subtitle="Fast, secure, and reliable nationwide shipping for parts of all sizes."
          centered
        />

        <div className="mt-12 glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl shadow-black/50 border border-border-glass space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-transparent p-6 rounded-2xl border border-border-glass">
              <Truck className="text-accent-500 mb-4" size={32} />
              <h3 className="text-xl font-display font-bold text-white mb-3">Freight Shipping</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Used for large items such as engines, transmissions, axles, and large body panels. Freight is delivered on pallets via commercial carriers (LTL). Delivery to a commercial address with a forklift or loading dock is highly recommended and usually cheaper than residential delivery.
              </p>
            </div>
            
            <div className="bg-transparent p-6 rounded-2xl border border-border-glass">
              <Package className="text-accent-500 mb-4" size={32} />
              <h3 className="text-xl font-display font-bold text-white mb-3">Standard Shipping</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Used for smaller items like headlights, mirrors, electronics, and small interior parts. We ship via UPS, FedEx, or USPS depending on the size and destination. Tracking information is provided as soon as the label is generated.
              </p>
            </div>
          </div>

          <div className="border-t border-border-glass pt-12">
            <h2 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-3">
              <Clock className="text-accent-500" /> Estimated Timelines
            </h2>
            
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border-glass pb-4">
                <div className="font-bold text-white">Order Processing & Inspection</div>
                <div className="text-text-muted font-medium bg-white/5 px-3 py-1 rounded-lg w-fit mt-2 sm:mt-0">1-2 Business Days</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border-glass pb-4">
                <div className="font-bold text-white">Standard Shipping Transit</div>
                <div className="text-text-muted font-medium bg-white/5 px-3 py-1 rounded-lg w-fit mt-2 sm:mt-0">3-5 Business Days</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border-glass pb-4">
                <div className="font-bold text-white">Freight Transit (Commercial)</div>
                <div className="text-text-muted font-medium bg-white/5 px-3 py-1 rounded-lg w-fit mt-2 sm:mt-0">4-7 Business Days</div>
              </div>
            </div>
          </div>

          <div className="border-t border-border-glass pt-12">
            <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-3">
              <Map className="text-accent-500" /> Coverage Area
            </h2>
            <p className="text-text-muted leading-relaxed mb-4">
              We ship to the contiguous 48 United States. Shipping to Hawaii, Alaska, Puerto Rico, or international destinations requires special arrangements. Please contact our sales team for a custom freight quote if you are outside the continental US.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
