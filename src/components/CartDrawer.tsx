import React, { useMemo } from 'react';
import {
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useCart, type PaymentMethod } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { PRODUCTS } from '../data/catalog';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { assetUrl, formatEUR } from '../utils/format';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethod;
  label: string;
  helper: string;
}> = [
  {
    id: 'Pagamento na entrega',
    label: 'Pagamento na entrega',
    helper: 'Ao estafeta',
  },
  {
    id: 'MB WAY',
    label: 'MB WAY',
    helper: 'No telemóvel',
  },
  {
    id: 'Multibanco / Cartão',
    label: 'Multibanco / Cartão',
    helper: 'Ref. MB',
  },
];

export const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedToCheckout }) => {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    addItem,
    updateQuantity,
    removeItem,
    paymentMethod,
    setPaymentMethod,
  } = useCart();
  const { navigate } = useRouter();
  const dialogRef = useNativeDialog(isDrawerOpen, closeDrawer);

  const recommendedProducts = useMemo(() => {
    const notInCart = PRODUCTS.filter(
      (product) =>
        !items.some(
          (item) => item.id === product.id || item.id.startsWith(`${product.id}-`)
        )
    );
    return notInCart.slice(0, 4);
  }, [items]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      data-lenis-prevent
      aria-labelledby="cart-drawer-title"
      className="fixed inset-y-0 right-0 m-0 ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-[100vw] overflow-hidden border-0 bg-transparent p-0 text-[#181615] shadow-2xl sm:max-w-[440px]"
    >
      <div className="flex h-full max-h-[100dvh] w-full flex-col border-l border-[#E6DED8] bg-[#FAF8F6]">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E6DED8] bg-white px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DECBC0] bg-[#F3EBE6] text-[#181615]">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2 id="cart-drawer-title" className="font-display text-base font-bold text-[#181615]">
              O seu carrinho ({totalItems})
            </h2>
            <p className="text-xs font-medium text-[#15803D]">
              Envio grátis 48–72 h incluído em Portugal
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Fechar carrinho"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E6DED8] text-[#57534E] transition-colors hover:bg-[#F3EBE6] hover:text-[#181615]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

        {/* Scrollable body */}
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain touch-pan-y bg-white p-3.5 sm:space-y-5 sm:p-5"
        >
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DECBC0] bg-[#FAF8F6] p-6 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-[#78716C]" aria-hidden="true" />
            <p className="font-display mt-3 text-base font-bold text-[#181615]">
              O carrinho está vazio
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              Explore o catálogo e adicione os seus artigos favoritos com pagamento na entrega ou MB WAY.
            </p>
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                navigate('/', 'catalogo');
              }}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#181615] px-4 py-2.5 text-xs font-bold text-[#FAF8F6] hover:bg-[#2E2A28]"
            >
              Explorar catálogo
            </button>
          </div>
        ) : (
          <ul className="space-y-3" aria-label="Artigos no carrinho">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex gap-3.5 rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-3"
              >
                {item.image && (
                  <img
                    src={assetUrl(item.image)}
                    alt={item.name}
                    className="h-18 w-18 shrink-0 rounded-xl border border-[#E6DED8] bg-white object-cover"
                  />
                )}
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-bold leading-snug text-[#181615]">{item.name}</p>
                      <p className="mt-0.5 text-xs text-[#57534E]">{item.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remover ${item.name}`}
                      className="cursor-pointer rounded-lg p-1 text-[#78716C] hover:bg-white hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-xl border border-[#E6DED8] bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#57534E] hover:text-[#181615]"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#57534E] hover:text-[#181615]"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-right tabular-nums">
                      <span className="text-sm font-bold text-[#181615]">
                        {formatEUR(item.price * item.quantity)}
                      </span>
                      {item.compareAt && (
                        <span className="ml-1.5 text-[11px] text-[#78716C] line-through">
                          {formatEUR(item.compareAt * item.quantity)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Recommended Products */}
        {recommendedProducts.length > 0 && (
          <section aria-label="Produtos recomendados" className="rounded-2xl border border-[#DECBC0] bg-[#F2ECE7]/75 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#181615]">
              <Sparkles className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
              <span>Produtos recomendados</span>
            </div>
            <div className="space-y-1.5">
              {recommendedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E6DED8] bg-white p-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate(product.route);
                    }}
                    className="shrink-0 cursor-pointer"
                    aria-label={`Ver ${product.shortTitle}`}
                  >
                    <img
                      src={assetUrl(product.image)}
                      alt={product.shortTitle}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => {
                        closeDrawer();
                        navigate(product.route);
                      }}
                      className="block w-full cursor-pointer truncate text-left text-xs font-bold text-[#181615] hover:text-[#6E5040]"
                    >
                      {product.shortTitle}
                    </button>
                    <p className="truncate text-[11px] text-[#57534E]">{product.category}</p>
                    <div className="mt-0.5 flex items-center gap-1.5 tabular-nums">
                      <span className="text-xs font-bold text-[#181615]">
                        {formatEUR(product.price)}
                      </span>
                      <span className="text-[11px] text-[#78716C] line-through">
                        {formatEUR(product.compareAt)}
                      </span>
                      <span className="rounded bg-[#ECFDF5] px-1 py-0.5 text-[10px] font-bold text-[#15803D]">
                        -{product.discountPercent}%
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addItem(
                        {
                          id: product.id,
                          name: product.shortTitle,
                          subtitle: `${product.category} · Envio grátis`,
                          variantKey: 'pack-1',
                          price: product.price,
                          compareAt: product.compareAt,
                          image: product.image,
                        },
                        1,
                        false
                      )
                    }
                    className="shrink-0 cursor-pointer rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-3 py-1.5 text-xs font-bold text-[#181615] hover:bg-[#C4A898]"
                  >
                    Adicionar
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Payment method selector */}
        <section aria-label="Método de pagamento">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#181615] uppercase">
            <CreditCard className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
            <span>Escolha como prefere pagar</span>
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {PAYMENT_OPTIONS.map((option) => {
              const selected = paymentMethod === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPaymentMethod(option.id)}
                  className={`flex min-h-[54px] cursor-pointer flex-col items-center justify-center rounded-xl border px-1.5 py-2 text-center transition-colors ${
                    selected
                      ? 'border-[#C4A898] bg-[#F3EBE6] text-[#181615] shadow-xs ring-1 ring-[#D5BDAF]'
                      : 'border-[#E6DED8] bg-white text-[#57534E] hover:border-[#DECBC0] hover:text-[#181615]'
                  }`}
                >
                  <span className="text-[11px] leading-tight font-bold text-[#181615]">
                    {option.label}
                  </span>
                  <span className="mt-0.5 text-[10px] leading-tight text-[#57534E]">
                    {option.helper}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Footer summary */}
      <div className="shrink-0 space-y-2.5 border-t border-[#E6DED8] bg-[#FAF8F6] p-3.5 sm:p-5">
        <div className="space-y-1 text-xs">
          <div className="flex items-center justify-between text-[#57534E]">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
              Envio para Portugal (48–72 h)
            </span>
            <span className="font-bold text-[#15803D]">Grátis</span>
          </div>
          <div className="flex items-center justify-between text-sm font-bold text-[#181615] tabular-nums">
            <span>Total estimado</span>
            <span className="text-base">{formatEUR(subtotal)}</span>
          </div>
        </div>

        <button
          type="button"
          disabled={items.length === 0}
          onClick={() => {
            closeDrawer();
            onProceedToCheckout();
          }}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-4 py-2.5 text-sm font-bold text-[#181615] shadow-sm transition-colors hover:bg-[#C4A898] disabled:cursor-not-allowed disabled:opacity-50 sm:py-3"
        >
          <span>Finalizar encomenda ({paymentMethod})</span>
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#78716C]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
          <span>30 dias para experimentar · Sem pagamento antecipado obrigatório</span>
        </p>
      </div>
      </div>
    </dialog>
  );
};
