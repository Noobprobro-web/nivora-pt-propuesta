import React from 'react';
import { BookOpenCheck, ShieldCheck, Truck } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { DEPARTMENTS } from '../data/catalog';

const SUPPORT_LINKS = [
  { label: 'Apoio ao Cliente', path: '/apoio-ao-cliente' },
  { label: 'Envios e Entregas', path: '/envios-e-entregas' },
  { label: 'Devoluções e Reembolsos', path: '/devolucoes-e-reembolsos' },
  { label: 'Informação sobre Garantias', path: '/garantias' },
];

const LEGAL_LINKS = [
  { label: 'Termos de Serviço', path: '/termos-de-servico' },
  { label: 'Condições Gerais de Contratação', path: '/condicoes-gerais-de-contratacao' },
  { label: 'Política de Privacidade', path: '/politica-de-privacidade' },
  { label: 'Política de Cookies', path: '/politica-de-cookies' },
  { label: 'Aviso Legal', path: '/aviso-legal' },
  { label: 'Livro de Reclamações Electrónico', path: '/livro-de-reclamacoes', isComplaintsBook: true },
];

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <footer
      id="site-footer"
      className="border-t border-[#2E2926] bg-[#181615] text-[#E6DED8]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Value prop */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-4">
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
            <p className="max-w-sm text-xs leading-relaxed text-[#B8AFA9]">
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
            <div className="max-w-sm rounded-xl border border-[#2E2926] bg-[#221F1D] p-3 text-[11px] leading-relaxed text-[#B8AFA9]">
              <p className="font-semibold text-[#FAF8F6]">
                Nívora-PT Comércio Digital, Lda. (Dados Demo)
              </p>
              <p>NIPC: 500 000 000 · Lisboa, Portugal · suporte@nivora-pt.com</p>
            </div>
          </div>

          {/* Categories Col 1 */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Categorias Principais
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {DEPARTMENTS.slice(0, 5).map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/categoria/${dept.slug}`)}
                    className="cursor-pointer text-left text-[#B8AFA9] transition-colors hover:text-white"
                  >
                    {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Col 2 */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Mais Departamentos
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {DEPARTMENTS.slice(5, 10).map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/categoria/${dept.slug}`)}
                    className="cursor-pointer text-left text-[#B8AFA9] transition-colors hover:text-white"
                  >
                    {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Apoio ao Cliente */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Apoio ao Cliente
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="cursor-pointer text-left text-[#B8AFA9] transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Informação Legal (PT) */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Informação Legal (PT)
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {LEGAL_LINKS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-left text-[#B8AFA9] transition-colors hover:text-white"
                  >
                    {item.isComplaintsBook && (
                      <BookOpenCheck
                        className="h-3.5 w-3.5 shrink-0 text-[#D5BDAF]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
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
              onClick={() => navigate('/apoio-ao-cliente')}
              className="cursor-pointer hover:text-white"
            >
              Apoio ao Cliente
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
