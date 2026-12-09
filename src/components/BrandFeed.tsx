import React from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight, ArrowUp, ArrowUpRight, CheckCircle2, Plus } from 'lucide-react';
import {
  B2B_TIERS,
  FEED_SHOWCASES,
  IMAGES,
  LOGO_URL,
  MAIN_CATEGORIES,
  MATERIAL_SPECS,
  PRODUCTION_STAGES,
  TESTIMONIALS,
  type MainCategory,
  type ProductColorway,
  type ProductItem,
} from '../data/catalog';
import { ProductPhoto } from './ProductPhoto';

interface BrandFeedProps {
  products: ProductItem[];
  onEquipProduct: (productId: string) => void;
  onExploreCategory: (cat: MainCategory) => void;
  onAddToBag: (product: ProductItem, colorway: ProductColorway, packSize: number) => void;
  onOpenCatalog: () => void;
  onOpenBag: () => void;
  onOpenSampleModal: (mode: 'specs' | 'sample') => void;
  onBackToStudio: () => void;
}

interface BackgroundScene {
  id: string;
  label: string;
  image: string;
  filter?: string;
  objectPosition?: string;
}

const CATEGORY_CHAPTER_META: Record<
  MainCategory,
  {
    anchorId: string;
    chapterNum: string;
    subtitle: string;
    spotlightId: string;
  }
> = {
  Gloves: {
    anchorId: 'chapter-gloves',
    chapterNum: '01',
    subtitle: 'Goalkeeper, Boxing, Cycling, Ski & GAA Pro Gloves with 4mm German latex & full-grain hide.',
    spotlightId: 'feed-gk',
  },
  'Sports Balls': {
    anchorId: 'chapter-sports-balls',
    chapterNum: '02',
    subtitle: 'Thermo-bonded match soccer balls, hand-stitched training, rugby, handball, futsal & sliotars.',
    spotlightId: 'feed-balls',
  },
  'Sports Wear': {
    anchorId: 'chapter-sports-wear',
    chapterNum: '03',
    subtitle: 'Italian dye-sublimated soccer, basketball, baseball, American football, rugby & travel kits.',
    spotlightId: 'feed-teamwear',
  },
  'Horse Riding': {
    anchorId: 'chapter-horse-riding',
    chapterNum: '04',
    subtitle: 'Cabretta riding gloves, aniline leather chaps, 304 steel snaffle bits & quilted saddle pads.',
    spotlightId: 'feed-equestrian',
  },
  Miscellaneous: {
    anchorId: 'chapter-miscellaneous',
    chapterNum: '05',
    subtitle: 'Team kit bags, waxed leather gun covers, compression socks, mouth guards & cushioned grips.',
    spotlightId: 'feed-misc',
  },
};

const ALL_SCENES: BackgroundScene[] = [
  {
    id: 'scene-gloves-intro',
    label: 'Repetto Sports · Gloves Collection',
    image: IMAGES.goalkeeperPitch,
    filter: 'brightness(1.04) contrast(1.02)',
    objectPosition: '58% 18%',
  },
  {
    id: 'scene-boxing',
    label: 'Repetto Sports · Combat & Cycling Gloves',
    image: IMAGES.boxingBright,
    filter: 'brightness(1.05) contrast(1.02)',
    objectPosition: '54% 20%',
  },
  {
    id: 'scene-balls',
    label: 'Repetto Sports · Match Sports Balls',
    image: IMAGES.goalkeeperPitch,
    filter: 'brightness(1.04) contrast(1.02)',
    objectPosition: '50% 42%',
  },
  {
    id: 'scene-wear',
    label: 'Repetto Sports · Custom Teamwear Line',
    image: IMAGES.teamwearBright,
    filter: 'brightness(1.04) contrast(1.02)',
    objectPosition: '50% 18%',
  },
  {
    id: 'scene-equestrian',
    label: 'Repetto Sports · Horse Riding Gear',
    image: IMAGES.equestrianBright,
    filter: 'brightness(1.04) contrast(1.02)',
    objectPosition: '52% 24%',
  },
  {
    id: 'scene-misc',
    label: 'Repetto Sports · Kit Bags & Accessories',
    image: IMAGES.teamwearBright,
    filter: 'brightness(1.04) contrast(1.02)',
    objectPosition: '50% 24%',
  },
  {
    id: 'scene-manufacturing',
    label: 'Repetto Sports · Sialkot Factory Craft',
    image: IMAGES.boxingBright,
    filter: 'brightness(1.02) contrast(1.02)',
    objectPosition: '54% 20%',
  },
  {
    id: 'scene-materials',
    label: 'Repetto Sports · Latex, PU & Leather Specs',
    image: IMAGES.goalkeeperPitch,
    filter: 'brightness(1.02) contrast(1.02)',
    objectPosition: '56% 24%',
  },
  {
    id: 'scene-footer',
    label: 'Repetto Sports · Sialkot Since 1945',
    image: IMAGES.teamwearBright,
    filter: 'brightness(1.04)',
    objectPosition: '50% 20%',
  },
];

interface SmoothBackgroundLayerProps {
  scene: BackgroundScene;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const SmoothBackgroundLayer: React.FC<SmoothBackgroundLayerProps> = ({
  scene,
  index,
  total,
  progress,
}) => {
  const step = 1 / Math.max(1, total - 1);
  const center = index * step;
  const hold = step * 0.34;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, center + hold, center + step]
      : isLast
        ? [center - step, center - hold, 1]
        : [center - step, center - hold, center + hold, center + step],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0],
  );

  const scale = useTransform(
    progress,
    [Math.max(0, center - step), center, Math.min(1, center + step)],
    [1.045, 1.0, 1.025],
  );

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 will-change-transform transform-gpu"
    >
      <img
        src={scene.image}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        style={{
          objectPosition: scene.objectPosition,
          filter: scene.filter ?? 'none',
        }}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
};

export const BrandFeed: React.FC<BrandFeedProps> = ({
  products,
  onEquipProduct,
  onExploreCategory,
  onAddToBag,
  onOpenCatalog,
  onOpenBag,
  onOpenSampleModal,
  onBackToStudio,
}) => {
  const feedRef = React.useRef<HTMLDivElement | null>(null);

  const [displayPct, setDisplayPct] = React.useState(0);
  const [displayLabel, setDisplayLabel] = React.useState(ALL_SCENES[0].label);
  const [showHud, setShowHud] = React.useState(false);

  const [activeStageIdx, setActiveStageIdx] = React.useState<number>(2);
  const [activeMaterialId, setActiveMaterialId] = React.useState<string>(MATERIAL_SPECS[0].id);

  const { scrollYProgress } = useScroll({
    target: feedRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.22,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const clamped = Math.min(1, Math.max(0, v));
    const nextPct = Math.round(clamped * 100);
    setDisplayPct((prev) => (prev === nextPct ? prev : nextPct));

    const idx = Math.min(
      ALL_SCENES.length - 1,
      Math.max(0, Math.round(clamped * (ALL_SCENES.length - 1))),
    );
    const nextLabel = ALL_SCENES[idx].label;
    setDisplayLabel((prev) => (prev === nextLabel ? prev : nextLabel));

    const visible = clamped > 0.008 && clamped <= 1;
    setShowHud((prev) => (prev === visible ? prev : visible));
  });

  const activeStage = PRODUCTION_STAGES[activeStageIdx] ?? PRODUCTION_STAGES[0];
  const activeMaterial =
    MATERIAL_SPECS.find((m) => m.id === activeMaterialId) ?? MATERIAL_SPECS[0];

  const productMap = React.useMemo(() => {
    const map = new Map<string, ProductItem>();
    for (const p of products) map.set(p.id, p);
    return map;
  }, [products]);

  const showcaseMap = React.useMemo(() => {
    const map = new Map<string, (typeof FEED_SHOWCASES)[number]>();
    for (const s of FEED_SHOWCASES) map.set(s.id, s);
    return map;
  }, []);

  const scrollToChapter = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={feedRef} id="brand-feed" className="relative w-full bg-[#070709]">
      {/* Sticky full-bleed GPU-interpolated crossfading background canvas */}
      <div className="sticky top-0 -mb-[100vh] h-screen w-full overflow-hidden pointer-events-none z-0">
        {ALL_SCENES.map((scene, idx) => (
          <SmoothBackgroundLayer
            key={scene.id}
            scene={scene}
            index={idx}
            total={ALL_SCENES.length}
            progress={smoothProgress}
          />
        ))}

        {/* Balanced light-touch scrims keeping bright Repetto models & gear readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/48 via-[#070709]/14 to-[#070709]/36" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/70 via-transparent to-[#070709]/68" />
      </div>

      {/* Restored Full Editorial, Distributed 5-Chapter Catalog, Manufacturing, Material Matrix, B2B & Footer */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* SECTION 00: Editorial Overview & Category Quick-Jump Navigation */}
        <section className="flex min-h-[76vh] flex-col justify-center gap-8 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-200">
              <img
                src={LOGO_URL}
                alt="Repetto Sports"
                className="h-5 w-auto object-contain"
              />
              <span aria-hidden="true">·</span>
              <span>Sialkot Export Collection · All {products.length} Official Lines</span>
            </div>

            <h2
              className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[3.1rem]"
              style={{ textWrap: 'balance' }}
            >
              Every Repetto Sports glove, match ball, uniform &amp; equestrian line crafted in Sialkot
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
              Explore all five Repetto Sports product divisions distributed below — every multi-color cutout
              carries official Repetto Sports branding and ships worldwide directly from our Mori Gate factory.
            </p>

            {/* Quick-jump category filter bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {MAIN_CATEGORIES.map((cat) => {
                const meta = CATEGORY_CHAPTER_META[cat];
                const count = products.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => scrollToChapter(meta.anchorId)}
                    className="glass-panel-soft inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:border-[#E64A19]/75 hover:text-[#FF622E] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-[11px] text-[#FF622E] tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-[#FF622E] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Search All {products.length}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </section>

        {/* DISTRIBUTED HOMEPAGE PRODUCT CHAPTERS (All 30 Multi-Color Products Organized by Line) */}
        <div className="space-y-24 pb-16">
          {MAIN_CATEGORIES.map((category, catIdx) => {
            const meta = CATEGORY_CHAPTER_META[category];
            const catProducts = products.filter((p) => p.category === category);
            const spotlight = showcaseMap.get(meta.spotlightId);
            const spotlightProduct = spotlight ? productMap.get(spotlight.productId) : undefined;
            const alignRight = catIdx % 2 === 1;

            return (
              <section
                key={category}
                id={meta.anchorId}
                className="scroll-mt-24 pt-6"
                aria-label={`${category} Product Line`}
              >
                {/* Chapter Header + Dual Spotlight */}
                <div
                  className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${
                    alignRight ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-xl"
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#FF622E]">
                      <span className="font-mono tabular-nums">{meta.chapterNum}.</span>
                      <span>Repetto Sports · {category}</span>
                      <span aria-hidden="true" className="text-zinc-500">·</span>
                      <span className="font-mono text-zinc-300 tabular-nums">
                        {catProducts.length} Lines
                      </span>
                    </div>
                    <h3
                      className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
                      style={{ textWrap: 'balance' }}
                    >
                      {category} Collection
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {meta.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => onExploreCategory(category)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF622E] hover:underline cursor-pointer"
                    >
                      <span>Open {category} in 3D Studio</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>

                  {spotlight && spotlightProduct && (
                    <ShowcaseCard
                      item={spotlight}
                      product={spotlightProduct}
                      onEquip={() => onEquipProduct(spotlightProduct.id)}
                    />
                  )}
                </div>

                {/* Uniform Grid of EVERY Product in this Category */}
                <div
                  className={`mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                    catProducts.length <= 4
                      ? 'lg:grid-cols-4'
                      : catProducts.length === 5
                        ? 'lg:grid-cols-3 xl:grid-cols-5'
                        : 'lg:grid-cols-4'
                  }`}
                >
                  {catProducts.map((product, pIdx) => (
                    <motion.article
                      key={product.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{
                        duration: 0.42,
                        delay: Math.min(pIdx * 0.04, 0.24),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="surface-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:border-[#E64A19]/60 will-change-transform"
                    >
                      {/* Clean transparent PNG stage on dark ambient studio gradient */}
                      <div className="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden border-b border-white/8 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.08),rgba(8,9,13,0.92)_74%)] p-4">
                        <span className="absolute top-3 left-3 font-mono text-[10px] font-semibold text-zinc-400 tabular-nums">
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
                          className="h-[88%] w-[88%] object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                          <span className="truncate">{product.subCategory}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono whitespace-nowrap tabular-nums">
                            MOQ {product.moq}
                          </span>
                        </div>

                        <h4 className="mt-1 truncate font-display text-sm font-bold text-white sm:text-base">
                          {product.name}
                        </h4>

                        <p className="mt-1 truncate text-xs text-zinc-400">{product.material}</p>

                        <div className="mt-auto pt-3">
                          <div className="flex items-baseline justify-between border-t border-white/8 pt-2.5 font-mono text-xs tabular-nums">
                            <span className="font-semibold text-white">
                              ${product.unitPriceUsd}
                              <span className="text-[10px] font-normal text-zinc-400">
                                {' '}
                                / unit FOB
                              </span>
                            </span>
                            <span className="text-[11px] text-zinc-400">{product.leadTime}</span>
                          </div>

                          <div className="mt-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onEquipProduct(product.id)}
                              className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#E64A19]/70 hover:text-[#FF622E] whitespace-nowrap cursor-pointer"
                            >
                              <span>3D Studio</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onAddToBag(product, product.colorways[0], product.moq)
                              }
                              className="inline-flex items-center justify-center gap-1 rounded-full bg-[#E64A19] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#FF622E] whitespace-nowrap cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* SECTION 06: Manufacturing & 4-Stage Sialkot Factory Craft */}
        <section
          id="manufacturing"
          className="flex min-h-[88vh] items-center py-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[680px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-300">
              <span className="font-medium text-[#FF622E]">
                06. Repetto Sports · Mori Gate, Sialkot Since 1945
              </span>
              <span className="font-mono text-zinc-300 tabular-nums">
                Stage 0{activeStage.index + 1} / 04
              </span>
            </div>

            <h2
              className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Hand-stitched balls, 4mm latex gloves &amp; Italian ink sublimation
            </h2>

            {/* Factory strip banner */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-black/70 backdrop-blur-xl">
              <div className="relative h-32 w-full overflow-hidden sm:h-36">
                <img
                  src={IMAGES.boxingBright}
                  alt="Repetto Sports Sialkot master leather and sports goods workshop"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0E] via-[#090A0E]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <span className="text-xs font-semibold text-white">
                    Est. 1945 (M/s Abdul Aziz Mohd Shafi) · Direct OEM Exporter
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#FF622E] tabular-nums">
                    99.4% AQL Pass
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Stage Interactive Pipeline Selector */}
            <div
              className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
              role="tablist"
              aria-label="Manufacturing stages"
            >
              {PRODUCTION_STAGES.map((stage) => {
                const active = stage.index === activeStageIdx;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStageIdx(stage.index)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E64A19] ${
                      active
                        ? 'border-[#E64A19] bg-[#E64A19] text-white shadow-[0_8px_24px_rgba(230,74,25,0.38)]'
                        : 'border-white/12 bg-black/72 text-zinc-200 hover:border-white/30'
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] font-medium tabular-nums ${
                        active ? 'text-white/80' : 'text-zinc-400'
                      }`}
                    >
                      {stage.code}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-bold">
                      {stage.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Card */}
            <div className="surface-card mt-4 rounded-2xl p-6 shadow-2xl">
              <p className="text-xs font-medium text-[#FF622E]">
                {activeStage.tag}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                {activeStage.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {activeStage.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenSampleModal('specs')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#FF622E] whitespace-nowrap cursor-pointer"
                >
                  <span>View Production Specs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSampleModal('sample')}
                  className="rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E64A19]/70 hover:text-[#FF622E] whitespace-nowrap cursor-pointer"
                >
                  Request Custom Sample
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 07: Material Engineering Matrix */}
        <section className="flex min-h-[84vh] items-center justify-end py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[660px]"
          >
            <p className="text-xs font-medium text-[#FF622E]">
              07. Performance Materials · Latex, PU &amp; Textile Matrix
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              German Giga latex, microfiber PU &amp; full-grain leather
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MATERIAL_SPECS.map((mat) => {
                const isSelected = mat.id === activeMaterial.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveMaterialId(mat.id)}
                    className={`rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E64A19] ${
                      isSelected
                        ? 'border-[#E64A19] bg-[#141218]/94 shadow-[0_0_28px_rgba(230,74,25,0.22)]'
                        : 'border-white/12 bg-black/72 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-white">
                        {mat.name}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#FF622E] whitespace-nowrap shrink-0 tabular-nums">
                        {mat.gsm}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400">
                      {mat.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="surface-card mt-4 rounded-2xl p-6 shadow-2xl">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {activeMaterial.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-zinc-400">
                    {activeMaterial.code}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onEquipProduct(activeMaterial.equipProductId)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#FF622E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Equip in Studio</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeMaterial.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                <MetricBar label="Breathability" value={activeMaterial.stats.breathability} />
                <MetricBar label="Grip & Flexibility" value={activeMaterial.stats.mobility} />
                <MetricBar label="Abrasion Shield" value={activeMaterial.stats.abrasion} />
                <MetricBar label="Weather Control" value={activeMaterial.stats.wicking} />
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 08: Global B2B Supply & Private Label */}
        <section className="flex min-h-[82vh] items-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[740px]"
          >
            <p className="text-xs font-medium text-[#FF622E]">
              08. Global B2B Supply &amp; Private Label
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Direct Sialkot export for clubs, sports brands &amp; global distributors
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {B2B_TIERS.map((tier) => (
                <div key={tier.title} className="surface-card flex flex-col justify-between rounded-2xl p-5">
                  <div>
                    <p className="text-xs font-medium text-[#FF622E]">{tier.kicker}</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {tier.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {tier.description}
                    </p>
                  </div>
                  <p className="mt-4 font-mono text-[11px] font-semibold text-zinc-400 tabular-nums">
                    {tier.moq}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <blockquote key={t.author} className="surface-card rounded-2xl p-5">
                  <p className="text-xs leading-relaxed text-zinc-200">{t.quote}</p>
                  <footer className="mt-3 text-xs font-semibold text-white">
                    {t.author}{' '}
                    <span className="font-normal text-zinc-400">· {t.org}</span>
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-black/78 px-5 py-4">
              <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-200">
                <CheckCircle2 className="h-4 w-4 text-[#FF622E] shrink-0" />
                <span>7-Day Sample Turnaround · Custom Branded Packaging</span>
              </div>
              <button
                type="button"
                onClick={onOpenBag}
                className="rounded-full bg-[#E64A19] px-5 py-2 text-xs font-bold text-white transition-all hover:bg-[#FF622E] whitespace-nowrap cursor-pointer"
              >
                Open Inquiry Bag
              </button>
            </div>
          </motion.div>
        </section>

        {/* FOOTER CARD with Official Repetto Sports Logo & Real Contact Details */}
        <footer className="flex min-h-[70vh] items-end justify-end pb-20 pt-16">
          <div className="glass-panel w-full max-w-[700px] rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <img
                  src={LOGO_URL}
                  alt="Repetto Sports"
                  className="h-9 w-auto object-contain sm:h-11"
                />
                <p className="mt-2 text-[11px] font-medium tracking-[0.12em] text-zinc-400">
                  SIALKOT · SINCE 1945 · GLOVES · BALLS · SPORTSWEAR · HORSE RIDING
                </p>
              </div>
              <button
                type="button"
                onClick={onBackToStudio}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#FF622E] whitespace-nowrap cursor-pointer"
              >
                <span>Back to 3D Studio</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              Repetto Sports | 23/160 Mori Gate, Sialkot 51310 - Pakistan · Est. 1945 (originally
              M/s Abdul Aziz Mohd Shafi). Trusted custom-made manufacturer &amp; global exporter of
              Goalkeeper, Boxing, Cycling, Ski &amp; GAA Gloves, Match Sports Balls, Sublimated
              Teamwear, Horse Riding Gear, and Kit Bags.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-zinc-300 tabular-nums">
              <a href="tel:+923009615949" className="hover:text-[#FF622E] transition-colors">
                +92 300 961 5949
              </a>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <a href="mailto:info@repettosports.net" className="hover:text-[#FF622E] transition-colors">
                info@repettosports.net
              </a>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <a
                href="https://www.repettosports.net/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#FF622E] transition-colors"
              >
                www.repettosports.net
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium text-zinc-300">
              {MAIN_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => scrollToChapter(CATEGORY_CHAPTER_META[cat].anchorId)}
                  className="hover:text-[#FF622E] transition-colors cursor-pointer"
                >
                  {cat}
                </button>
              ))}
              <button
                type="button"
                onClick={onOpenCatalog}
                className="hover:text-[#FF622E] transition-colors cursor-pointer"
              >
                Full Catalog
              </button>
              <button
                type="button"
                onClick={onOpenBag}
                className="hover:text-[#FF622E] transition-colors cursor-pointer"
              >
                Inquiry Bag
              </button>
            </div>

            <p className="mt-4 text-[11px] text-zinc-500">
              © {new Date().getFullYear()} Repetto Sports · OEM &amp; Custom Sports Goods Exporter · 23/160 Mori Gate, Sialkot 51310, Pakistan
            </p>
          </div>
        </footer>
      </div>

      {/* Floating Bottom-Right GPU-Driven Scroll Scene & Progress HUD */}
      <div
        className={`fixed right-4 bottom-4 z-40 transition-all duration-300 sm:right-6 sm:bottom-6 ${
          showHud ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        aria-live="polite"
      >
        <div className="glass-panel flex items-center gap-3 rounded-full px-4 py-2 text-xs shadow-2xl">
          <span className="max-w-[200px] truncate font-medium text-zinc-200 sm:max-w-[260px]">
            {displayLabel}
          </span>
          <span aria-hidden="true" className="text-zinc-500">
            ·
          </span>
          <span className="font-mono font-semibold text-[#FF622E] tabular-nums">
            {displayPct}%
          </span>
          <div className="hidden h-1 w-16 overflow-hidden rounded-full bg-white/15 sm:block">
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
              className="h-full w-full rounded-full bg-[#E64A19]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface ShowcaseCardProps {
  item: (typeof FEED_SHOWCASES)[number];
  product: ProductItem;
  onEquip: () => void;
}

const ShowcaseCard: React.FC<ShowcaseCardProps> = ({ item, product, onEquip }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card w-full max-w-[520px] overflow-hidden rounded-3xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.68)] will-change-transform"
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="relative flex aspect-[4/4.3] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.09),rgba(8,9,13,0.9)_75%)] p-4">
          <span className="absolute top-2.5 left-2.5 font-mono text-[10px] font-semibold text-zinc-300 tabular-nums">
            {product.sku}
          </span>
          <ProductPhoto
            src={product.productImage}
            alt={product.name}
            className="h-[88%] w-[88%] object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.82)] transition-transform duration-300 hover:scale-105"
          />
        </div>
        <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#101218]">
          <img
            src={item.bgImage}
            alt={item.title}
            referrerPolicy="no-referrer"
            style={{
              objectPosition: item.modelObjectPosition ?? '50% 22%',
              filter: item.bgFilter ?? 'none',
            }}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#FF622E]">
            {item.kicker}
          </p>
          <h4 className="truncate font-display text-base font-bold text-white sm:text-lg">
            {item.title}
          </h4>
        </div>
        <button
          type="button"
          onClick={onEquip}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#FF622E] active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Equip in Studio</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.article>
  );
};

interface MetricBarProps {
  label: string;
  value: number;
}

const MetricBar: React.FC<MetricBarProps> = ({ label, value }) => (
  <div>
    <div className="mb-1.5 flex items-center justify-between text-xs">
      <span className="font-medium text-zinc-200">{label}</span>
      <span className="font-mono font-semibold text-[#FF622E] tabular-nums">{value}%</span>
    </div>
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/12">
      <motion.div
        initial={false}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="h-full rounded-full bg-gradient-to-r from-[#E64A19] to-[#FF7849]"
      />
    </div>
  </div>
);
