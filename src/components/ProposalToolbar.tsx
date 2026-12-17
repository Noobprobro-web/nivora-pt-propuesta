import React, { useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  CheckCircle2,
  ChevronDown,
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

  const sortedLandings = useMemo(
    () =>
      [...LANDING_ITEMS].sort((a, b) =>
        a.shortName.localeCompare(b.shortName, 'pt-PT')
      ),
    []
  );

  const activeLandingRoute = useMemo(() => {
    const matched = sortedLandings.find(
      (lp) => currentPath === lp.route || currentPath === `/produto/${lp.slug}`
    );
    return matched ? matched.route : '';
  }, [currentPath, sortedLandings]);

  return (
    <>
      <aside
        aria-label="Barra da proposta Joha IA Studio"
        className={`fixed left-3 z-30 transition-all sm:left-5 ${
          isLanding ? 'bottom-20 md:bottom-5' : 'bottom-4'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#3B3531] bg-[#181615]/95 p-1.5 text-white shadow-2xl shadow-[#181615]/30 backdrop-blur-xl">
          <div className="hidden items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#D5BDAF] sm:flex">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PROPOSAL_SUMMARY.studioName}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              currentPath === '/'
                ? 'bg-[#D5BDAF] text-[#181615]'
                : 'text-[#E6DED8] hover:bg-[#2A2624]'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Início</span>
          </button>

          <div className="relative inline-flex items-center">
            <Layers
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#D5BDAF]"
              aria-hidden="true"
            />
            <select
              aria-label="Selecionar landing de produto"
              value={activeLandingRoute}
              onChange={(e) => {
                if (e.target.value) {
                  navigate(e.target.value);
                }
              }}
              className={`max-w-[180px] cursor-pointer appearance-none rounded-xl border py-1.5 pr-7 pl-8 text-xs font-semibold transition-colors focus:outline-none sm:max-w-[230px] ${
                activeLandingRoute
                  ? 'border-[#C4A898] bg-[#D5BDAF] text-[#181615]'
                  : 'border-[#3B3531] bg-[#24201E] text-[#E6DED8] hover:border-[#D5BDAF]'
              }`}
            >
              <option value="" className="bg-[#181615] text-[#E6DED8]">
                Landings ({sortedLandings.length})
              </option>
              {sortedLandings.map((lp) => (
                <option
                  key={lp.slug}
                  value={lp.route}
                  className="bg-[#181615] text-[#E6DED8]"
                >
                  {lp.shortName} · {lp.category}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`pointer-events-none absolute right-2 h-3.5 w-3.5 ${
                activeLandingRoute ? 'text-[#181615]' : 'text-[#B8AFA9]'
              }`}
              aria-hidden="true"
            />
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-[#181615] transition-colors hover:bg-[#F3EBE6]"
          >
            <ArrowRightLeft className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
            <span>Antes vs. Depois</span>
          </button>
        </div>
      </aside>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="proposal-modal-title"
        className="m-auto w-[calc(100%-1.5rem)] max-w-4xl max-h-[88dvh] rounded-3xl border border-[#E6DED8] bg-white p-0 text-[#181615] shadow-2xl open:flex open:flex-col"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6DED8] bg-[#FAF8F6] px-6 py-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-2.5 py-0.5 text-[11px] font-bold text-[#181615]">
              <Sparkles className="h-3 w-3 text-[#6E5040]" aria-hidden="true" />
              {PROPOSAL_SUMMARY.studioName} · Auditoria a {PROPOSAL_SUMMARY.sourceDomain}
            </span>
            <h1
              id="proposal-modal-title"
              className="font-display mt-2 text-lg font-bold text-[#181615] sm:text-xl"
            >
              {PROPOSAL_SUMMARY.headline}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              {PROPOSAL_SUMMARY.intro}
            </p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => setModalOpen(false)}
            aria-label="Fechar comparativa Antes vs. Depois"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E6DED8] bg-white text-[#57534E] hover:bg-[#F3EBE6] hover:text-[#181615]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {PROPOSAL_FINDINGS.map((finding, index) => (
            <article
              key={finding.id}
              className="rounded-2xl border border-[#E6DED8] bg-white p-4 shadow-xs"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#181615] text-[11px] font-bold text-white tabular-nums">
                    0{index + 1}
                  </span>
                  <h2 className="font-display text-sm font-bold text-[#181615]">
                    {finding.area}
                  </h2>
                </div>
                <span className="rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#181615]">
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
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                    {finding.afterDetail}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DED8] bg-[#FAF8F6] px-6 py-4">
          <span className="text-xs text-[#57534E]">
            8 problemas reais corrigidos nesta demo interativa em <strong className="text-[#181615]">pt-PT</strong>.
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="cursor-pointer rounded-xl bg-[#D5BDAF] px-4 py-2 text-xs font-bold text-[#181615] hover:bg-[#C4A898]"
          >
            Continuar a explorar
          </button>
        </div>
      </dialog>
    </>
  );
};
