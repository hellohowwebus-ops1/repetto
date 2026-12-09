import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { LOGO_URL } from '../data/catalog';

interface SampleRequestModalProps {
  mode: 'specs' | 'sample' | null;
  onClose: () => void;
  onSwitchMode: (mode: 'specs' | 'sample') => void;
}

const SPEC_ROWS = [
  { label: 'Factory Address', value: '23/160 Mori Gate, Sialkot 51310 - Pakistan' },
  { label: 'Heritage', value: 'Est. 1945 (originally M/s Abdul Aziz Mohd Shafi)' },
  { label: 'Direct Contact', value: '+92 300 961 5949 · info@repettosports.net' },
  { label: 'Gloves Division', value: '4mm German Giga Latex, Cowhide, Amara & Thinsulate®' },
  { label: 'Sports Balls', value: '1.6mm Microfiber PU Thermo-Bonded & 4-Ply Hand-Sewn' },
  { label: 'Team Sportswear', value: '160–280 gsm Dry-Fit Interlock · Italian Sublimation' },
  { label: 'Horse Riding Gear', value: 'Cabretta Gloves, Full-Grain Half Chaps & Saddle Pads' },
  { label: 'Quality Audit', value: 'AQL 2.5 & 24h ball air-retention test (99.4% pass)' },
  { label: 'Turnaround', value: '7 working days sample · 12–18 days bulk dispatch' },
];

export const SampleRequestModal: React.FC<SampleRequestModalProps> = ({
  mode,
  onClose,
  onSwitchMode,
}) => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [line, setLine] = React.useState('Gloves (Goalkeeper / Boxing / Cycling / Ski / GAA)');
  const [sent, setSent] = React.useState(false);

  React.useEffect(() => {
    if (!mode) {
      setSent(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  return (
    <AnimatePresence>
      {mode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Repetto Sports Production Specs and Sample Request"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/78 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="glass-panel relative z-10 w-full max-w-xl rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <img src={LOGO_URL} alt="Repetto Sports" className="mb-2 h-6 w-auto object-contain" />
                <h2 className="font-display text-xl font-bold text-white">
                  {mode === 'specs' ? 'Production Specifications' : 'Request 7-Day Custom Sample'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 inline-flex rounded-full border border-white/12 bg-black/50 p-1">
              <button
                type="button"
                onClick={() => onSwitchMode('specs')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'specs' ? 'bg-[#E64A19] text-white' : 'text-zinc-300 hover:text-white'
                }`}
              >
                Factory Specs
              </button>
              <button
                type="button"
                onClick={() => onSwitchMode('sample')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'sample' ? 'bg-[#E64A19] text-white' : 'text-zinc-300 hover:text-white'
                }`}
              >
                Custom Sample
              </button>
            </div>

            {mode === 'specs' ? (
              <div className="mt-5 divide-y divide-white/8 border-t border-white/8">
                {SPEC_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 py-2.5 text-xs sm:flex-row sm:items-center"
                  >
                    <span className="text-zinc-400">{row.label}</span>
                    <span className="font-medium text-white sm:text-right">{row.value}</span>
                  </div>
                ))}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => onSwitchMode('sample')}
                    className="w-full rounded-full bg-[#E64A19] py-2.5 text-xs font-bold text-white hover:bg-[#FF622E] cursor-pointer"
                  >
                    Book a 7-Day Pre-Production Sample
                  </button>
                </div>
              </div>
            ) : sent ? (
              <div className="mt-6 rounded-2xl border border-[#E64A19]/40 bg-[#E64A19]/12 p-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#FF622E]" />
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  Sample Request Received
                </h3>
                <p className="mt-1.5 text-xs text-zinc-300">
                  Thank you, {name}. Our Repetto Sports Sialkot team will send mockup templates for{' '}
                  <span className="text-white">{line}</span> to {email}.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 rounded-full bg-[#E64A19] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-5 space-y-3"
              >
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name / Brand"
                  className="h-10 w-full rounded-xl border border-white/12 bg-white/5 px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Business Email"
                  className="h-10 w-full rounded-xl border border-white/12 bg-white/5 px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none"
                />
                <select
                  value={line}
                  onChange={(e) => setLine(e.target.value)}
                  className="h-10 w-full rounded-xl border border-white/12 bg-[#0E1015] px-3 text-xs text-white focus:border-[#E64A19] focus:outline-none"
                >
                  <option>Gloves (Goalkeeper / Boxing / Cycling / Ski / GAA)</option>
                  <option>Sports Balls (Soccer / Rugby / Handball / Volley / Hurling)</option>
                  <option>Sports Wear (Uniforms / Tracksuits / Polos / Hoodies)</option>
                  <option>Horse Riding Gear (Gloves / Chaps / Saddle Pads / Bits)</option>
                  <option>Miscellaneous (Kit Bags / Gun Covers / Socks / Guards)</option>
                </select>
                <textarea
                  rows={3}
                  placeholder="Share target size, latex/PU grade, Pantone colors, or custom logo placement..."
                  className="w-full rounded-xl border border-white/12 bg-white/5 p-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#E64A19] py-2.5 text-xs font-bold text-white hover:bg-[#FF622E] cursor-pointer"
                >
                  Request 7-Day Sample
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
