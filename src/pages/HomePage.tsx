import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useLenis } from '../context/LenisContext';
import { useRouter } from '../context/RouterContext';
import {
  DEPARTMENTS,
  HOME_FAQS,
  HOME_REVIEWS,
  PRODUCTS,
  TRUST_MARQUEE_ITEMS,
} from '../data/catalog';
import { assetUrl } from '../utils/format';

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const { scrollToId } = useLenis();

  const [marqueePaused, setMarqueePaused] = useState(false);
  const [selectedTabSlug, setSelectedTabSlug] = useState<string>('todos');
  const [showAllProducts, setShowAllProducts] = useState(false);

  const filteredProducts = useMemo(() => {
    if (selectedTabSlug === 'todos') return PRODUCTS;
    return PRODUCTS.filter((p) => p.categorySlug === selectedTabSlug);
  }, [selectedTabSlug]);

  const activeDepartment = useMemo(
    () => DEPARTMENTS.find((d) => d.slug === selectedTabSlug),
    [selectedTabSlug]
  );

  const visibleProducts = showAllProducts
    ? filteredProducts
    : filteredProducts.slice(0, 4);

  const hasMoreMobile = !showAllProducts && filteredProducts.length > 2;
  const hasMoreDesktop = !showAllProducts && filteredProducts.length > 4;

  return (
    <div className="bg-[#F9FBFA] text-[#0F172A]">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/20 bg-[#CCFBF1]/70 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#0F766E]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compra direta em Portugal · Sem complicações</span>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Soluções práticas que resolvem o dia a dia em casa
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Descubra artigos testados para limpeza, bem-estar e organização com entrega rápida em Portugal Continental e Ilhas — e pague na entrega, por MB WAY ou Multibanco.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToId('catalogo')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#0F766E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0F766E]/20 transition-colors hover:bg-[#115E59]"
                >
                  <span>Explorar catálogo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/byemold')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-bold text-[#0F172A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                >
                  <span>Ver ByeMold 100 ml</span>
                </button>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <dl className="grid grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-6">
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">Entrega em Portugal</dt>
                  <dd className="font-display mt-0.5 text-lg font-extrabold text-[#0F172A] tabular-nums sm:text-xl">
                    48–72 h
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">Pagamento flexível</dt>
                  <dd className="font-display mt-0.5 text-lg font-extrabold text-[#0F172A] sm:text-xl">
                    À cobrança
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">Garantia local</dt>
                  <dd className="font-display mt-0.5 text-lg font-extrabold text-[#0F766E] tabular-nums sm:text-xl">
                    30 dias
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={100}>
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm">
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={assetUrl('/images/hero-home.jpg')}
                    alt="Ambiente luminoso e prático em casa portuguesa com soluções Nívora-PT"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dark Moving Marquee with Hover Pause + Accessible Pause Toggle */}
      <section
        aria-label="Vantagens Nívora-PT"
        className="border-y border-slate-800 bg-[#0F172A] py-3.5 text-white"
      >
        <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-4">
          <div
            data-paused={marqueePaused ? 'true' : 'false'}
            className="marquee-viewport relative flex-1 overflow-hidden"
          >
            <div className="marquee-track items-center gap-10">
              <div className="flex shrink-0 items-center gap-10 pr-10">
                {TRUST_MARQUEE_ITEMS.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex shrink-0 items-center gap-2.5 text-xs font-semibold tracking-wide text-slate-100 sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="marquee-duplicate flex shrink-0 items-center gap-10 pr-10"
              >
                {TRUST_MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${item.id}-dup`}
                    className="inline-flex shrink-0 items-center gap-2.5 text-xs font-semibold tracking-wide text-slate-100 sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={
              marqueePaused
                ? 'Retomar animação de vantagens'
                : 'Pausar animação de vantagens'
            }
            aria-pressed={marqueePaused}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-800/90 text-slate-200 transition-colors hover:border-[#14B8A6] hover:text-white"
          >
            {marqueePaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </section>

      {/* Grid of 10 Real Categories (01..10) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
                Catálogo por secção
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                10 categorias para toda a casa e família
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#475569] sm:text-sm">
              Escolha o departamento que procura para aceder diretamente aos produtos e novidades disponíveis.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => navigate(`/categoria/${dept.slug}`)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white hover:shadow-lg hover:shadow-[#0F766E]/15"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-extrabold tracking-wider text-[#0F766E] tabular-nums group-hover:text-[#CCFBF1]">
                    {dept.number}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-sm font-bold text-[#0F172A] group-hover:text-white sm:text-base">
                    {dept.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#64748B] group-hover:text-emerald-50/90">
                    {dept.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Produtos em Destaque (#catalogo) */}
      <section
        id="catalogo"
        className="border-y border-[#E2E8F0] bg-white py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
                  Seleção em destaque
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  Produtos em destaque
                </h2>
              </div>
              <p className="text-xs text-[#475569] sm:text-sm">
                Artigos reais prontos para envio imediato a partir de Portugal.
              </p>
            </div>

            {/* Decoupled local category filter tabs */}
            <div
              role="tablist"
              aria-label="Filtrar produtos por categoria"
              className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedTabSlug === 'todos'}
                onClick={() => {
                  setSelectedTabSlug('todos');
                  setShowAllProducts(false);
                }}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  selectedTabSlug === 'todos'
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : 'border-[#E2E8F0] bg-[#F9FBFA] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                Todos ({PRODUCTS.length})
              </button>

              {DEPARTMENTS.map((dept) => {
                const active = selectedTabSlug === dept.slug;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedTabSlug(dept.slug);
                      setShowAllProducts(false);
                    }}
                    className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#E2E8F0] bg-[#F9FBFA] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                    }`}
                  >
                    {dept.name}
                  </button>
                );
              })}
            </div>

            {visibleProducts.length > 0 ? (
              <>
                <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                  {visibleProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className={
                        !showAllProducts && index >= 2 ? 'hidden lg:block' : ''
                      }
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>

                {(hasMoreMobile || hasMoreDesktop) && (
                  <div
                    className={`mt-8 flex justify-center ${
                      hasMoreMobile && !hasMoreDesktop ? 'lg:hidden' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setShowAllProducts(true)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E]"
                    >
                      <span>Mostrar mais</span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-8 rounded-3xl border border-dashed border-[#CBD5E1] bg-[#F9FBFA] p-8 text-center">
                <p className="font-display text-base font-bold text-[#0F172A]">
                  Novidades de {activeDepartment?.name} a chegar em breve
                </p>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#475569] sm:text-sm">
                  Esta categoria encontra-se preparada na nova arquitetura da loja para integrar os próximos produtos do catálogo Nívora-PT.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedTabSlug('todos')}
                    className="cursor-pointer rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#115E59]"
                  >
                    Ver produtos disponíveis
                  </button>
                  {activeDepartment && (
                    <button
                      type="button"
                      onClick={() => navigate(`/categoria/${activeDepartment.slug}`)}
                      className="cursor-pointer rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A] hover:border-[#0F766E]"
                    >
                      Abrir página da categoria
                    </button>
                  )}
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Trust Block: Pagamento na entrega, MB WAY ou Multibanco */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-[#15803D] uppercase">
                Confiança de compra em Portugal
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Pagamento na entrega, MB WAY ou Multibanco
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Adaptamos o checkout aos hábitos reais dos compradores em Portugal para eliminar barreiras de confiança na primeira compra.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-[#E2E8F0] bg-[#F9FBFA] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#15803D]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#0F172A]">
                  Pagamento na entrega (à cobrança)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  Receba a encomenda em casa ou no trabalho em 48–72 h úteis e pague apenas ao estafeta no momento da entrega.
                </p>
              </article>

              <article className="rounded-2xl border border-[#E2E8F0] bg-[#F9FBFA] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#0F172A]">
                  MB WAY instantâneo
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  Introduza o número de telemóvel português e autorize na sua aplicação em segundos, sem partilhar dados do cartão.
                </p>
              </article>

              <article className="rounded-2xl border border-[#E2E8F0] bg-[#F9FBFA] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4F2] text-[#0F172A]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#0F172A]">
                  Multibanco e Cartão
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  Referência Multibanco ou pagamento por cartão com proteção de 30 dias para experimentar sem risco.
                </p>
              </article>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Avaliações pt-PT */}
      <section className="border-t border-[#E2E8F0] bg-[#EFF4F2]/70 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
                  Clientes satisfeitos
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Avaliações reais em Portugal
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold text-[#0F172A] tabular-nums">
                <ShieldCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>4.9 / 5 média verificada</span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {HOME_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      «{review.quote}»
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
                      <MapPin className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                      {review.author} · {review.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {review.productName}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Perguntas Frequentes (#faqs) */}
      <section id="faqs" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
                Apoio ao cliente
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Perguntas frequentes
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Respostas diretas sobre envios, pagamentos e garantias em Portugal.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.id}
                  className="faq-item group rounded-2xl border border-[#E2E8F0] bg-[#F9FBFA] open:bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-[#0F172A] select-none sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#475569] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-[#E2E8F0]/70 px-5 pt-3 pb-4 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
