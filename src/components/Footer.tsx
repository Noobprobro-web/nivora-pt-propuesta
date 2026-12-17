import React from 'react';
import { ExternalLink, ShieldCheck, Truck } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { DEPARTMENTS } from '../data/catalog';

const LEGAL_PLACEHOLDERS = [
  'Condições de compra',
  'Política de Privacidade',
  'Política de Cookies',
  'Livro de Reclamações',
];

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <footer
      id="site-footer"
      className="border-t border-[#2E2926] bg-[#181615] text-[#E6DED8]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Value prop */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex cursor-pointer items-center gap-1.5"
            >
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                NÍVORA
              </span>
              <span className="rounded-md bg-[#D5BDAF] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#181615]">
                .PT
              </span>
            </button>
            <p className="text-xs leading-relaxed text-[#B8AFA9]">
              Loja online portuguesa focada em soluções práticas para a casa, jardim e bem-estar diário, com entrega rápida e opções de pagamento locais.
            </p>
            <div className="space-y-2 pt-1 text-xs text-[#E6DED8]">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#D5BDAF]" aria-hidden="true" />
                <span>Envio grátis em Portugal (48–72 h úteis)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#D5BDAF]" aria-hidden="true" />
                <span>Pagamento na entrega, MB WAY e Multibanco</span>
              </div>
            </div>
          </div>

          {/* Categories Col 1 */}
          <div>
            <h2 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Categorias Principais
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {DEPARTMENTS.slice(0, 5).map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/categoria/${dept.slug}`)}
                    className="cursor-pointer text-[#B8AFA9] transition-colors hover:text-white"
                  >
                    {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Col 2 */}
          <div>
            <h2 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Mais Departamentos
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {DEPARTMENTS.slice(5, 10).map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/categoria/${dept.slug}`)}
                    className="cursor-pointer text-[#B8AFA9] transition-colors hover:text-white"
                  >
                    {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & PT Compliance Phase */}
          <div>
            <h2 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Informação Legal (PT)
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {LEGAL_PLACEHOLDERS.map((label) => (
                <li key={label} className="flex items-center justify-between gap-2 text-[#B8AFA9]">
                  <span className="inline-flex items-center gap-1.5">
                    {label === 'Livro de Reclamações' && (
                      <ExternalLink className="h-3 w-3 text-[#D5BDAF]" aria-hidden="true" />
                    )}
                    {label}
                  </span>
                  <span className="rounded-full border border-[#3B3531] bg-[#24201E] px-2 py-0.5 text-[10px] font-medium text-[#E6DED8]">
                    Próxima fase
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border border-[#2E2926] bg-[#221F1D] p-3 text-[11px] leading-relaxed text-[#B8AFA9]">
              <p className="font-semibold text-[#FAF8F6]">
                Nívora-PT Comércio Digital (Dados Demo)
              </p>
              <p>NIPC: 500 000 000 · Lisboa, Portugal</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2E2926] pt-6 text-[11px] text-[#B8AFA9] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Nívora-PT · Proposta interativa concebida por{' '}
            <strong className="text-white">Joha IA Studio</strong>.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/byemold')}
              className="cursor-pointer font-semibold text-[#D5BDAF] hover:underline"
            >
              Ver Landing ByeMold
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigate('/', 'faqs')}
              className="cursor-pointer hover:text-white"
            >
              Perguntas frequentes
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
