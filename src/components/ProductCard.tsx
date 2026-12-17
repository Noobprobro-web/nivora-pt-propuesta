import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import type { Product } from '../data/catalog';
import { assetUrl, formatEUR } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate } = useRouter();
  const { addItem } = useCart();

  const handleOpenProduct = () => {
    navigate(product.route);
  };

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addItem(
      {
        id: product.id,
        name: product.shortTitle,
        subtitle: '1 × Unidade (100 ml)',
        variantKey: 'pack-1',
        price: product.price,
        compareAt: product.compareAt,
        image: product.image,
      },
      1,
      true
    );
  };

  return (
    <article
      onClick={handleOpenProduct}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0F766E]/40 hover:shadow-lg hover:shadow-slate-900/5"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#EFF4F2]">
        <img
          src={assetUrl(product.image)}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-[#0F172A]/88 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#64748B]">
            <span className="truncate">{product.category}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[#0F172A] tabular-nums">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
              {product.rating.toFixed(1)}
              <span className="text-[#64748B]">({product.reviewsCount})</span>
            </span>
          </div>

          <h3 className="font-display mt-1.5 text-sm font-bold leading-snug text-[#0F172A] sm:text-base">
            <a
              href={assetUrl(product.route.replace(/^\//, ''))}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleOpenProduct();
              }}
              className="hover:text-[#0F766E] focus:outline-none focus-visible:underline"
            >
              {product.shortTitle}
            </a>
          </h3>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#E2E8F0]/70 pt-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
              <span className="text-base font-bold text-[#0F172A] sm:text-lg">
                {formatEUR(product.price)}
              </span>
              <span className="text-xs text-[#64748B] line-through">
                {formatEUR(product.compareAt)}
              </span>
              <span className="rounded-md bg-[#ECFDF5] px-1.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                -{product.discountPercent}%
              </span>
            </div>
            <p className="mt-0.5 text-[11px] font-medium text-[#15803D]">
              Envio grátis 48–72 h
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Adicionar ${product.shortTitle} ao carrinho`}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#115E59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
};
