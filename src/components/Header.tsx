import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLenis } from '../context/LenisContext';
import { useRouter } from '../context/RouterContext';
import { DEPARTMENTS, PRODUCTS } from '../data/catalog';
import { assetUrl, formatEUR } from '../utils/format';

export const Header: React.FC = () => {
  const { isLanding, navigate, currentPath, route } = useRouter();
  const { totalItems, openDrawer } = useCart();
  const { scrollToId } = useLenis();

  const isCasaActive = currentPath === '/categoria/casa-e-limpeza';
  const isCuidadosActive = currentPath === '/categoria/cuidados-pessoais';
  const isTecnologiaActive = currentPath === '/categoria/tecnologia';
  const isOtherCategoryActive =
    route.kind === 'category' && !isCasaActive && !isCuidadosActive && !isTecnologiaActive;

  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const megaTimeoutRef = useRef<number | null>(null);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return { products: [], categories: [] };
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.shortTitle.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery)
      ),
      categories: DEPARTMENTS.filter(
        (d) =>
          d.name.toLowerCase().includes(trimmedQuery) ||
          d.description.toLowerCase().includes(trimmedQuery)
      ),
    };
  }, [trimmedQuery]);

  const hasResults =
    searchResults.products.length > 0 || searchResults.categories.length > 0;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setSearchFocused(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const openMegaMenu = () => {
    if (megaTimeoutRef.current) {
      window.clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setMegaOpen(true);
  };

  const closeMegaMenu = () => {
    if (megaTimeoutRef.current) {
      window.clearTimeout(megaTimeoutRef.current);
    }
    megaTimeoutRef.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 120);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    if (searchResults.products.length > 0) {
      navigate(searchResults.products[0].route);
      setSearchFocused(false);
      setMobileMenuOpen(false);
      return;
    }
    if (searchResults.categories.length > 0) {
      navigate(`/categoria/${searchResults.categories[0].slug}`);
      setSearchFocused(false);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top announcement bar */}
      <div className="bg-[#181615] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-[#F3EBE6] sm:text-xs">
        Envio grátis 48–72 h em Portugal
        <span className="mx-1.5 text-[#D5BDAF]" aria-hidden="true">·</span>
        Pagamento na entrega, MB WAY ou Multibanco
        <span className="mx-1.5 text-[#D5BDAF]" aria-hidden="true">·</span>
        30 dias para experimentar
      </div>

      {/* Full-width warm crystal navigation attached directly below top bar */}
      <div className="border-b border-[#E6DED8] bg-[#FAF8F6]/88 backdrop-blur-xl">
        <div className="relative mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
          {isLanding ? (
            /* Minimalist distraction-free header for product landings */
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6DED8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#57534E] transition-colors hover:border-[#DECBC0] hover:bg-[#F3EBE6]/60 hover:text-[#181615]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Loja Nívora-PT</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hidden cursor-pointer items-center gap-1.5 sm:inline-flex"
                  aria-label="Ir para a página inicial Nívora-PT"
                >
                  <span className="font-display text-lg font-extrabold tracking-tight text-[#181615]">
                    NÍVORA
                  </span>
                  <span className="rounded-md bg-[#D5BDAF] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#181615]">
                    .PT
                  </span>
                </button>
              </div>

              <nav
                aria-label="Secções do produto"
                className="hidden items-center gap-6 whitespace-nowrap text-xs font-semibold text-[#57534E] md:flex"
              >
                <button
                  type="button"
                  onClick={() => scrollToId('lp-beneficios')}
                  className="cursor-pointer whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#DECBC0] hover:text-[#181615]"
                >
                  Benefícios
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId('lp-como-funciona')}
                  className="cursor-pointer whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#DECBC0] hover:text-[#181615]"
                >
                  Como funciona
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId('lp-avaliacoes')}
                  className="cursor-pointer whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#DECBC0] hover:text-[#181615]"
                >
                  Avaliações
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId('lp-faqs')}
                  className="cursor-pointer whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-[#DECBC0] hover:text-[#181615]"
                >
                  Perguntas
                </button>
              </nav>

              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Abrir carrinho (${totalItems} artigos)`}
                className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#181615] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2624]"
              >
                <ShoppingBag className="h-4 w-4 text-[#D5BDAF]" aria-hidden="true" />
                <span>Carrinho</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D5BDAF] px-1.5 text-[11px] font-bold text-[#181615] tabular-nums">
                  {totalItems}
                </span>
              </button>
            </div>
          ) : (
            /* Storefront capsule header */
            <div className="flex items-center justify-between gap-3">
              {/* Left: Brand + Nav */}
              <div className="flex items-center gap-4 lg:gap-6">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 focus:outline-none"
                  aria-label="Nívora-PT Início"
                >
                  <span className="font-display text-lg font-extrabold tracking-tight text-[#181615] sm:text-xl">
                    NÍVORA
                  </span>
                  <span className="rounded-md bg-[#D5BDAF] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#181615]">
                    .PT
                  </span>
                </button>

                <nav aria-label="Navegação principal" className="hidden items-center gap-5 lg:flex">
                  {/* Categories hover megamenu trigger */}
                  <div
                    className="relative"
                    onMouseEnter={openMegaMenu}
                    onMouseLeave={closeMegaMenu}
                  >
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="nivora-megamenu"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 py-1.5 text-xs font-semibold transition-colors ${
                        megaOpen || isOtherCategoryActive
                          ? 'border-[#D5BDAF] text-[#181615]'
                          : 'border-transparent text-[#57534E] hover:border-[#DECBC0] hover:text-[#181615]'
                      }`}
                    >
                      <span>Categorias</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {megaOpen && (
                      <div
                        id="nivora-megamenu"
                        className="absolute top-full left-0 z-50 mt-2.5 w-[640px] rounded-2xl border border-[#DECBC0] bg-white p-5 shadow-2xl shadow-[#181615]/10 before:absolute before:-top-3 before:right-0 before:left-0 before:h-3"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-[#E6DED8] pb-2.5">
                          <span className="rounded-full bg-[#F3EBE6] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#181615] uppercase">
                            10 Departamentos Nívora-PT
                          </span>
                          <span className="text-xs text-[#57534E]">
                            Clique para abrir a categoria
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {DEPARTMENTS.map((dept) => (
                            <button
                              key={dept.id}
                              type="button"
                              onClick={() => {
                                setMegaOpen(false);
                                navigate(`/categoria/${dept.slug}`);
                              }}
                              className="group flex cursor-pointer items-start gap-2.5 rounded-xl border border-transparent p-2.5 text-left transition-colors hover:border-[#DECBC0] hover:bg-[#F3EBE6]"
                            >
                              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F3EBE6] text-[11px] font-bold text-[#181615] tabular-nums transition-colors group-hover:bg-[#D5BDAF] group-hover:text-[#181615]">
                                {dept.number}
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-[#181615]">
                                  {dept.name}
                                </div>
                                <div className="line-clamp-1 text-[11px] text-[#57534E]">
                                  {dept.description}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Decoupled quick links */}
                  <button
                    type="button"
                    onClick={() => navigate('/categoria/casa-e-limpeza')}
                    className={`cursor-pointer whitespace-nowrap border-b-2 py-1.5 text-xs font-semibold transition-colors ${
                      isCasaActive
                        ? 'border-[#D5BDAF] text-[#181615]'
                        : 'border-transparent text-[#57534E] hover:border-[#DECBC0] hover:text-[#181615]'
                    }`}
                  >
                    Casa e Limpeza
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/categoria/cuidados-pessoais')}
                    className={`cursor-pointer whitespace-nowrap border-b-2 py-1.5 text-xs font-semibold transition-colors ${
                      isCuidadosActive
                        ? 'border-[#D5BDAF] text-[#181615]'
                        : 'border-transparent text-[#57534E] hover:border-[#DECBC0] hover:text-[#181615]'
                    }`}
                  >
                    Cuidados Pessoais
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/categoria/tecnologia')}
                    className={`cursor-pointer whitespace-nowrap border-b-2 py-1.5 text-xs font-semibold transition-colors ${
                      isTecnologiaActive
                        ? 'border-[#D5BDAF] text-[#181615]'
                        : 'border-transparent text-[#57534E] hover:border-[#DECBC0] hover:text-[#181615]'
                    }`}
                  >
                    Tecnologia
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/', 'faqs')}
                    className="cursor-pointer whitespace-nowrap border-b-2 border-transparent py-1.5 text-xs font-semibold text-[#57534E] transition-colors hover:border-[#DECBC0] hover:text-[#181615]"
                  >
                    Dúvidas?
                  </button>
                </nav>
              </div>

              {/* Right: Search + Cart + Mobile menu */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div ref={searchWrapRef} className="relative hidden md:block">
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onFocus={() => setSearchFocused(true)}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setSearchFocused(true);
                      }}
                      placeholder="Pesquisar na Nívora..."
                      aria-label="Pesquisar na Nívora"
                      className="h-9 w-52 rounded-xl border border-[#E6DED8] bg-[#FAF8F6] pr-3 pl-8 text-xs text-[#181615] placeholder:text-[#78716C] focus:border-[#D5BDAF] focus:bg-white focus:outline-none lg:w-64"
                    />
                  </form>

                  {searchFocused && trimmedQuery.length > 0 && (
                    <div className="absolute top-full right-0 z-50 mt-2 w-80 rounded-2xl border border-[#DECBC0] bg-white p-3 shadow-xl shadow-[#181615]/10">
                      {hasResults ? (
                        <div className="space-y-3">
                          {searchResults.products.length > 0 && (
                            <div>
                              <p className="px-2 pb-1 text-[11px] font-bold tracking-wider text-[#78716C] uppercase">
                                Produtos
                              </p>
                              {searchResults.products.map((product) => (
                                <button
                                  key={product.id}
                                  type="button"
                                  onClick={() => {
                                    navigate(product.route);
                                    setSearchFocused(false);
                                    setSearchQuery('');
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left hover:bg-[#F3EBE6]"
                                >
                                  <img
                                    src={assetUrl(product.image)}
                                    alt={product.shortTitle}
                                    className="h-10 w-10 rounded-lg object-cover"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="truncate text-xs font-bold text-[#181615]">
                                      {product.shortTitle}
                                    </div>
                                    <div className="text-[11px] font-semibold text-[#6E5040] tabular-nums">
                                      {formatEUR(product.price)}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}

                          {searchResults.categories.length > 0 && (
                            <div>
                              <p className="px-2 pb-1 text-[11px] font-bold tracking-wider text-[#78716C] uppercase">
                                Categorias
                              </p>
                              {searchResults.categories.slice(0, 4).map((dept) => (
                                <button
                                  key={dept.id}
                                  type="button"
                                  onClick={() => {
                                    navigate(`/categoria/${dept.slug}`);
                                    setSearchFocused(false);
                                    setSearchQuery('');
                                  }}
                                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[#181615] hover:bg-[#F3EBE6]"
                                >
                                  <span>{dept.name}</span>
                                  <span className="rounded-md bg-[#F3EBE6] px-1.5 py-0.5 text-[11px] font-semibold text-[#181615]">
                                    Ver
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="p-2 text-center text-xs text-[#57534E]">
                          Sem resultados para «{searchQuery}». Experimente{' '}
                          <button
                            type="button"
                            onClick={() => {
                              navigate('/byemold');
                              setSearchFocused(false);
                            }}
                            className="cursor-pointer font-semibold text-[#181615] underline decoration-[#D5BDAF] decoration-2"
                          >
                            ByeMold
                          </button>
                          .
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={openDrawer}
                  aria-label={`Abrir carrinho (${totalItems} artigos)`}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#181615] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2624]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#D5BDAF]" aria-hidden="true" />
                  <span className="hidden sm:inline">Carrinho</span>
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D5BDAF] px-1.5 text-[11px] font-bold text-[#181615] tabular-nums">
                    {totalItems}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E6DED8] bg-white text-[#181615] hover:border-[#DECBC0] hover:bg-[#F3EBE6]/60 lg:hidden"
                >
                  {mobileMenuOpen ? (
                    <X className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Menu className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Mobile slide-down drawer inside capsule */}
          {!isLanding && mobileMenuOpen && (
            <div className="mt-3 border-t border-[#E6DED8] pt-3 lg:hidden">
              <form onSubmit={handleSearchSubmit} className="relative mb-3">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar na Nívora..."
                  aria-label="Pesquisar na Nívora"
                  className="h-10 w-full rounded-xl border border-[#E6DED8] bg-[#FAF8F6] pr-3 pl-9 text-sm text-[#181615] placeholder:text-[#78716C] focus:border-[#D5BDAF] focus:bg-white focus:outline-none"
                />
              </form>

              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-wider text-[#6E5040] uppercase">
                  Todas as Categorias
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/byemold');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#F3EBE6] px-2 py-1 text-xs font-bold text-[#181615]"
                >
                  <Sparkles className="h-3 w-3 text-[#6E5040]" aria-hidden="true" />
                  Ver ByeMold
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate(`/categoria/${dept.slug}`);
                    }}
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E6DED8] bg-[#FAF8F6] px-2.5 py-2 text-left text-xs font-semibold text-[#181615] hover:border-[#D5BDAF] hover:bg-[#F3EBE6]"
                  >
                    <span className="text-[10px] font-bold text-[#6E5040] tabular-nums">
                      {dept.number}
                    </span>
                    <span className="truncate">{dept.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
