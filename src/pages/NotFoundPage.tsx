import React, { useMemo, useState } from 'react';
import { ArrowLeft, Compass, Headphones, Search } from 'lucide-react';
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
      <div className="rounded-3xl border border-[#E6DED8] border-t-4 border-t-[#D5BDAF] bg-white p-6 shadow-sm sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-3 py-1 text-xs font-bold text-[#181615]">
          <Compass className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
          <span>Erro 404 · Página não encontrada</span>
        </div>

        <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#181615] sm:text-4xl">
          Não encontrámos o endereço «{currentPath}»
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
          A ligação pode ter sido alterada ou estar incorreta. Utilize a pesquisa abaixo para encontrar o artigo que procura ou regresse à página principal da Nívora-PT.
        </p>

        {/* Integrated search */}
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#78716C]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar produtos ou categorias na Nívora-PT..."
              aria-label="Pesquisar na Nívora-PT"
              className="h-11 w-full rounded-xl border border-[#D6CBC2] bg-[#FAF8F6] pr-4 pl-10 text-sm text-[#181615] placeholder:text-[#78716C] focus:border-[#D5BDAF] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-5 py-2.5 text-sm font-bold text-[#181615] hover:bg-[#C4A898]"
          >
            Pesquisar
          </button>
        </form>

        {/* Live suggestions */}
        <div className="mt-6 grid gap-4 border-t border-[#E6DED8] pt-6 sm:grid-cols-2">
          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#78716C] uppercase">
              Produtos sugeridos
            </h2>
            <div className="mt-2.5 space-y-2">
              {matches.products.length > 0 ? (
                matches.products.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => navigate(product.route)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-2.5 text-left hover:border-[#D5BDAF] hover:bg-[#F3EBE6]/60"
                  >
                    <img
                      src={assetUrl(product.image)}
                      alt={product.shortTitle}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-[#181615]">
                        {product.shortTitle}
                      </div>
                      <div className="text-xs font-semibold text-[#6E5040] tabular-nums">
                        {formatEUR(product.price)}
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-xs text-[#78716C]">
                  Nenhum produto corresponde a «{query}».
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#78716C] uppercase">
              Acessos rápidos
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {matches.categories.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => navigate(`/categoria/${dept.slug}`)}
                  className="cursor-pointer rounded-xl border border-[#E6DED8] bg-[#FAF8F6] px-3 py-2 text-xs font-semibold text-[#181615] hover:border-[#D5BDAF] hover:bg-[#F3EBE6]"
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
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#181615] px-5 py-3 text-xs font-bold text-white hover:bg-[#2A2624]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar à loja</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/apoio-ao-cliente')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DECBC0] bg-[#F3EBE6] px-5 py-3 text-xs font-bold text-[#181615] hover:bg-[#D5BDAF]"
          >
            <Headphones className="h-4 w-4 text-[#6E5040]" aria-hidden="true" />
            <span>Apoio ao Cliente</span>
          </button>
        </div>
      </div>
    </section>
  );
};
