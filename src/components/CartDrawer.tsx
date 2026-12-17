import React from 'react';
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
    helper: 'Pague ao estafeta quando receber em casa',
  },
  {
    id: 'MB WAY',
    label: 'MB WAY',
    helper: 'Confirmação instantânea no telemóvel',
  },
  {
    id: 'Multibanco / Cartão',
    label: 'Multibanco / Cartão',
    helper: 'Referência MB ou cartão bancário',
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

  const hasPack2 = items.some(
    (i) => i.id.includes('pack-2') || i.variantKey?.includes('pack-2')
  );
  const recommendedOffer = hasPack2
    ? {
        id: 'byemold',
        name: 'Gel ByeMold 100 ml',
        subtitle: '1 × Unidade extra (100 ml)',
        variantKey: 'pack-1',
        price: 29.99,
        compareAt: 39.99,
        discountBadge: '-25%',
        image: '/images/original/byemold/byemold-1.webp',
      }
    : {
        id: 'byemold',
        name: 'Pack 2 × Gel ByeMold 100 ml',
        subtitle: 'Leve 2 frascos · Poupa 39,99 €',
        variantKey: 'pack-2',
        price: 39.99,
        compareAt: 79.98,
        discountBadge: '-50%',
        image: '/images/original/byemold/byemold-1.webp',
      };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-y-0 right-0 m-0 ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-md border-l border-[#E6DED8] bg-white p-0 text-[#181615] shadow-2xl open:flex open:flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E6DED8] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DECBC0] bg-[#F3EBE6] text-[#181615]">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h1 id="cart-drawer-title" className="font-display text-base font-bold text-[#181615]">
              O seu carrinho ({totalItems})
            </h1>
            <p className="text-xs font-medium text-[#15803D]">
              Envio grátis 48–72 h incluído em Portugal
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Fechar carrinho"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E6DED8] text-[#57534E] transition-colors hover:bg-[#F3EBE6] hover:text-[#181615]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DECBC0] bg-[#FAF8F6] p-6 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-[#78716C]" aria-hidden="true" />
            <p className="font-display mt-3 text-base font-bold text-[#181615]">
              O carrinho está vazio
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              Adicione o Gel ByeMold 100 ml ou explore as nossas categorias com pagamento na entrega ou MB WAY.
            </p>
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                navigate('/byemold');
              }}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-4 py-2 text-xs font-bold text-[#181615] hover:bg-[#C4A898]"
            >
              Ver Gel ByeMold 100 ml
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
        <section aria-label="Produtos recomendados" className="rounded-2xl border border-[#DECBC0] bg-[#F2ECE7]/75 p-3.5">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#181615]">
            <Sparkles className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
            <span>Produtos recomendados</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#E6DED8] bg-white p-2.5">
            <img
              src={assetUrl(recommendedOffer.image)}
              alt={recommendedOffer.name}
              className="h-14 w-14 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#181615]">
                {recommendedOffer.name}
              </p>
              <p className="text-[11px] text-[#57534E]">{recommendedOffer.subtitle}</p>
              <div className="mt-1 flex items-center gap-1.5 tabular-nums">
                <span className="text-xs font-bold text-[#181615]">
                  {formatEUR(recommendedOffer.price)}
                </span>
                <span className="text-[11px] text-[#78716C] line-through">
                  {formatEUR(recommendedOffer.compareAt)}
                </span>
                <span className="rounded bg-[#ECFDF5] px-1 py-0.5 text-[10px] font-bold text-[#15803D]">
                  {recommendedOffer.discountBadge}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                addItem(
                  {
                    id: recommendedOffer.id,
                    name: recommendedOffer.name,
                    subtitle: recommendedOffer.subtitle,
                    variantKey: recommendedOffer.variantKey,
                    price: recommendedOffer.price,
                    compareAt: recommendedOffer.compareAt,
                    image: recommendedOffer.image,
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
        </section>

        {/* Payment method selector */}
        <section aria-label="Método de pagamento">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#181615] uppercase">
            <CreditCard className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
            <span>Escolha como prefere pagar</span>
          </p>
          <div className="space-y-2">
            {PAYMENT_OPTIONS.map((option) => {
              const selected = paymentMethod === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPaymentMethod(option.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                    selected
                      ? 'border-[#D5BDAF] bg-[#F3EBE6]/80'
                      : 'border-[#E6DED8] bg-white hover:border-[#DECBC0]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#181615]">{option.label}</div>
                    <div className="text-[11px] text-[#57534E]">{option.helper}</div>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 ${
                      selected
                        ? 'border-[#181615] bg-[#D5BDAF] ring-2 ring-[#F3EBE6]'
                        : 'border-[#D6CBC2] bg-white'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Footer summary */}
      <div className="border-t border-[#E6DED8] bg-[#FAF8F6] px-5 py-4 space-y-3">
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
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-4 py-3 text-sm font-bold text-[#181615] shadow-sm transition-colors hover:bg-[#C4A898] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>Finalizar encomenda ({paymentMethod})</span>
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#78716C]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
          <span>30 dias para experimentar · Sem pagamento antecipado obrigatório</span>
        </p>
      </div>
    </dialog>
  );
};
