import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import {
  HERO_FEATURED_IDS,
  PRODUCTS,
  type MainCategory,
  type ProductColorway,
  type ProductItem,
  type StudioCategoryTab,
} from './data/catalog';
import { Navbar, type ActiveNavSection } from './components/Navbar';
import { StudioCarousel } from './components/StudioCarousel';
import { BrandFeed } from './components/BrandFeed';
import { FullCatalogModal } from './components/FullCatalogModal';
import { InquiryBagDrawer, type BagLineItem } from './components/InquiryBagDrawer';
import { SampleRequestModal } from './components/SampleRequestModal';

const STORAGE_KEY = 'repetto_sports_inquiry_bag_v4';

function loadSavedBag(): BagLineItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is BagLineItem =>
        Boolean(
          item?.key &&
            item?.product?.id &&
            item?.product?.productImage &&
            item?.colorway?.id &&
            item?.quantity > 0,
        ),
    );
  } catch {
    return [];
  }
}

export default function App() {
  // Default to "All Products" (shows curated flagship slide per main line; category tabs show all 30 subcategories).
  const [activeTab, setActiveTab] = React.useState<StudioCategoryTab>('All Products');
  const [activeProductId, setActiveProductId] = React.useState<string>('goalkeeper-gloves');

  const [catalogOpen, setCatalogOpen] = React.useState(false);
  const [bagOpen, setBagOpen] = React.useState(false);
  const [sampleModalMode, setSampleModalMode] = React.useState<'specs' | 'sample' | null>(null);
  const [scrolledToMfg, setScrolledToMfg] = React.useState(false);

  const [bagItems, setBagItems] = React.useState<BagLineItem[]>(loadSavedBag);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const toastTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  React.useEffect(() => {
    const onScroll = () => {
      const mfgEl = document.getElementById('manufacturing');
      if (!mfgEl) return;
      const r = mfgEl.getBoundingClientRect();
      setScrolledToMfg(r.top < window.innerHeight * 0.5 && r.bottom > 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = React.useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const handleChangeTab = React.useCallback(
    (tab: StudioCategoryTab) => {
      setActiveTab(tab);
      if (tab === 'All Products') {
        if (!HERO_FEATURED_IDS.includes(activeProductId)) {
          setActiveProductId(HERO_FEATURED_IDS[0]);
        }
        return;
      }
      const first = PRODUCTS.find((p) => p.category === tab);
      if (first) setActiveProductId(first.id);
    },
    [activeProductId],
  );

  const scrollToStudio = React.useCallback(() => {
    setCatalogOpen(false);
    setBagOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEquipProduct = React.useCallback((productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (!found) return;
    setActiveTab(found.category);
    setActiveProductId(found.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExploreCategory = React.useCallback(
    (cat: MainCategory) => {
      handleChangeTab(cat);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [handleChangeTab],
  );

  const handleExploreFeed = React.useCallback(() => {
    const el = document.getElementById('brand-feed');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleSelectManufacturing = React.useCallback(() => {
    setCatalogOpen(false);
    setBagOpen(false);
    const el = document.getElementById('manufacturing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleAddToBag = React.useCallback(
    (product: ProductItem, colorway: ProductColorway, packSize: number) => {
      const key = `${product.id}__${colorway.id}`;
      setBagItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + packSize } : item,
          );
        }
        return [...prev, { key, product, colorway, quantity: packSize }];
      });
      showToast(`Added ${packSize} × ${product.name} (${colorway.label})`);
    },
    [showToast],
  );

  const handleUpdateQty = React.useCallback((key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = React.useCallback((key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearBag = React.useCallback(() => {
    setBagItems([]);
  }, []);

  const totalBagUnits = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const activeNav: ActiveNavSection = bagOpen
    ? 'bag'
    : catalogOpen
      ? 'catalog'
      : scrolledToMfg
        ? 'manufacturing'
        : 'studio';

  return (
    <div className="min-h-screen bg-[#070709] text-white">
      <Navbar
        activeNav={activeNav}
        bagCount={totalBagUnits}
        onSelectStudio={scrollToStudio}
        onOpenCatalog={() => {
          setBagOpen(false);
          setCatalogOpen(true);
        }}
        onSelectManufacturing={handleSelectManufacturing}
        onOpenBag={() => {
          setCatalogOpen(false);
          setBagOpen(true);
        }}
      />

      <main>
        <StudioCarousel
          products={PRODUCTS}
          activeTab={activeTab}
          activeProductId={activeProductId}
          onChangeTab={handleChangeTab}
          onSelectProduct={setActiveProductId}
          onAddToBag={handleAddToBag}
          onExploreFeed={handleExploreFeed}
        />

        <BrandFeed
          products={PRODUCTS}
          onEquipProduct={handleEquipProduct}
          onExploreCategory={handleExploreCategory}
          onAddToBag={handleAddToBag}
          onOpenCatalog={() => setCatalogOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          onOpenSampleModal={(mode) => setSampleModalMode(mode)}
          onBackToStudio={scrollToStudio}
        />
      </main>

      <FullCatalogModal
        open={catalogOpen}
        products={PRODUCTS}
        onClose={() => setCatalogOpen(false)}
        onEquipProduct={handleEquipProduct}
        onAddToBag={handleAddToBag}
      />

      <InquiryBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      <SampleRequestModal
        mode={sampleModalMode}
        onClose={() => setSampleModalMode(null)}
        onSwitchMode={(mode) => setSampleModalMode(mode)}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
            role="status"
            aria-live="polite"
          >
            <div className="glass-panel flex items-center gap-2.5 rounded-full border-[#E64A19]/50 px-4 py-2 text-xs font-medium text-white shadow-2xl">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E64A19] text-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span className="whitespace-nowrap">{toastMsg}</span>
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="ml-1 font-bold text-[#FF622E] hover:underline whitespace-nowrap cursor-pointer"
              >
                View Bag
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
