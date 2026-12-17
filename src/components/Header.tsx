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
  const { isLanding, navigate } = useRouter();
  const { totalItems, openDrawer } = useCart();
  const { scrollToId } = useLenis();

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
      <div className="bg-[#0F172A] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-slate-200 sm:text-xs">
        Envio grátis 48–72 h em Portugal · Pagamento na entrega, MB WAY ou Multibanco · 30 dias para experimentar
      </div>

      {/* Floating crystal capsule navigation */}
      <div className="mx-auto max-w-7xl px-3 pt-2.5 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 shadow-sm backdrop-blur-2xl sm:px-5">
          {isLanding ? (
            /* Minimalist distraction-free header for product landings */
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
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
                  <span className="font-display text-lg font-extrabold tracking-tight text-[#0F172A]">
                    NÍVORA
                  </span>
                  <span className="rounded-md bg-[#0F766E] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
                    .PT
                  </span>
                </button>
              </div>

              <nav
                aria-label="Secções do produto"
                className="hidden items-center gap-6 text-xs font-semibold text-[#475569] md:flex"
              >
                <button
                  type="button"
                  onClick={() => scrollToId('lp-beneficios')}
                  className="cursor-pointer transition-colors hover:text-[#0F172A]"
                >
                  Benefícios
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId('lp-como-funciona')}
                  className="cursor-pointer transition-colors hover:text-[#0F172A]"
                >
                  Como funciona
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId('lp-avaliacoes')}
                  className="cursor-pointer transition-colors hover:text-[#0F172A]"
                >
                  Avaliações
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId('lp-faqs')}
                  className="cursor-pointer transition-colors hover:text-[#0F172A]"
                >
                  Perguntas
                </button>
              </nav>

              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Abrir carrinho (${totalItems} artigos)`}
                className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Carrinho</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0F766E] px-1.5 text-[11px] font-bold text-white tabular-nums">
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
                  <span className="font-display text-lg font-extrabold tracking-tight text-[#0F172A] sm:text-xl">
                    NÍVORA
                  </span>
                  <span className="rounded-md bg-[#0F766E] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
                    .PT
                  </span>
                </button>

                <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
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
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        megaOpen
                          ? 'bg-[#0F766E] text-white'
                          : 'text-[#0F172A] hover:bg-[#EFF4F2]'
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
                        className="absolute top-full left-0 z-50 mt-3 w-[640px] rounded-2xl border border-[#E2E8F0] bg-white/[0.97] p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                          <span className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
                            10 Departamentos Nívora-PT
                          </span>
                          <span className="text-xs text-[#64748B]">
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
                              className="group flex cursor-pointer items-start gap-2.5 rounded-xl p-2.5 text-left transition-colors hover:bg-[#EFF4F2]"
                            >
                              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#CCFBF1] text-[11px] font-bold text-[#0F766E] tabular-nums">
                                {dept.number}
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#0F766E]">
                                  {dept.name}
                                </div>
                                <div className="line-clamp-1 text-[11px] text-[#64748B]">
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
                    className="cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:bg-[#EFF4F2] hover:text-[#0F172A]"
                  >
                    Casa e Limpeza
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/categoria/cuidados-pessoais')}
                    className="cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:bg-[#EFF4F2] hover:text-[#0F172A]"
                  >
                    Cuidados Pessoais
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/categoria/tecnologia')}
                    className="cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:bg-[#EFF4F2] hover:text-[#0F172A]"
                  >
                    Tecnologia
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/', 'faqs')}
                    className="cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:bg-[#EFF4F2] hover:text-[#0F172A]"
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
                      className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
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
                      className="h-9 w-52 rounded-xl border border-[#E2E8F0] bg-[#F9FBFA] pr-3 pl-8 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:bg-white focus:outline-none lg:w-64"
                    />
                  </form>

                  {searchFocused && trimmedQuery.length > 0 && (
                    <div className="absolute top-full right-0 z-50 mt-2 w-80 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-xl shadow-slate-900/10">
                      {hasResults ? (
                        <div className="space-y-3">
                          {searchResults.products.length > 0 && (
                            <div>
                              <p className="px-2 pb-1 text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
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
                                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left hover:bg-[#EFF4F2]"
                                >
                                  <img
                                    src={assetUrl(product.image)}
                                    alt={product.shortTitle}
                                    className="h-10 w-10 rounded-lg object-cover"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="truncate text-xs font-bold text-[#0F172A]">
                                      {product.shortTitle}
                                    </div>
                                    <div className="text-[11px] font-semibold text-[#0F766E] tabular-nums">
                                      {formatEUR(product.price)}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}

                          {searchResults.categories.length > 0 && (
                            <div>
                              <p className="px-2 pb-1 text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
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
                                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[#0F172A] hover:bg-[#EFF4F2]"
                                >
                                  <span>{dept.name}</span>
                                  <span className="text-[11px] text-[#0F766E]">Ver</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="p-2 text-center text-xs text-[#64748B]">
                          Sem resultados para «{searchQuery}». Experimente{' '}
                          <button
                            type="button"
                            onClick={() => {
                              navigate('/byemold');
                              setSearchFocused(false);
                            }}
                            className="cursor-pointer font-semibold text-[#0F766E] underline"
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Carrinho</span>
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0F766E] px-1.5 text-[11px] font-bold text-white tabular-nums">
                    {totalItems}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] lg:hidden"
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
            <div className="mt-3 border-t border-[#E2E8F0] pt-3 lg:hidden">
              <form onSubmit={handleSearchSubmit} className="relative mb-3">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar na Nívora..."
                  aria-label="Pesquisar na Nívora"
                  className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F9FBFA] pr-3 pl-9 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                />
              </form>

              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-wider text-[#0F766E] uppercase">
                  Todas as Categorias
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/byemold');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#0F766E]"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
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
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0]/70 bg-[#F9FBFA] px-2.5 py-2 text-left text-xs font-semibold text-[#0F172A] hover:border-[#0F766E]/40 hover:bg-[#EFF4F2]"
                  >
                    <span className="text-[10px] font-bold text-[#0F766E] tabular-nums">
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
