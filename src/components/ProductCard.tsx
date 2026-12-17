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
        subtitle:
          product.slug === 'byemold'
            ? '1 × Unidade (100 ml)'
            : `${product.category} · Envio grátis`,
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
      className="group relative flex cursor-pointer flex-col"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#F2ECE7]">
        <img
          src={assetUrl(product.image)}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-full bg-[#181615]/90 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Adicionar ${product.shortTitle} ao carrinho`}
          className="absolute right-2.5 bottom-2.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#181615] text-[#FAF8F6] shadow-md transition-transform active:scale-95 sm:hidden"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between pt-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#78716C]">
            <span className="truncate">{product.category}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[#181615] tabular-nums">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
              {product.rating.toFixed(1)}
              <span className="hidden text-[#78716C] sm:inline">({product.reviewsCount})</span>
            </span>
          </div>

          <h3 className="font-display mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#181615] sm:text-base">
            <a
              href={assetUrl(product.route.replace(/^\//, ''))}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleOpenProduct();
              }}
              className="hover:text-[#6E5040] focus:outline-none focus-visible:underline"
            >
              {product.shortTitle}
            </a>
          </h3>

          <p className="mt-1 hidden line-clamp-2 text-xs leading-relaxed text-[#57534E] sm:block">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-1.5 tabular-nums">
            <span className="text-sm font-bold text-[#181615] sm:text-base">
              {formatEUR(product.price)}
            </span>
            <span className="text-xs text-[#78716C] line-through">
              {formatEUR(product.compareAt)}
            </span>
            <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[11px] font-bold text-[#15803D]">
              -{product.discountPercent}%
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Adicionar ${product.shortTitle} ao carrinho`}
            className="hidden h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DECBC0] bg-[#F3EBE6] px-3 text-xs font-bold text-[#181615] transition-colors hover:bg-[#D5BDAF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5BDAF] focus-visible:ring-offset-2 sm:inline-flex"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
};
