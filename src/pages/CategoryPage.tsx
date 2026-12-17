import React, { useMemo } from 'react';
import { ArrowLeft, PackageOpen, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useRouter } from '../context/RouterContext';
import { DEPARTMENTS, PRODUCTS, getDepartmentBySlug } from '../data/catalog';

interface CategoryPageProps {
  slug: string;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ slug }) => {
  const { navigate } = useRouter();
  const department = getDepartmentBySlug(slug);

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((product) => product.categorySlug === slug),
    [slug]
  );

  if (!department) {
    return null;
  }

  return (
    <div className="bg-[#FAF8F6] text-[#181615]">
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Caminho de navegação"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#78716C]"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer hover:text-[#181615]"
          >
            Início
          </button>
          <span aria-hidden="true">/</span>
          <span>Categorias</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#181615]">{department.name}</span>
        </nav>

        <Reveal>
          <div className="rounded-3xl border border-[#E6DED8] border-t-4 border-t-[#D5BDAF] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-3 py-1 text-xs font-bold text-[#181615] tabular-nums">
                  Departamento {department.number}
                </span>
                <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#181615] sm:text-4xl">
                  {department.name}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                  {department.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-xl border border-[#E6DED8] bg-[#FAF8F6] px-3.5 py-2 text-xs font-semibold text-[#57534E] hover:border-[#D5BDAF] hover:bg-[#F3EBE6] hover:text-[#181615]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voltar à loja</span>
              </button>
            </div>

            {/* Quick pills for all 10 categories */}
            <div
              aria-label="Navegação rápida entre categorias"
              className="no-scrollbar mt-6 flex gap-2 overflow-x-auto border-t border-[#E6DED8] pt-5 pb-1"
            >
              {DEPARTMENTS.map((dept) => {
                const active = dept.slug === slug;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => navigate(`/categoria/${dept.slug}`)}
                    aria-current={active ? 'page' : undefined}
                    className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#C4A898] bg-[#D5BDAF] font-bold text-[#181615]'
                        : 'border-[#E6DED8] bg-[#FAF8F6] text-[#57534E] hover:border-[#DECBC0] hover:bg-[#F3EBE6]/60 hover:text-[#181615]'
                    }`}
                  >
                    {dept.name}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Products Grid or Clean Empty State */}
        <div className="mt-8">
          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Reveal delay={60}>
              <div className="rounded-3xl border border-dashed border-[#DECBC0] bg-white p-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DECBC0] bg-[#F3EBE6] text-[#181615]">
                  <PackageOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display mt-4 text-xl font-bold text-[#181615]">
                  Secção {department.name} preparada para novos artigos
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#57534E]">
                  Nesta proposta inicial incluímos apenas o catálogo real verificado para não inventar produtos fictícios. Pode explorar agora a landing completa do Gel ByeMold ou regressar à página inicial.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/byemold')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-5 py-2.5 text-xs font-bold text-[#181615] hover:bg-[#C4A898]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver Gel ByeMold 100 ml</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="cursor-pointer rounded-xl border border-[#DECBC0] bg-[#FAF8F6] px-5 py-2.5 text-xs font-bold text-[#181615] hover:border-[#D5BDAF] hover:bg-[#F3EBE6]"
                  >
                    Explorar todas as categorias
                  </button>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
};
