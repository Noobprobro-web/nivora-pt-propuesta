import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import type {
  ProductLandingConfig,
  ProductVariantGroup,
  ProductVariantOption,
} from '../data/landingTypes';
import {
  assetUrl,
  formatEUR,
  getPortugalShippingTimeline,
} from '../utils/format';
import { CodOrderModal } from './CodOrderModal';
import { Reveal } from './Reveal';

interface ProductLandingTemplateProps {
  config: ProductLandingConfig;
}

function renderBoldText(text: string): React.ReactNode[] {
  const parts = text.split(/(<strong>.*?<\/strong>)/g);
  return parts.map((part, idx) => {
    const match = part.match(/^<strong>(.*)<\/strong>$/);
    if (match) {
      return (
        <strong key={idx} className="font-semibold text-[#181615]">
          {match[1]}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function getInitialVariants(variants?: ProductVariantGroup[]): Record<string, string> {
  if (!variants || variants.length === 0) return {};
  const initial: Record<string, string> = {};
  for (const group of variants) {
    if (group.options.length > 0) {
      initial[group.id] = group.options[0].id;
    }
  }
  return initial;
}

function formatVariantSummaryPart(
  group: ProductVariantGroup,
  option: ProductVariantOption
): string {
  const lowerLabel = group.label.toLowerCase();
  if (
    (lowerLabel === 'tamanho' || lowerLabel === 'talla') &&
    !option.label.toLowerCase().includes(lowerLabel)
  ) {
    return `${group.label} ${option.label}`;
  }
  return option.label;
}

export const ProductLandingTemplate: React.FC<ProductLandingTemplateProps> = ({
  config,
}) => {
  const { addItem } = useCart();
  const { navigate } = useRouter();

  const packs = config.packs ?? [];
  const hasPacks = packs.length > 0;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedPackId, setSelectedPackId] = useState<string>(() => {
    if (!config.packs || config.packs.length === 0) return '';
    const popular = config.packs.find((p) => p.isPopular);
    return popular ? popular.id : config.packs[0].id;
  });

  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() =>
    getInitialVariants(config.variants)
  );
  const [codModalOpen, setCodModalOpen] = useState(false);

  const [activeDemoIdx, setActiveDemoIdx] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const heroCtaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setActiveDemoIdx(0);
    const nextPacks = config.packs ?? [];
    const popular = nextPacks.find((p) => p.isPopular);
    setSelectedPackId(popular ? popular.id : nextPacks[0]?.id ?? '');
    setSelectedVariants(getInitialVariants(config.variants));
  }, [config]);

  useEffect(() => {
    const ctaEl = heroCtaRef.current;
    const footerEl = document.getElementById('site-footer');
    if (!ctaEl) return;

    let ctaVisible = true;
    let footerVisible = false;

    const updateBar = () => {
      setShowStickyBar(!ctaVisible && !footerVisible);
    };

    const ctaObserver = new IntersectionObserver(
      (entries) => {
        ctaVisible = entries[0]?.isIntersecting ?? true;
        updateBar();
      },
      { threshold: 0.1 }
    );
    ctaObserver.observe(ctaEl);

    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          footerVisible = entries[0]?.isIntersecting ?? false;
          updateBar();
        },
        { threshold: 0.05 }
      );
      footerObserver.observe(footerEl);
    }

    return () => {
      ctaObserver.disconnect();
      footerObserver?.disconnect();
    };
  }, [config.slug]);

  const activePack = useMemo(() => {
    if (!hasPacks) return null;
    return packs.find((p) => p.id === selectedPackId) ?? packs[0];
  }, [hasPacks, packs, selectedPackId]);

  const activePrice = hasPacks && activePack ? activePack.price : (config.price ?? 0);
  const activeCompareAt =
    hasPacks && activePack ? activePack.compareAt : (config.compareAt ?? activePrice);
  const directSavings = Math.max(0, activeCompareAt - activePrice);
  const directDiscountPct =
    activeCompareAt > activePrice
      ? Math.round((directSavings / activeCompareAt) * 100)
      : 0;

  const resolvedVariants = useMemo(() => {
    if (!config.variants || config.variants.length === 0) return [];
    return config.variants
      .map((group) => {
        const selectedId = selectedVariants[group.id];
        const option = group.options.find((opt) => opt.id === selectedId) ?? group.options[0];
        if (!option) return null;
        return { group, option };
      })
      .filter(
        (entry): entry is { group: ProductVariantGroup; option: ProductVariantOption } =>
          entry !== null
      );
  }, [config.variants, selectedVariants]);

  const variantSummary = useMemo(() => {
    const parts = resolvedVariants.map(({ group, option }) =>
      formatVariantSummaryPart(group, option)
    );
    if (hasPacks && activePack) {
      return parts.length > 0
        ? `${parts.join(' · ')} · ${activePack.title}`
        : activePack.title;
    }
    return parts.length > 0
      ? `${parts.join(' · ')} · ${config.shortName}`
      : config.shortName;
  }, [resolvedVariants, hasPacks, activePack, config.shortName]);

  const variantKey = useMemo(() => {
    const parts: string[] = [];
    if (hasPacks && activePack) parts.push(activePack.id);
    for (const { option } of resolvedVariants) {
      parts.push(option.id);
    }
    return parts.join('-') || undefined;
  }, [hasPacks, activePack, resolvedVariants]);

  const timeline = getPortugalShippingTimeline();

  const handleAddToCart = () => {
    addItem(
      {
        id: config.slug,
        name: variantSummary,
        subtitle:
          hasPacks && activePack
            ? `${activePack.units === 1 ? '1 unidade' : `${activePack.units} unidades`} · Envio grátis`
            : '1 unidade · Envio grátis',
        variantKey,
        price: activePrice,
        compareAt: activeCompareAt,
        image: config.hero.gallery[0]?.src,
      },
      1,
      true
    );
  };

  const activeImage = config.hero.gallery[activeImageIdx] ?? config.hero.gallery[0];
  const activeStep = config.demoSection.steps[activeDemoIdx] ?? config.demoSection.steps[0];

  const themeVars = {
    '--lp-accent': config.theme.accent,
    '--lp-accent-hover': config.theme.accentHover,
    '--lp-accent-soft': config.theme.accentSoft,
    '--lp-pastel-bg': config.theme.pastelBg,
    '--lp-border-accent': config.theme.borderAccent,
  } as React.CSSProperties;

  return (
    <div style={themeVars} className="bg-white text-[#181615]">
      {/* Breadcrumb + Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-5 pb-12 sm:px-6 lg:px-8 lg:pt-8 lg:pb-16">
        <nav aria-label="Caminho de navegação" className="mb-5 flex items-center gap-2 text-xs text-[#78716C]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer hover:text-[#181615]"
          >
            Início
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => navigate(`/categoria/${config.categorySlug}`)}
            className="cursor-pointer hover:text-[#181615]"
          >
            {config.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#181615]">{config.shortName}</span>
        </nav>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: 1:1 Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-3xl border border-[#E6DED8] bg-[#FAF8F6] shadow-sm">
              <div className="aspect-square w-full overflow-hidden">
                <img
                  key={activeImage.src}
                  src={assetUrl(activeImage.src)}
                  alt={activeImage.alt}
                  className="animate-media-in h-full w-full object-cover"
                />
              </div>
            </div>

            {config.hero.gallery.length > 1 && (
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
                {config.hero.gallery.map((item, idx) => {
                  const selected = idx === activeImageIdx;
                  return (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`Ver imagem ${idx + 1}: ${item.label || item.alt}`}
                      aria-pressed={selected}
                      className={`h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-white transition-all lg:aspect-square lg:h-auto lg:w-auto ${
                        selected
                          ? 'border-[var(--lp-accent)] ring-2 ring-[var(--lp-accent)]/20'
                          : 'border-[#E6DED8] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={assetUrl(item.src)}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Offer, Variants/Packs & Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{
                    backgroundColor: 'var(--lp-accent-soft)',
                    color: 'var(--lp-accent)',
                  }}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wide"
                >
                  {config.hero.eyebrow}
                </span>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#181615] tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span>{config.hero.rating.toFixed(1)}</span>
                  <span className="text-[#78716C]">({config.hero.reviewsCount} avaliações)</span>
                </div>
              </div>

              <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#181615] sm:text-4xl">
                {config.hero.title}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
                {config.hero.subtitle}
              </p>
            </div>

            {/* Key highlights */}
            <ul className="space-y-2 rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-4">
              {config.hero.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-xs font-medium text-[#181615] sm:text-sm">
                  <CheckCircle2
                    style={{ color: 'var(--lp-accent)' }}
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Direct Price Block (when product has no packs) */}
            {!hasPacks && (
              <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] px-4 py-3.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="tabular-nums text-3xl font-extrabold text-[#181615]">
                    {formatEUR(activePrice)}
                  </span>
                  {activeCompareAt > activePrice && (
                    <span className="tabular-nums text-base text-[#78716C] line-through">
                      {formatEUR(activeCompareAt)}
                    </span>
                  )}
                </div>
                {directSavings > 0 && (
                  <span className="tabular-nums inline-flex items-center rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                    -{directDiscountPct}% · Poupe {formatEUR(directSavings)}
                  </span>
                )}
              </div>
            )}

            {/* Multi-Attribute Product Variants */}
            {config.variants && config.variants.length > 0 && (
              <div className="space-y-4">
                {config.variants.map((group) => {
                  const activeId = selectedVariants[group.id] ?? group.options[0]?.id;
                  const activeOption =
                    group.options.find((opt) => opt.id === activeId) ?? group.options[0];

                  return (
                    <div key={group.id}>
                      <p className="text-xs font-bold text-[#57534E]">
                        <span className="tracking-wider uppercase">{group.label}:</span>{' '}
                        <span className="font-extrabold text-[#181615]">
                          {activeOption?.label}
                        </span>
                      </p>

                      {group.type === 'swatch' ? (
                        <div
                          role="radiogroup"
                          aria-label={group.label}
                          className="mt-2 flex flex-wrap items-center gap-2.5"
                        >
                          {group.options.map((option) => {
                            const selected = option.id === activeOption?.id;
                            return (
                              <button
                                key={option.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                aria-label={`${group.label}: ${option.label}`}
                                title={option.label}
                                onClick={() =>
                                  setSelectedVariants((prev) => ({
                                    ...prev,
                                    [group.id]: option.id,
                                  }))
                                }
                                style={{
                                  backgroundColor: option.swatchHex ?? '#181615',
                                  boxShadow: selected
                                    ? '0 0 0 2px #FFFFFF, 0 0 0 4px var(--lp-accent)'
                                    : 'inset 0 0 0 1px rgba(24, 22, 21, 0.16)',
                                }}
                                className="h-8 w-8 cursor-pointer rounded-full transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181615]"
                              >
                                <span className="sr-only">{option.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div
                          role="radiogroup"
                          aria-label={group.label}
                          className="mt-2 flex flex-wrap items-center gap-2"
                        >
                          {group.options.map((option) => {
                            const selected = option.id === activeOption?.id;
                            return (
                              <button
                                key={option.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() =>
                                  setSelectedVariants((prev) => ({
                                    ...prev,
                                    [group.id]: option.id,
                                  }))
                                }
                                style={
                                  selected
                                    ? {
                                        borderColor: 'var(--lp-accent)',
                                        backgroundColor: 'var(--lp-accent)',
                                        color: '#FFFFFF',
                                      }
                                    : undefined
                                }
                                className={`tabular-nums inline-flex h-10 min-w-[44px] cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615] ${
                                  selected
                                    ? ''
                                    : 'border-[#E6DED8] bg-white text-[#181615] hover:border-[#D6CBC2]'
                                }`}
                              >
                                {option.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Optional Packs */}
            {hasPacks && (
              <div className="space-y-2.5">
                <span className="block text-xs font-bold tracking-wide text-[#181615] uppercase">
                  {config.packsSectionTitle ?? 'Escolha a sua opção'}
                </span>
                <div className="space-y-2.5">
                  {packs.map((pack) => {
                    const selected = pack.id === activePack?.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setSelectedPackId(pack.id)}
                        aria-pressed={selected}
                        style={
                          selected
                            ? {
                                borderColor: 'var(--lp-accent)',
                                backgroundColor: 'var(--lp-accent-soft)',
                              }
                            : undefined
                        }
                        className={`relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition-all ${
                          selected
                            ? 'shadow-sm'
                            : 'border-[#E6DED8] bg-white hover:border-[#D6CBC2]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            style={
                              selected
                                ? {
                                    borderColor: 'var(--lp-accent)',
                                    backgroundColor: 'var(--lp-accent)',
                                  }
                                : undefined
                            }
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                              selected ? 'text-white' : 'border-[#D6CBC2] bg-white'
                            }`}
                          >
                            {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-sm font-bold text-[#181615] sm:text-base">
                                {pack.title}
                              </span>
                              {pack.badge && (
                                <span
                                  style={{ backgroundColor: 'var(--lp-accent)' }}
                                  className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                                >
                                  {pack.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-[#57534E]">{pack.subtitle}</p>
                            <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#15803D]">
                              <span>{pack.discountLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{pack.savingsLabel}</span>
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right tabular-nums">
                          <div className="text-lg font-extrabold text-[#181615] sm:text-xl">
                            {formatEUR(pack.price)}
                          </div>
                          <div className="text-xs text-[#78716C] line-through">
                            {formatEUR(pack.compareAt)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Primary CTA */}
            <div ref={heroCtaRef} className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                style={{ backgroundColor: 'var(--lp-accent)' }}
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#181615]/10 transition-transform hover:opacity-95 active:scale-[0.99]"
              >
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                <span>
                  Encomendar agora — {formatEUR(activePrice)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setCodModalOpen(true)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#D6CBC2] bg-white px-6 py-3.5 text-sm font-bold text-[#181615] transition-colors hover:bg-[#FAF8F6]"
              >
                <Truck className="h-4 w-4" aria-hidden="true" />
                <span>Encomenda rápida · Pagamento na entrega</span>
              </button>

              <p className="text-center text-xs font-medium text-[#57534E]">
                {config.hero.guaranteeNote}
              </p>
            </div>

            {/* Portugal Delivery Timeline */}
            <div className="grid grid-cols-3 divide-x divide-[#E6DED8] border-y border-[#E6DED8] py-3 text-center text-xs">
              <div className="px-2">
                <PackageCheck
                  style={{ color: 'var(--lp-accent)' }}
                  className="mx-auto h-4 w-4"
                  aria-hidden="true"
                />
                <div className="mt-1 font-bold text-[#181615]">Encomenda</div>
                <div className="text-[11px] text-[#57534E]">{timeline.orderedLabel}</div>
              </div>
              <div className="px-2">
                <Truck
                  style={{ color: 'var(--lp-accent)' }}
                  className="mx-auto h-4 w-4"
                  aria-hidden="true"
                />
                <div className="mt-1 font-bold text-[#181615]">Expedição</div>
                <div className="text-[11px] text-[#57534E]">{timeline.shippedLabel}</div>
              </div>
              <div className="px-2">
                <ShieldCheck className="mx-auto h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <div className="mt-1 font-bold text-[#181615]">Entrega PT</div>
                <div className="text-[11px] font-semibold text-[#15803D]">
                  {timeline.deliveryRangeLabel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Z-Pattern Story Blocks on #FFFFFF / var(--lp-pastel-bg) */}
      <div id="lp-beneficios">
        {config.storyBlocks.map((block, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={block.id}
              style={{
                backgroundColor: isEven ? '#FFFFFF' : 'var(--lp-pastel-bg)',
              }}
              className="py-14 sm:py-20"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    <div
                      className={`lg:col-span-6 ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="overflow-hidden rounded-3xl border border-[#E6DED8] bg-white shadow-sm">
                        <div className="aspect-square w-full overflow-hidden">
                          <img
                            src={assetUrl(block.image)}
                            alt={block.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 space-y-4 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <span
                        style={{ color: 'var(--lp-accent)' }}
                        className="inline-block text-xs font-bold tracking-wider uppercase"
                      >
                        {block.eyebrow}
                      </span>
                      <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#181615] sm:text-3xl">
                        {block.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
                        {renderBoldText(block.htmlBody)}
                      </p>
                      <ul className="space-y-2 pt-2">
                        {block.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm font-medium text-[#181615]"
                          >
                            <CheckCircle2
                              style={{ color: 'var(--lp-accent)' }}
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* Interactive Step-by-Step Demo */}
      <section
        id="lp-como-funciona"
        className="border-y border-[#2E2926] bg-[#181615] py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-[#D5BDAF] uppercase">
                {config.demoSection.eyebrow}
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {config.demoSection.title}
              </h2>
              <p className="mt-2 text-sm text-[#D6CBC2] sm:text-base">
                {config.demoSection.subtitle}
              </p>
            </div>

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-6">
                {config.demoSection.steps.map((step, idx) => {
                  const active = idx === activeDemoIdx;
                  return (
                    <button
                      key={step.stepNumber}
                      type="button"
                      onClick={() => setActiveDemoIdx(idx)}
                      className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition-all ${
                        active
                          ? 'border-[#D5BDAF] bg-[#24201E] shadow-lg'
                          : 'border-[#2E2926] bg-[#24201E]/50 hover:border-[#3E3834]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            style={
                              active
                                ? { backgroundColor: 'var(--lp-accent)' }
                                : undefined
                            }
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold tabular-nums ${
                              active
                                ? 'text-white'
                                : 'bg-[#2E2926] text-[#D6CBC2]'
                            }`}
                          >
                            {step.stepNumber}
                          </span>
                          <h3 className="font-display text-base font-bold text-white">
                            {step.title}
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#181615] px-2.5 py-1 text-[11px] font-semibold text-[#D5BDAF]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {step.durationLabel}
                        </span>
                      </div>
                      <p className="mt-2.5 pl-11 text-xs leading-relaxed text-[#D6CBC2] sm:text-sm">
                        {step.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-[#2E2926] bg-[#24201E]">
                  <div className="aspect-square w-full overflow-hidden">
                    <img
                      key={activeStep.image}
                      src={assetUrl(activeStep.image)}
                      alt={activeStep.imageAlt}
                      className="animate-media-in h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Specs Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span
                  style={{ color: 'var(--lp-accent)' }}
                  className="text-xs font-bold tracking-wider uppercase"
                >
                  {config.specsSection.eyebrow}
                </span>
                <h2 className="font-display mt-2 text-2xl font-extrabold text-[#181615] sm:text-3xl">
                  {config.specsSection.title}
                </h2>
                <p className="mt-2 text-sm text-[#57534E]">
                  {config.specsSection.subtitle}
                </p>

                <div
                  style={{ backgroundColor: 'var(--lp-pastel-bg)' }}
                  className="mt-6 rounded-2xl border border-[#E6DED8] p-5"
                >
                  <h3 className="font-display text-sm font-bold text-[#181615]">
                    O que inclui a embalagem
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs text-[#57534E] sm:text-sm">
                    {config.specsSection.includedInBox.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <CheckCircle2
                          style={{ color: 'var(--lp-accent)' }}
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <dl className="divide-y divide-[#E6DED8] rounded-3xl border border-[#E6DED8] bg-[#FAF8F6]">
                  {config.specsSection.items.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4"
                    >
                      <dt className="text-xs font-bold text-[#181615] sm:text-sm">
                        {spec.label}
                      </dt>
                      <dd className="text-xs text-[#57534E] sm:col-span-2 sm:text-sm">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews Section */}
      <section
        id="lp-avaliacoes"
        style={{ backgroundColor: 'var(--lp-pastel-bg)' }}
        className="border-t border-[#E6DED8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span
                  style={{ color: 'var(--lp-accent)' }}
                  className="text-xs font-bold tracking-wider uppercase"
                >
                  {config.reviewsSection.eyebrow}
                </span>
                <h2 className="font-display mt-2 text-2xl font-extrabold text-[#181615] sm:text-3xl">
                  {config.reviewsSection.title}
                </h2>
              </div>

              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E6DED8] bg-white px-4 py-2.5 text-sm font-bold text-[#181615] tabular-nums">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span>{config.reviewsSection.averageRating.toFixed(1)} / 5</span>
                <span className="text-xs font-normal text-[#78716C]">
                  ({config.reviewsSection.totalReviews} avaliações)
                </span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {config.reviewsSection.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E6DED8] bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-amber-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-[#78716C]">{rev.dateLabel}</span>
                    </div>

                    <h3 className="font-display mt-3 text-sm font-bold text-[#181615]">
                      {rev.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                      «{rev.body}»
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#E6DED8] pt-3 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-[#181615]">
                      <MapPin
                        style={{ color: 'var(--lp-accent)' }}
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>
                        {rev.author} · {rev.location}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#15803D]">
                      Compra verificada · {rev.verifiedPack}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="lp-faqs" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span
                style={{ color: 'var(--lp-accent)' }}
                className="text-xs font-bold tracking-wider uppercase"
              >
                Perguntas Frequentes
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-[#181615] sm:text-3xl">
                Dúvidas sobre o {config.shortName}
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {config.faqs.map((faq) => (
                <details
                  key={faq.id}
                  className="faq-item group rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] open:bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-[#181615] select-none sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-[#E6DED8]/70 px-5 pt-3 pb-4 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mobile sticky CTA bar (auto-hides when hero CTA or footer is visible) */}
      {showStickyBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E6DED8] bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-lg md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#181615]">
                {variantSummary}
              </p>
              <p className="text-xs font-extrabold text-[#181615] tabular-nums">
                {formatEUR(activePrice)}{' '}
                {activeCompareAt > activePrice && (
                  <span className="font-normal text-[#78716C] line-through">
                    {formatEUR(activeCompareAt)}
                  </span>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddToCart}
              style={{ backgroundColor: 'var(--lp-accent)' }}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Encomendar</span>
            </button>
          </div>
        </div>
      )}

      <CodOrderModal
        isOpen={codModalOpen}
        onClose={() => setCodModalOpen(false)}
        packLabel={variantSummary}
        priceOverride={activePrice}
      />
    </div>
  );
};
