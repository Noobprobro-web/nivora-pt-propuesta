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
    <div className="bg-[#FAF8F6] text-[#181615]">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D5BDAF]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 -left-24 h-72 w-72 rounded-full bg-[#D5BDAF]/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#181615]">
                  <Sparkles className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
                  <span>Compra direta em Portugal · Sem complicações</span>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#181615] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                  Soluções práticas que resolvem o dia a dia em casa
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg">
                  Descubra artigos testados para limpeza, bem-estar e organização com entrega rápida em Portugal Continental e Ilhas — e pague na entrega, por MB WAY ou Multibanco.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToId('catalogo')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-[#C4A898] bg-[#D5BDAF] px-6 py-3.5 text-sm font-bold text-[#181615] shadow-lg shadow-[#D5BDAF]/30 transition-colors hover:bg-[#C4A898]"
                  >
                    <span>Explorar catálogo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/byemold')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-[#DECBC0] bg-white px-5 py-3.5 text-sm font-bold text-[#181615] transition-colors hover:border-[#D5BDAF] hover:bg-[#F3EBE6]/70"
                  >
                    <span>Ver ByeMold 100 ml</span>
                  </button>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <dl className="grid grid-cols-3 gap-4 border-t border-[#E6DED8] pt-6">
                  <div>
                    <dt className="text-xs font-medium text-[#78716C]">Entrega em Portugal</dt>
                    <dd className="font-display mt-0.5 text-lg font-extrabold text-[#181615] tabular-nums sm:text-xl">
                      48–72 h
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#78716C]">Pagamento flexível</dt>
                    <dd className="font-display mt-0.5 text-lg font-extrabold text-[#181615] sm:text-xl">
                      À cobrança
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#78716C]">Garantia local</dt>
                    <dd className="font-display mt-0.5 text-lg font-extrabold text-[#6E5040] tabular-nums sm:text-xl">
                      30 dias
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={100}>
                <div className="rounded-3xl border-2 border-[#D5BDAF] bg-[#F3EBE6]/50 p-1.5 shadow-md shadow-[#D5BDAF]/20">
                  <div className="aspect-square w-full overflow-hidden rounded-[1.25rem] bg-white">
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
        </div>
      </section>

      {/* Dark Moving Marquee with Hover Pause + Accessible Pause Toggle */}
      <section
        aria-label="Vantagens Nívora-PT"
        className="border-y border-[#2E2926] bg-[#181615] py-3.5 text-white"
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
                    className="inline-flex shrink-0 items-center gap-2.5 text-xs font-semibold tracking-wide text-[#FAF8F6] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D5BDAF]" aria-hidden="true" />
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
                    className="inline-flex shrink-0 items-center gap-2.5 text-xs font-semibold tracking-wide text-[#FAF8F6] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D5BDAF]" />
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
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#3B3531] bg-[#24201E] text-[#D5BDAF] transition-colors hover:border-[#D5BDAF] hover:text-white"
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
              <span className="text-xs font-bold tracking-wider text-[#6E5040] uppercase">
                Catálogo por secção
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#181615] sm:text-3xl">
                10 categorias para toda a casa e família
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#57534E] sm:text-sm">
              Escolha o departamento que procura para aceder diretamente aos produtos e novidades disponíveis.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => navigate(`/categoria/${dept.slug}`)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E6DED8] bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5BDAF] hover:bg-[#F3EBE6]/60 hover:shadow-lg hover:shadow-[#D5BDAF]/20"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-[#F3EBE6] px-2 text-xs font-extrabold tracking-wider text-[#181615] tabular-nums transition-colors group-hover:bg-[#D5BDAF] group-hover:text-[#181615]">
                    {dept.number}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3EBE6] text-[#57534E] transition-colors group-hover:bg-[#D5BDAF] group-hover:text-[#181615]">
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-sm font-bold text-[#181615] sm:text-base">
                    {dept.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#57534E]">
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
        className="border-y border-[#E6DED8] bg-white py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#6E5040] uppercase">
                  Seleção em destaque
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#181615] sm:text-3xl">
                  Produtos em destaque
                </h2>
              </div>
              <p className="text-xs text-[#57534E] sm:text-sm">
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
                    ? 'border-[#C4A898] bg-[#D5BDAF] text-[#181615]'
                    : 'border-[#E6DED8] bg-[#FAF8F6] text-[#57534E] hover:border-[#DECBC0] hover:bg-[#F3EBE6]/60 hover:text-[#181615]'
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
                        ? 'border-[#C4A898] bg-[#D5BDAF] text-[#181615]'
                        : 'border-[#E6DED8] bg-[#FAF8F6] text-[#57534E] hover:border-[#DECBC0] hover:bg-[#F3EBE6]/60 hover:text-[#181615]'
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
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DECBC0] bg-white px-5 py-2.5 text-xs font-bold text-[#181615] hover:border-[#D5BDAF] hover:bg-[#F3EBE6]"
                    >
                      <span>Mostrar mais</span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-8 rounded-3xl border border-dashed border-[#DECBC0] bg-[#FAF8F6] p-8 text-center">
                <p className="font-display text-base font-bold text-[#181615]">
                  Novidades de {activeDepartment?.name} a chegar em breve
                </p>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#57534E] sm:text-sm">
                  Esta categoria encontra-se preparada na nova arquitetura da loja para integrar os próximos produtos do catálogo Nívora-PT.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedTabSlug('todos')}
                    className="cursor-pointer rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-4 py-2.5 text-xs font-bold text-[#181615] hover:bg-[#C4A898]"
                  >
                    Ver produtos disponíveis
                  </button>
                  {activeDepartment && (
                    <button
                      type="button"
                      onClick={() => navigate(`/categoria/${activeDepartment.slug}`)}
                      className="cursor-pointer rounded-xl border border-[#DECBC0] bg-white px-4 py-2.5 text-xs font-bold text-[#181615] hover:border-[#D5BDAF] hover:bg-[#F3EBE6]/60"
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
          <div className="rounded-3xl border border-[#E6DED8] border-t-4 border-t-[#D5BDAF] bg-white p-6 sm:p-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-3 py-1 text-xs font-bold tracking-wider text-[#181615] uppercase">
                Confiança de compra em Portugal
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold text-[#181615] sm:text-3xl">
                Pagamento na entrega, MB WAY ou Multibanco
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Adaptamos o checkout aos hábitos reais dos compradores em Portugal para eliminar barreiras de confiança na primeira compra.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#15803D]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#181615]">
                  Pagamento na entrega (à cobrança)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                  Receba a encomenda em casa ou no trabalho em 48–72 h úteis e pague apenas ao estafeta no momento da entrega.
                </p>
              </article>

              <article className="rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D5BDAF] text-[#181615]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#181615]">
                  MB WAY instantâneo
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                  Introduza o número de telemóvel português e autorize na sua aplicação em segundos, sem partilhar dados do cartão.
                </p>
              </article>

              <article className="rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DECBC0] bg-[#F3EBE6] text-[#181615]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#181615]">
                  Multibanco e Cartão
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                  Referência Multibanco ou pagamento por cartão com proteção de 30 dias para experimentar sem risco.
                </p>
              </article>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Avaliações pt-PT */}
      <section className="border-t border-[#E6DED8] bg-[#F2ECE7]/80 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#6E5040] uppercase">
                  Clientes satisfeitos
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-extrabold text-[#181615] sm:text-3xl">
                  Avaliações reais em Portugal
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#DECBC0] bg-white px-4 py-2 text-xs font-bold text-[#181615] tabular-nums">
                <ShieldCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>4.9 / 5 média verificada</span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {HOME_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E6DED8] bg-white p-6"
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
                    <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                      «{review.quote}»
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E6DED8] pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#181615]">
                      <MapPin className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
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
              <span className="inline-flex items-center rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-3 py-1 text-xs font-bold tracking-wider text-[#181615] uppercase">
                Apoio ao cliente
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold text-[#181615] sm:text-3xl">
                Perguntas frequentes
              </h2>
              <p className="mt-2 text-sm text-[#57534E]">
                Respostas diretas sobre envios, pagamentos e garantias em Portugal.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.id}
                  className="faq-item group rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] open:border-[#DECBC0] open:bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-[#181615] select-none sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-[#E6DED8]/80 px-5 pt-3 pb-4 text-xs leading-relaxed text-[#57534E] sm:text-sm">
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
