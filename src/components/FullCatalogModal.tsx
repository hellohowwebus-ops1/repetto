import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Plus, Search, X } from 'lucide-react';
import {
  LOGO_URL,
  MAIN_CATEGORIES,
  type MainCategory,
  type ProductColorway,
  type ProductItem,
} from '../data/catalog';
import { ProductPhoto } from './ProductPhoto';

interface FullCatalogModalProps {
  open: boolean;
  products: ProductItem[];
  onClose: () => void;
  onEquipProduct: (productId: string) => void;
  onAddToBag: (product: ProductItem, colorway: ProductColorway, packSize: number) => void;
}

export const FullCatalogModal: React.FC<FullCatalogModalProps> = ({
  open,
  products,
  onClose,
  onEquipProduct,
  onAddToBag,
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState<'All' | MainCategory>('All');
  const [query, setQuery] = React.useState('');

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [products, selectedCategory, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#070709]/96 backdrop-blur-2xl"
          role="dialog"
          aria-modal="true"
          aria-label="Repetto Sports Full Catalog"
        >
          {/* Top bar */}
          <div className="border-b border-white/10 px-4 py-4 sm:px-8">
            <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={LOGO_URL}
                  alt="Repetto Sports"
                  className="hidden h-8 w-auto object-contain sm:block"
                />
                <div>
                  <p className="text-xs font-medium text-[#FF622E]">
                    Sialkot Export Catalog · All {products.length} Subcategories · Est. 1945
                  </p>
                  <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Full OEM &amp; Custom Sports Lines
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search gloves, sliotar, horse bit, RS-..."
                    className="h-10 w-56 rounded-full border border-white/15 bg-white/5 pl-9 pr-4 text-xs text-white placeholder:text-zinc-500 focus:border-[#E64A19] focus:outline-none sm:w-72"
                  />
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close catalog"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Category filter tabs */}
            <div className="no-scrollbar mx-auto mt-4 flex max-w-[1360px] items-center gap-2 overflow-x-auto pb-1">
              {(['All', ...MAIN_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === 'All'
                    ? products.length
                    : products.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#E64A19] text-white'
                        : 'border border-white/12 bg-white/5 text-zinc-300 hover:text-white'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
              <span className="ml-auto font-mono text-xs text-zinc-400 whitespace-nowrap tabular-nums">
                {filtered.length} shown
              </span>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
            <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0E1015] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#E64A19]/45"
                >
                  <div className="relative flex aspect-[4/3.6] items-center justify-center overflow-hidden border-b border-white/8 bg-gradient-to-b from-white/[0.1] via-white/[0.03] to-black/35 p-4">
                    <span className="absolute top-3 left-3 font-mono text-[10px] font-semibold text-zinc-300 tabular-nums">
                      {product.sku}
                    </span>
                    <span
                      className="absolute top-3 right-3 text-[11px] font-bold"
                      style={{ color: product.badgeColor }}
                    >
                      {product.badgeText}
                    </span>
                    <ProductPhoto
                      src={product.productImage}
                      alt={product.name}
                      className="h-[92%] w-[92%] object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-medium text-zinc-400">
                      {product.category} · {product.subCategory}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">{product.material}</p>

                    <div className="mt-3 flex items-baseline justify-between border-t border-white/8 pt-3 font-mono text-xs tabular-nums">
                      <span className="text-sm font-semibold text-white">
                        ${product.unitPriceUsd}
                        <span className="text-[11px] font-normal text-zinc-400"> / unit FOB</span>
                      </span>
                      <span className="text-zinc-400">MOQ {product.moq}</span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onEquipProduct(product.id);
                          onClose();
                        }}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E64A19]/70 hover:text-[#FF622E] whitespace-nowrap cursor-pointer"
                      >
                        <span>3D Studio</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onAddToBag(product, product.colorways[0], product.moq)
                        }
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#E64A19] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FF622E] whitespace-nowrap cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Pack</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="mx-auto max-w-md py-24 text-center">
                <p className="font-display text-lg font-bold text-white">No matching products</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Clear your search query or choose another Repetto Sports category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-4 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
