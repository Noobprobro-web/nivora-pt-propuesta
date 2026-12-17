import React, { useState } from 'react';
import {
  ArrowRightLeft,
  CheckCircle2,
  Home,
  Layers,
  Sparkles,
  X,
  AlertTriangle,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LANDING_ITEMS } from '../data/landings';
import { PROPOSAL_FINDINGS, PROPOSAL_SUMMARY } from '../data/proposal';
import { useNativeDialog } from '../hooks/useNativeDialog';

export const ProposalToolbar: React.FC = () => {
  const { currentPath, isLanding, navigate } = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useNativeDialog(modalOpen, () => setModalOpen(false));

  return (
    <>
      <aside
        aria-label="Barra da proposta Joha IA Studio"
        className={`fixed left-3 z-30 transition-all sm:left-5 ${
          isLanding ? 'bottom-20 md:bottom-5' : 'bottom-4'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-700/80 bg-[#0F172A]/95 p-1.5 text-white shadow-2xl shadow-slate-900/30 backdrop-blur-xl">
          <div className="hidden items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#5EEAD4] sm:flex">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PROPOSAL_SUMMARY.studioName}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              currentPath === '/'
                ? 'bg-[#0F766E] text-white'
                : 'text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Início</span>
          </button>

          {LANDING_ITEMS.map((lp) => {
            const active =
              currentPath === lp.route || currentPath === `/produto/${lp.slug}`;
            return (
              <button
                key={lp.slug}
                type="button"
                onClick={() => navigate(lp.route)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F766E] text-white'
                    : 'text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ByeMold</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F172A] transition-colors hover:bg-[#CCFBF1]"
          >
            <ArrowRightLeft className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
            <span>Antes vs. Depois</span>
          </button>
        </div>
      </aside>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="proposal-modal-title"
        className="m-auto w-[calc(100%-1.5rem)] max-w-4xl max-h-[88dvh] rounded-3xl border border-[#E2E8F0] bg-white p-0 text-[#0F172A] shadow-2xl open:flex open:flex-col"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-[#F9FBFA] px-6 py-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CCFBF1] px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {PROPOSAL_SUMMARY.studioName} · Auditoria a {PROPOSAL_SUMMARY.sourceDomain}
            </span>
            <h1
              id="proposal-modal-title"
              className="font-display mt-2 text-lg font-bold text-[#0F172A] sm:text-xl"
            >
              {PROPOSAL_SUMMARY.headline}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              {PROPOSAL_SUMMARY.intro}
            </p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => setModalOpen(false)}
            aria-label="Fechar comparativa Antes vs. Depois"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#EFF4F2] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {PROPOSAL_FINDINGS.map((finding, index) => (
            <article
              key={finding.id}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#0F172A] text-[11px] font-bold text-white tabular-nums">
                    0{index + 1}
                  </span>
                  <h2 className="font-display text-sm font-bold text-[#0F172A]">
                    {finding.area}
                  </h2>
                </div>
                <span className="rounded-full bg-[#EFF4F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                  Impacto: {finding.severity}
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-rose-200/80 bg-rose-50/60 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Antes: {finding.beforeTitle}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-rose-950/80">
                    {finding.beforeDetail}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200/90 bg-[#ECFDF5] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Depois: {finding.afterTitle}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {finding.afterDetail}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F9FBFA] px-6 py-4">
          <span className="text-xs text-[#475569]">
            8 problemas reais corrigidos nesta demo interativa em <strong className="text-[#0F172A]">pt-PT</strong>.
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="cursor-pointer rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-bold text-white hover:bg-[#115E59]"
          >
            Continuar a explorar
          </button>
        </div>
      </dialog>
    </>
  );
};
