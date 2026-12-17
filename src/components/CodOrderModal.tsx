import React, { useState } from 'react';
import { CheckCircle2, PackageCheck, ShieldCheck, Truck, X } from 'lucide-react';
import { useCart, type PaymentMethod } from '../context/CartContext';
import { useNativeDialog } from '../hooks/useNativeDialog';
import {
  formatEUR,
  generateDemoOrderNumber,
  getPortugalShippingTimeline,
} from '../utils/format';

interface CodOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PAYMENT_METHODS: PaymentMethod[] = [
  'Pagamento na entrega',
  'MB WAY',
  'Multibanco / Cartão',
];

export const CodOrderModal: React.FC<CodOrderModalProps> = ({ isOpen, onClose }) => {
  const { items, subtotal, paymentMethod, setPaymentMethod, clearCart } = useCart();
  const dialogRef = useNativeDialog(isOpen, onClose);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    customerName: string;
    method: PaymentMethod;
    total: number;
  } | null>(null);

  const timeline = getPortugalShippingTimeline();

  const handleCloseModal = () => {
    setConfirmedOrder(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const orderNumber = generateDemoOrderNumber();
    setConfirmedOrder({
      orderNumber,
      customerName: fullName.trim() || 'Cliente Nívora-PT',
      method: paymentMethod,
      total: subtotal,
    });
    clearCart();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="cod-modal-title"
      className="m-auto w-[calc(100%-1.5rem)] max-w-lg rounded-3xl border border-[#E2E8F0] bg-white p-0 text-[#0F172A] shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#0F766E] uppercase">
            Encomenda Rápida · Portugal
          </span>
          <h1 id="cod-modal-title" className="font-display text-lg font-bold text-[#0F172A]">
            {confirmedOrder ? 'Encomenda registada com sucesso' : 'Dados de entrega'}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleCloseModal}
          aria-label="Fechar janela de encomenda"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] text-[#475569] hover:bg-[#EFF4F2] hover:text-[#0F172A]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {confirmedOrder ? (
        <div className="space-y-5 p-6">
          <div className="rounded-2xl border border-[#15803D]/25 bg-[#ECFDF5] p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#15803D]" aria-hidden="true" />
            <p className="mt-2 text-xs font-bold tracking-wider text-[#15803D] uppercase">
              Pedido de demonstração {confirmedOrder.orderNumber}
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0F172A]">
              Obrigado, {confirmedOrder.customerName}!
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              Método selecionado: <strong className="text-[#0F172A]">{confirmedOrder.method}</strong> · Total:{' '}
              <strong className="text-[#0F172A] tabular-nums">{formatEUR(confirmedOrder.total)}</strong>
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F9FBFA] p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#475569]">Estado do pedido</span>
              <span className="font-semibold text-[#0F172A]">{timeline.orderedLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#475569]">Expedição prevista</span>
              <span className="font-semibold text-[#0F172A]">{timeline.shippedLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#475569]">Entrega estimada (PT)</span>
              <span className="font-bold text-[#0F766E]">{timeline.deliveryRangeLabel}</span>
            </div>
          </div>

          <p className="text-center text-[11px] leading-relaxed text-[#64748B]">
            Esta é uma demonstração interativa preparada pela Joha IA Studio. Não foi efetuada qualquer cobrança real.
          </p>

          <button
            type="button"
            onClick={handleCloseModal}
            className="w-full cursor-pointer rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-bold text-white hover:bg-[#115E59]"
          >
            Voltar à loja Nívora-PT
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {/* Compact order summary */}
          <div className="flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-[#F9FBFA] px-4 py-3 text-xs">
            <div className="flex items-center gap-2 text-[#475569]">
              <PackageCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <span>
                {items.reduce((sum, i) => sum + i.quantity, 0)} artigo(s) · Envio grátis PT
              </span>
            </div>
            <span className="text-sm font-bold text-[#0F172A] tabular-nums">
              {formatEUR(subtotal)}
            </span>
          </div>

          {/* Payment selector inside modal too */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
              Método de pagamento
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PAYMENT_METHODS.map((method) => {
                const active = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-center text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#0F766E] bg-[#CCFBF1]/45 text-[#0F766E]'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1]'
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="cod-name" className="mb-1 block text-xs font-semibold text-[#0F172A]">
                Nome completo
              </label>
              <input
                id="cod-name"
                name="fullname"
                type="text"
                required
                autoFocus
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex.: Rita Carvalho"
                className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cod-phone" className="mb-1 block text-xs font-semibold text-[#0F172A]">
                Telemóvel
              </label>
              <input
                id="cod-phone"
                name="tel"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="912 345 678"
                className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cod-address" className="mb-1 block text-xs font-semibold text-[#0F172A]">
              Morada completa
            </label>
            <textarea
              id="cod-address"
              name="street-address"
              rows={2}
              required
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Rua, número da porta, andar ou fração"
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="cod-postal" className="mb-1 block text-xs font-semibold text-[#0F172A]">
                Código postal
              </label>
              <input
                id="cod-postal"
                name="postal-code"
                type="text"
                required
                autoComplete="postal-code"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="1000-001"
                className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cod-city" className="mb-1 block text-xs font-semibold text-[#0F172A]">
                Localidade
              </label>
              <input
                id="cod-city"
                name="address-level2"
                type="text"
                required
                autoComplete="address-level2"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Lisboa"
                className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cod-notes" className="mb-1 block text-xs font-semibold text-[#0F172A]">
              Indicações para o estafeta (opcional)
            </label>
            <input
              id="cod-notes"
              name="delivery-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: Entregar após as 17h ou tocar no 2.º Esq."
              className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#115E59]"
          >
            <Truck className="h-4 w-4" aria-hidden="true" />
            <span>Confirmar encomenda · {paymentMethod}</span>
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
            <span>Entrega prevista: {timeline.deliveryRangeLabel} · 30 dias para experimentar</span>
          </p>
        </form>
      )}
    </dialog>
  );
};
