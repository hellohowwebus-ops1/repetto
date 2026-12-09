import React from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowDown, ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import {
  HERO_FEATURED_IDS,
  LOGO_URL,
  STUDIO_TABS,
  type ProductColorway,
  type ProductItem,
  type StudioCategoryTab,
} from '../data/catalog';
import { ProductPhoto } from './ProductPhoto';

interface StudioCarouselProps {
  products: ProductItem[];
  activeTab: StudioCategoryTab;
  activeProductId: string;
  onChangeTab: (tab: StudioCategoryTab) => void;
  onSelectProduct: (id: string) => void;
  onAddToBag: (product: ProductItem, colorway: ProductColorway, packSize: number) => void;
  onExploreFeed: () => void;
}

const PACK_OPTIONS = [25, 50, 100];

function getContinuousCircularOffset(
  index: number,
  continuousActive: number,
  total: number,
): number {
  if (total <= 1) return 0;
  let diff = index - continuousActive;
  const half = total / 2;
  while (diff > half) diff -= total;
  while (diff < -half) diff += total;
  return diff;
}

interface CoverflowSlideCardProps {
  product: ProductItem;
  index: number;
  total: number;
  continuousIdxMotion: MotionValue<number>;
  isSelectedCenter: boolean;
  activeColorway: ProductColorway;
  onSelectSlide: (idx: number) => void;
}

const CoverflowSlideCard: React.FC<CoverflowSlideCardProps> = ({
  product,
  index,
  total,
  continuousIdxMotion,
  isSelectedCenter,
  activeColorway,
  onSelectSlide,
}) => {
  const offset = useTransform(continuousIdxMotion, (c) =>
    getContinuousCircularOffset(index, c, total),
  );

  const x = useTransform(offset, [-2.5, -2, -1, 0, 1, 2, 2.5], [-680, -540, -320, 0, 320, 540, 680]);
  const scale = useTransform(offset, [-2.5, -2, -1, 0, 1, 2, 2.5], [0.5, 0.62, 0.78, 1.0, 0.78, 0.62, 0.5]);
  const rotateY = useTransform(offset, [-2.5, -2, -1, 0, 1, 2, 2.5], [26, 22, 13, 0, -13, -22, -26]);
  const opacity = useTransform(offset, [-2.45, -2, -1, 0, 1, 2, 2.45], [0, 0.72, 0.92, 1, 0.92, 0.72, 0]);
  const zIndex = useTransform(offset, (o) => Math.round(40 - Math.abs(o) * 10));
  const detailOpacity = useTransform(offset, [-0.55, -0.18, 0, 0.18, 0.55], [0, 0.95, 1, 0.95, 0]);
  const sideLabelOpacity = useTransform(offset, [-0.65, -0.35, 0, 0.35, 0.65], [1, 0.35, 0, 0.35, 1]);
  const pointerEvents = useTransform(offset, (o) => (Math.abs(o) <= 2.35 ? 'auto' : 'none'));

  return (
    <motion.div
      style={{
        x,
        scale,
        rotateY,
        opacity,
        zIndex,
        pointerEvents,
      }}
      className="absolute w-[264px] sm:w-[298px] lg:w-[322px] will-change-transform transform-gpu"
    >
      <div
        onClick={() => {
          if (!isSelectedCenter) onSelectSlide(index);
        }}
        role={isSelectedCenter ? undefined : 'button'}
        tabIndex={isSelectedCenter ? -1 : 0}
        onKeyDown={(e) => {
          if (!isSelectedCenter && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onSelectSlide(index);
          }
        }}
        aria-label={isSelectedCenter ? undefined : `Select ${product.name}`}
        className={`group rounded-[28px] border p-4 backdrop-blur-[4px] transition-colors duration-200 ${
          isSelectedCenter
            ? 'border-white/28 bg-gradient-to-b from-black/22 via-black/12 to-black/74 shadow-[0_28px_70px_rgba(0,0,0,0.48)]'
            : 'cursor-pointer border-white/18 bg-black/22 hover:border-[#E64A19]/75 hover:bg-black/36'
        }`}
      >
        {/* Top SKU & Spec Badge (fades smoothly in for center slide) */}
        <motion.div
          style={{ opacity: detailOpacity }}
          className="flex items-center justify-between text-[10px]"
        >
          <span className="font-mono font-semibold text-zinc-100 tabular-nums drop-shadow">
            {product.sku}
          </span>
          <span className="font-semibold tracking-wide text-[#FF622E] drop-shadow">
            {product.badgeText}
          </span>
        </motion.div>

        {/* Continuous Pure Transparent Cutout Stage (never unmounts mid-scroll!) */}
        <div className="relative my-2 flex h-[230px] w-full items-center justify-center sm:h-[262px] lg:h-[290px]">
          <ProductPhoto
            src={product.productImage}
            alt={product.name}
            filter={isSelectedCenter ? activeColorway.photoFilter : undefined}
            className="max-h-full max-w-full object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.72)] transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Bottom Caption Area — Full Details when Center, Compact Pill when Side */}
        <div className="relative mt-1 min-h-[54px] border-t border-white/15 pt-3">
          <motion.div
            style={{ opacity: detailOpacity }}
            className="flex items-end justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#FF622E]">
                {product.category} · {String(index + 1).padStart(2, '0')}/
                {String(total).padStart(2, '0')}
              </p>
              <h1 className="truncate font-display text-base font-bold text-white sm:text-lg">
                {product.name}
              </h1>
            </div>
            <img
              src={LOGO_URL}
              alt="Repetto Sports"
              className="h-4 w-auto object-contain shrink-0 opacity-95"
            />
          </motion.div>

          <motion.div
            style={{ opacity: sideLabelOpacity }}
            className="pointer-events-none absolute inset-x-0 top-3 flex justify-center"
          >
            <span className="rounded-full bg-black/58 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {product.shortName}
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export const StudioCarousel: React.FC<StudioCarouselProps> = ({
  products,
  activeTab,
  activeProductId,
  onChangeTab,
  onSelectProduct,
  onAddToBag,
  onExploreFeed,
}) => {
  const [selectedColorwayId, setSelectedColorwayId] = React.useState<string>('original');
  const [packIndex, setPackIndex] = React.useState(0);
  const [justAdded, setJustAdded] = React.useState(false);
  const [bgFailed, setBgFailed] = React.useState<Record<string, boolean>>({});

  const heroTrackRef = React.useRef<HTMLElement | null>(null);
  const dragStartX = React.useRef<number | null>(null);
  const programmaticScrollUntil = React.useRef<number>(0);
  const isFromScrollRef = React.useRef<boolean>(false);
  const hasMountedRef = React.useRef<boolean>(false);

  const visibleProducts = React.useMemo(() => {
    if (activeTab === 'All Products') {
      const byId = new Map(products.map((p) => [p.id, p]));
      return HERO_FEATURED_IDS.map((id) => byId.get(id)).filter(
        (p): p is ProductItem => Boolean(p),
      );
    }
    return products.filter((p) => p.category === activeTab);
  }, [products, activeTab]);

  const activeIndex = Math.max(
    0,
    visibleProducts.findIndex((p) => p.id === activeProductId),
  );
  const activeProduct = visibleProducts[activeIndex] ?? visibleProducts[0] ?? products[0];

  React.useEffect(() => {
    setSelectedColorwayId('original');
  }, [activeProduct?.id]);

  const activeColorway: ProductColorway = React.useMemo(() => {
    return (
      activeProduct.colorways.find((c) => c.id === selectedColorwayId) ?? activeProduct.colorways[0]
    );
  }, [activeProduct, selectedColorwayId]);

  // Silky GPU-springed continuous scroll driver across entire Hero runway
  const { scrollYProgress } = useScroll({
    target: heroTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothHeroProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.24,
    restDelta: 0.0005,
  });

  const continuousIdxMotion = useTransform(
    smoothHeroProgress,
    (p) => Math.max(0, Math.min(1, p)) * Math.max(0, visibleProducts.length - 1),
  );

  useMotionValueEvent(continuousIdxMotion, 'change', (latestIdx) => {
    if (Date.now() < programmaticScrollUntil.current) return;
    const total = visibleProducts.length;
    if (total <= 1) return;
    const rounded = Math.max(0, Math.min(total - 1, Math.round(latestIdx)));
    const targetProd = visibleProducts[rounded];
    if (targetProd && targetProd.id !== activeProductId) {
      isFromScrollRef.current = true;
      onSelectProduct(targetProd.id);
    }
  });

  const scrollToSlideIndex = React.useCallback(
    (targetIdx: number) => {
      const total = visibleProducts.length;
      const clampedIdx = Math.max(0, Math.min(total - 1, targetIdx));
      const targetProd = visibleProducts[clampedIdx];
      if (!targetProd) return;

      programmaticScrollUntil.current = Date.now() + 650;
      isFromScrollRef.current = true;
      onSelectProduct(targetProd.id);

      const el = heroTrackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const elTop = rect.top + window.scrollY;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const frac = total <= 1 ? 0 : clampedIdx / (total - 1);

      window.scrollTo({
        top: elTop + scrollable * frac,
        behavior: 'smooth',
      });
    },
    [visibleProducts, onSelectProduct],
  );

  // When activeProductId or activeTab changes externally (e.g. "3D Studio" button in BrandFeed or CatalogModal),
  // scroll the hero stage smoothly straight to that slide.
  React.useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (isFromScrollRef.current) {
      isFromScrollRef.current = false;
      return;
    }
    scrollToSlideIndex(activeIndex);
  }, [activeProductId, activeTab, activeIndex, scrollToSlideIndex]);

  const stepCarousel = React.useCallback(
    (delta: number) => {
      if (visibleProducts.length <= 1) return;
      const nextIdx = (activeIndex + delta + visibleProducts.length) % visibleProducts.length;
      scrollToSlideIndex(nextIdx);
    },
    [activeIndex, visibleProducts.length, scrollToSlideIndex],
  );

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const el = heroTrackRef.current;
      if (!el) return;
      if (window.scrollY > el.offsetTop + el.offsetHeight) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepCarousel(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepCarousel(-1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [stepCarousel]);

  const handleAdd = () => {
    onAddToBag(activeProduct, activeColorway, PACK_OPTIONS[packIndex]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      stepCarousel(dx < 0 ? 1 : -1);
    }
  };

  const combinedBgFilter = [
    activeProduct.bgFilter && activeProduct.bgFilter !== 'none' ? activeProduct.bgFilter : '',
    activeColorway.id !== 'original' ? activeColorway.photoFilter : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Generous smooth runway (~55vh per product slide) so vertical scrolling glides naturally across all Hero items
  const trackHeightVh = 100 + Math.max(1, visibleProducts.length - 1) * 55;

  return (
    <section
      ref={heroTrackRef}
      id="studio"
      style={{ height: `${trackHeightVh}vh` }}
      className="relative w-full bg-[#070709]"
      aria-label="Repetto Sports 3D Studio Carousel"
    >
      {/* Sticky full-viewport stage: stays pinned while scrubbing smoothly through every Hero product */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-18 pb-5">
        {/* Bright Daylight-Clear Repetto Campaign Background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.div
              key={`${activeProduct.bgImage}-${activeColorway.id}`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 will-change-transform transform-gpu"
            >
              {!bgFailed[activeProduct.bgImage] ? (
                <img
                  src={activeProduct.bgImage}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBgFailed((prev) => ({ ...prev, [activeProduct.bgImage]: true }))
                  }
                  style={{
                    objectPosition: activeProduct.bgObjectPosition ?? '50% 18%',
                    filter: combinedBgFilter
                      ? `${combinedBgFilter} brightness(1.06) contrast(1.02)`
                      : 'brightness(1.06) contrast(1.02)',
                  }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#1A1210] via-[#0B0C10] to-[#070709]" />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Ultra-light slim top/bottom edge scrims ONLY */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#070709]/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070709]/85 via-[#070709]/32 to-transparent" />
        </div>

        {/* Single Compact Top Category Bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1380px] items-center justify-center px-4 pt-1">
          <div
            className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/18 bg-black/52 p-1 backdrop-blur-md"
            role="tablist"
            aria-label="Main product categories"
          >
            {STUDIO_TABS.map((tab) => {
              const active = tab === activeTab;
              const count =
                tab === 'All Products'
                  ? HERO_FEATURED_IDS.length
                  : products.filter((p) => p.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    programmaticScrollUntil.current = Date.now() + 620;
                    onChangeTab(tab);
                    const el = heroTrackRef.current;
                    if (el && window.scrollY > el.offsetTop + 80) {
                      window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
                    }
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E64A19] ${
                    active
                      ? 'bg-[#E64A19] text-white shadow-[0_0_20px_rgba(230,74,25,0.48)]'
                      : 'text-zinc-100 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  <span>{tab === 'All Products' ? 'Featured' : tab}</span>
                  <span
                    className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                      active ? 'text-white/85' : 'text-zinc-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Continuous 60FPS Scroll-Scrubbed 3D Coverflow Stage */}
        <div
          className="studio-perspective relative z-10 my-auto flex h-[390px] w-full items-center justify-center select-none sm:h-[445px] lg:h-[485px]"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {/* Left Navigation Button */}
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            aria-label="Previous product"
            className="absolute left-3 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-[#E64A19] hover:text-[#FF622E] active:scale-95 sm:left-6 lg:left-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E64A19]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Navigation Button */}
          <button
            type="button"
            onClick={() => stepCarousel(1)}
            aria-label="Next product"
            className="absolute right-3 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-[#E64A19] hover:text-[#FF622E] active:scale-95 sm:right-6 lg:right-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E64A19]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Continuous 3D Coverflow Cards */}
          <div className="relative flex h-full w-full items-center justify-center">
            {visibleProducts.map((product, index) => (
              <CoverflowSlideCard
                key={product.id}
                product={product}
                index={index}
                total={visibleProducts.length}
                continuousIdxMotion={continuousIdxMotion}
                isSelectedCenter={index === activeIndex}
                activeColorway={activeColorway}
                onSelectSlide={scrollToSlideIndex}
              />
            ))}
          </div>
        </div>

        {/* Bottom Floating Control Dock + Smooth Scroll Rail + Explore Feed CTA */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1380px] flex-col items-center justify-center gap-3 px-4 lg:flex-row">
          <div className="glass-panel flex w-full max-w-[800px] flex-wrap items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 sm:flex-nowrap sm:rounded-full sm:px-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/12 bg-white/10 p-1">
                <ProductPhoto
                  src={activeProduct.productImage}
                  alt={activeProduct.name}
                  filter={activeColorway.photoFilter}
                  className="h-full w-full object-contain drop-shadow"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white sm:text-sm">
                  {activeProduct.name}
                </p>
                <p className="truncate text-[11px] font-medium text-[#FF622E]">
                  {activeProduct.sku} · ${activeProduct.unitPriceUsd} FOB · MOQ {activeProduct.moq}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Colorway preview">
              {activeProduct.colorways.map((cw) => {
                const isSelected = selectedColorwayId === cw.id;
                return (
                  <button
                    key={cw.id}
                    type="button"
                    onClick={() => setSelectedColorwayId(cw.id)}
                    title={cw.label}
                    aria-label={`Preview ${cw.label}`}
                    className={`h-5 w-5 rounded-full transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isSelected
                        ? 'scale-115 ring-2 ring-[#E64A19] ring-offset-2 ring-offset-[#0A0B0F]'
                        : 'opacity-80 hover:scale-110 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: cw.swatch }}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPackIndex((prev) => (prev + 1) % PACK_OPTIONS.length)}
                title="Click to cycle MOQ pack quantity"
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
              >
                Pack #{PACK_OPTIONS[packIndex]}
              </button>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-[#FF622E] active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onExploreFeed}
            className="glass-panel-soft inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-zinc-100 transition-all duration-150 hover:border-[#E64A19]/70 hover:text-[#FF622E] whitespace-nowrap shrink-0 cursor-pointer lg:absolute lg:right-6"
          >
            <span className="font-mono text-[11px] text-[#FF622E] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')}/{String(visibleProducts.length).padStart(2, '0')}
            </span>
            <span>All 30 Products</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#FF622E]" />
          </button>

          {/* Thin Smooth GPU Scroll-Progress Indicator at Very Bottom */}
          <div className="pointer-events-none absolute inset-x-0 -bottom-5 h-[2px] bg-white/10">
            <motion.div
              style={{ scaleX: smoothHeroProgress, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-[#E64A19]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
