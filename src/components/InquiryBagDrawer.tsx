import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { LOGO_URL, type ProductColorway, type ProductItem } from '../data/catalog';
import { ProductPhoto } from './ProductPhoto';

export interface BagLineItem {
  key: string;
  product: ProductItem;
  colorway: ProductColorway;
  quantity: number;
}

interface InquiryBagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export const InquiryBagDrawer: React.FC<InquiryBagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}) => {
  const [company, setCompany] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [country, setCountry] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const estimatedSubtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.product.unitPriceUsd,
    0,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const refId = `RS-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmittedRef(refId);
    onClearBag();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Repetto Sports B2B Inquiry Bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/12 bg-[#0B0C10] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <img src={LOGO_URL} alt="Repetto Sports" className="h-5 w-auto object-contain" />
                  <h2 className="font-display text-base font-bold text-white">Inquiry Bag</h2>
                </div>
                <p className="mt-0.5 font-mono text-xs text-zinc-400 tabular-nums">
                  {totalUnits} units · FOB Sialkot RFQ
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 hover:border-white/35 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {submittedRef ? (
                <div className="rounded-2xl border border-[#E64A19]/45 bg-[#E64A19]/12 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#FF622E]" />
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    RFQ {submittedRef} Submitted
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    Our Mori Gate, Sialkot export desk has received your inquiry. Expect a full
                    FOB quote and sample timeline at{' '}
                    <span className="text-white">{email || 'your email'}</span> — or reach us
                    directly on <span className="text-white">+92 300 961 5949</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      onClose();
                    }}
                    className="mt-5 rounded-full bg-[#E64A19] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Return to 3D Studio
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="font-display text-base font-bold text-white">
                    Your inquiry bag is empty
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Add goalkeeper &amp; boxing gloves, match balls, team uniforms, or horse riding
                    gear from the 3D Studio or Full Catalog to request a direct factory quote.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/12 bg-white/10 p-1.5">
                        <ProductPhoto
                          src={item.product.productImage}
                          alt={item.product.name}
                          filter={item.colorway.photoFilter}
                          className="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-xs font-bold text-white">
                            {item.product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-zinc-500 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-[11px] text-zinc-400">
                          {item.colorway.label} · {item.product.specBadge}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-black/50 p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -5)}
                              aria-label="Decrease quantity by 5"
                              className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-300 hover:bg-white/10 cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[2.4rem] text-center font-mono text-[11px] font-semibold text-white tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 5)}
                              aria-label="Increase quantity by 5"
                              className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-300 hover:bg-white/10 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-mono text-xs font-semibold text-[#FF622E] tabular-nums">
                            ${(item.quantity * item.product.unitPriceUsd).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Export Quote Form */}
                  <form
                    id="rfq-form"
                    onSubmit={handleSubmit}
                    className="space-y-3 border-t border-white/10 pt-5"
                  >
                    <p className="text-xs font-semibold text-white">
                      Club / Brand / Distributor Details
                    </p>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Club, Brand, or Company Name"
                      className="h-10 w-full rounded-xl border border-white/12 bg-white/5 px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work Email"
                        className="h-10 w-full rounded-xl border border-white/12 bg-white/5 px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Destination Country"
                        className="h-10 w-full rounded-xl border border-white/12 bg-white/5 px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Sizes (e.g. glove 8–11, ball size 5), custom logo print, packaging..."
                      className="w-full rounded-xl border border-white/12 bg-white/5 p-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none"
                    />
                  </form>
                </div>
              )}
            </div>

            {/* Footer Totals & Submit */}
            {items.length > 0 && !submittedRef && (
              <div className="border-t border-white/10 bg-[#08090D] px-6 py-4">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Estimated FOB Sialkot Subtotal</span>
                  <span className="font-mono text-base font-bold text-white tabular-nums">
                    ${estimatedSubtotal.toLocaleString()}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-zinc-500">
                  Direct dispatch from info@repettosports.net · Volume tier pricing applied.
                </p>
                <button
                  type="submit"
                  form="rfq-form"
                  className="mt-3.5 w-full rounded-full bg-[#E64A19] py-2.5 text-xs font-bold text-white transition-all hover:bg-[#FF622E] active:scale-[0.99] cursor-pointer"
                >
                  Submit Export Inquiry ({totalUnits} units)
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
