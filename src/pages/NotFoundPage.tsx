import React, { useMemo, useState } from 'react';
import { ArrowLeft, Compass, Search, Sparkles } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { DEPARTMENTS, PRODUCTS } from '../data/catalog';
import { assetUrl, formatEUR } from '../utils/format';

export const NotFoundPage: React.FC = () => {
  const { currentPath, navigate } = useRouter();
  const [query, setQuery] = useState('');

  const cleanQuery = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!cleanQuery) return { products: PRODUCTS, categories: DEPARTMENTS.slice(0, 4) };
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(cleanQuery) ||
          p.category.toLowerCase().includes(cleanQuery)
      ),
      categories: DEPARTMENTS.filter((d) =>
        d.name.toLowerCase().includes(cleanQuery)
      ),
    };
  }, [cleanQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matches.products.length > 0) {
      navigate(matches.products[0].route);
      return;
    }
    if (matches.categories.length > 0) {
      navigate(`/categoria/${matches.categories[0].slug}`);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#CCFBF1] px-3 py-1 text-xs font-bold text-[#0F766E]">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Erro 404 · Página não encontrada</span>
        </div>

        <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
          Não encontrámos o endereço «{currentPath}»
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
          A ligação pode ter sido alterada ou estar incorreta. Utilize a pesquisa abaixo para encontrar o artigo que procura ou regresse à página principal da Nívora-PT.
        </p>

        {/* Integrated search */}
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar produtos ou categorias na Nívora-PT..."
              aria-label="Pesquisar na Nívora-PT"
              className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-[#F9FBFA] pr-4 pl-10 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#115E59]"
          >
            Pesquisar
          </button>
        </form>

        {/* Live suggestions */}
        <div className="mt-6 grid gap-4 border-t border-[#E2E8F0] pt-6 sm:grid-cols-2">
          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
              Produtos sugeridos
            </h2>
            <div className="mt-2.5 space-y-2">
              {matches.products.length > 0 ? (
                matches.products.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => navigate(product.route)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F9FBFA] p-2.5 text-left hover:border-[#0F766E]"
                  >
                    <img
                      src={assetUrl(product.image)}
                      alt={product.shortTitle}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-[#0F172A]">
                        {product.shortTitle}
                      </div>
                      <div className="text-xs font-semibold text-[#0F766E] tabular-nums">
                        {formatEUR(product.price)}
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-xs text-[#64748B]">
                  Nenhum produto corresponde a «{query}».
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
              Acessos rápidos
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {matches.categories.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => navigate(`/categoria/${dept.slug}`)}
                  className="cursor-pointer rounded-xl border border-[#E2E8F0] bg-[#F9FBFA] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E]"
                >
                  {dept.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-xs font-bold text-white hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar à loja</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/byemold')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#0F766E] bg-[#CCFBF1]/40 px-5 py-3 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Explorar Gel ByeMold</span>
          </button>
        </div>
      </div>
    </section>
  );
};
