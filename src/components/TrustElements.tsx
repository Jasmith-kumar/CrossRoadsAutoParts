import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Star, ShieldCheck, Lock } from 'lucide-react';

const shippingPartners = [
  'RL Carriers',
  'TForce Freight',
  'CH Robinson',
] as const;

function GoogleIcon() {
  return (
    <svg aria-hidden="true" className="w-5 h-5 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export function TrustElements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Trust and security badges" className="mt-12">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 0.3 }}
        className="flex flex-col gap-6"
      >
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0 m-0">
          <li>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4 h-full border border-border-glass"
            >
              <GoogleIcon />
              <div>
                <p className="text-sm font-bold text-white">Google Reviews</p>
                <div className="flex items-center gap-1 mt-1" aria-label="4.9 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-accent-500 fill-accent-500" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-xs text-text-muted mt-1">4.9 rating · 150+ reviews</p>
              </div>
            </a>
          </li>

          <li>
            <Link
              to="/warranty"
              className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4 h-full border border-border-glass group"
            >
              <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0 group-hover:bg-accent-500/20 transition-colors">
                <ShieldCheck size={22} className="text-accent-500" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Warranty Protected</p>
                <p className="text-xs text-text-muted mt-1">Standard coverage on eligible parts</p>
              </div>
            </Link>
          </li>

          <li>
            <div className="glass-panel flex items-center gap-4 rounded-2xl p-4 h-full border border-border-glass">
              <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0">
                <Lock size={20} className="text-accent-500" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">SSL Secure Payment</p>
                <p className="text-xs text-text-muted mt-1">256-bit encrypted checkout</p>
              </div>
            </div>
          </li>
        </ul>

        <div className="glass-panel rounded-2xl px-6 py-4 border border-border-glass">
          <p className="text-xs font-bold uppercase tracking-wider text-text-muted text-center mb-4">
            Trusted Shipping Partners
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 list-none p-0 m-0">
            {shippingPartners.map((partner) => (
              <li
                key={partner}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-semibold text-white"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
