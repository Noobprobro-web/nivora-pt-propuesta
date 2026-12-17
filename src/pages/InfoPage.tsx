import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  Headphones,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLenis } from '../context/LenisContext';
import { useRouter } from '../context/RouterContext';
import { getInfoPageByPath, type InfoPageData } from '../data/infoPages';

interface InfoPageProps {
  page: InfoPageData;
}

type ContactField = 'fullName' | 'email' | 'orderNumber' | 'message';

interface ContactFormValues {
  fullName: string;
  email: string;
  orderNumber: string;
  message: string;
}

type ContactFormErrors = Partial<Record<ContactField, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateContactField(field: ContactField, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'fullName') {
    if (!trimmed) return 'Indique o seu nome completo.';
    if (trimmed.length < 2) return 'O nome deve ter pelo menos 2 caracteres.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Indique o seu endereço de e-mail.';
    if (!EMAIL_REGEX.test(trimmed)) return 'Introduza um e-mail válido (ex.: nome@exemplo.pt).';
  }
  if (field === 'message') {
    if (!trimmed) return 'Escreva a sua mensagem ou dúvida.';
    if (trimmed.length < 10) return 'Descreva o pedido com pelo menos 10 caracteres.';
  }
  return undefined;
}

const SupportContactForm: React.FC = () => {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    orderNumber: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<{
    ticket: string;
    name: string;
    email: string;
    orderNumber?: string;
  } | null>(null);

  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const handleFieldChange = (field: ContactField, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleFieldBlur = (field: ContactField) => {
    const error = validateContactField(field, values[field]);
    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: ContactFormErrors = {};
    const fieldsOrder: ContactField[] = ['fullName', 'email', 'message'];

    for (const field of fieldsOrder) {
      const error = validateContactField(field, values[field]);
      if (error) {
        nextErrors[field] = error;
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.fullName) {
        fullNameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef({
      ticket: `SUP-PT-2026-${randomCode}`,
      name: values.fullName.trim(),
      email: values.email.trim(),
      orderNumber: values.orderNumber.trim() || undefined,
    });
    setValues({
      fullName: '',
      email: '',
      orderNumber: '',
      message: '',
    });
    setErrors({});
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mt-5 rounded-2xl border border-[#15803D]/25 bg-[#ECFDF5] p-5 sm:p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-wider text-[#15803D] uppercase">
              Pedido registado · {submittedRef.ticket}
            </p>
            <h3 className="font-display text-lg font-bold text-[#181615]">
              Obrigado pelo contacto, {submittedRef.name}.
            </h3>
            <p className="text-sm leading-relaxed text-[#57534E]">
              A nossa equipa de Apoio ao Cliente em Portugal responderá para{' '}
              <strong className="text-[#181615]">{submittedRef.email}</strong> num prazo
              inferior a <strong className="text-[#181615]">24 horas úteis</strong>
              {submittedRef.orderNumber ? (
                <>
                  {' '}
                  (referência associada:{' '}
                  <strong className="text-[#181615]">{submittedRef.orderNumber}</strong>)
                </>
              ) : null}
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#15803D]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#181615] transition-colors hover:bg-[#FAF8F6]"
            >
              Enviar nova mensagem
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="support-fullname"
            className="mb-1.5 block text-xs font-bold text-[#181615]"
          >
            Nome completo <span className="text-[#6E5040]">*</span>
          </label>
          <input
            ref={fullNameRef}
            id="support-fullname"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'support-fullname-error' : undefined}
            value={values.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            onBlur={() => handleFieldBlur('fullName')}
            placeholder="Ex.: Mariana Ferreira"
            className={`h-11 w-full rounded-xl border bg-[#FAF8F6] px-3.5 text-sm text-[#181615] placeholder:text-[#78716C] focus:bg-white focus:outline-none ${
              errors.fullName
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#D6CBC2] focus:border-[#D5BDAF]'
            }`}
          />
          {errors.fullName && (
            <p id="support-fullname-error" className="mt-1 text-xs font-medium text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="support-email"
            className="mb-1.5 block text-xs font-bold text-[#181615]"
          >
            E-mail <span className="text-[#6E5040]">*</span>
          </label>
          <input
            ref={emailRef}
            id="support-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'support-email-error' : undefined}
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
            placeholder="mariana@exemplo.pt"
            className={`h-11 w-full rounded-xl border bg-[#FAF8F6] px-3.5 text-sm text-[#181615] placeholder:text-[#78716C] focus:bg-white focus:outline-none ${
              errors.email
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#D6CBC2] focus:border-[#D5BDAF]'
            }`}
          />
          {errors.email && (
            <p id="support-email-error" className="mt-1 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="support-order"
          className="mb-1.5 block text-xs font-bold text-[#181615]"
        >
          N.º de encomenda (opcional)
        </label>
        <input
          id="support-order"
          name="orderNumber"
          type="text"
          value={values.orderNumber}
          onChange={(e) => handleFieldChange('orderNumber', e.target.value)}
          placeholder="Ex.: NV-PT-2026-4812"
          className="h-11 w-full rounded-xl border border-[#D6CBC2] bg-[#FAF8F6] px-3.5 text-sm text-[#181615] placeholder:text-[#78716C] focus:border-[#D5BDAF] focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="support-message"
          className="mb-1.5 block text-xs font-bold text-[#181615]"
        >
          Mensagem <span className="text-[#6E5040]">*</span>
        </label>
        <textarea
          ref={messageRef}
          id="support-message"
          name="message"
          rows={4}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'support-message-error' : undefined}
          value={values.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          onBlur={() => handleFieldBlur('message')}
          placeholder="Explique como podemos ajudar com a sua encomenda, envio, devolução ou garantia..."
          className={`w-full rounded-xl border bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#181615] placeholder:text-[#78716C] focus:bg-white focus:outline-none ${
            errors.message
              ? 'border-red-600 focus:border-red-600'
              : 'border-[#D6CBC2] focus:border-[#D5BDAF]'
          }`}
        />
        {errors.message && (
          <p id="support-message-error" className="mt-1 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#78716C]">
          Resposta garantida em menos de <strong className="text-[#181615]">24 h úteis</strong> ·
          suporte@nivora-pt.com
        </p>
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-5 py-3 text-sm font-bold text-[#181615] shadow-sm transition-colors hover:bg-[#C4A898]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Enviar mensagem</span>
        </button>
      </div>
    </form>
  );
};

export const InfoPage: React.FC<InfoPageProps> = ({ page }) => {
  const { navigate } = useRouter();
  const { scrollToId } = useLenis();
  const [activeSectionId, setActiveSectionId] = useState<string>(
    page.sections[0]?.id ?? ''
  );

  useEffect(() => {
    setActiveSectionId(page.sections[0]?.id ?? '');
  }, [page.slug, page.sections]);

  const relatedPages = page.relatedPaths
    .map((path) => getInfoPageByPath(path))
    .filter((item): item is InfoPageData => Boolean(item));

  return (
    <div className="bg-[#FAF8F6] text-[#181615]">
      <article className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Caminho de navegação"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#78716C]"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#181615] transition-colors hover:text-[#6E5040]"
          >
            <span aria-hidden="true">←</span>
            <span>Voltar à Nívora-PT</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{page.category}</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#181615]">{page.title}</span>
        </nav>

        {/* Editorial Header */}
        <Reveal>
          <header className="rounded-3xl border border-[#E6DED8] border-t-4 border-t-[#D5BDAF] bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DECBC0] bg-[#F3EBE6] px-3 py-1 text-xs font-bold text-[#181615]">
                {page.category === 'Apoio ao Cliente' ? (
                  <Headphones className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
                )}
                <span>{page.category}</span>
              </span>

              <span className="text-xs font-medium text-[#78716C]">{page.updatedAt}</span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#181615] sm:text-4xl lg:text-[2.5rem]">
              {page.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              {page.subtitle}
            </p>

            {/* Quick Highlights Strip */}
            <dl className="mt-6 grid gap-3 border-t border-[#E6DED8] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] px-4 py-3"
                >
                  <dt className="text-[11px] font-semibold tracking-wider text-[#78716C] uppercase">
                    {item.label}
                  </dt>
                  <dd className="font-display mt-0.5 text-sm font-bold text-[#181615]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </header>
        </Reveal>

        {/* External Action Banner (e.g. Livro de Reclamações Electrónico) */}
        {page.externalAction && (
          <Reveal delay={60}>
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-3xl border border-[#DECBC0] bg-[#F3EBE6] p-6 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#6E5040] uppercase">
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Acesso Oficial · Decreto-Lei n.º 74/2017</span>
                </div>
                <p className="text-sm font-medium text-[#181615]">
                  {page.externalAction.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={page.externalAction.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#181615] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#2A2624]"
                >
                  <span>{page.externalAction.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D5BDAF]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => navigate('/apoio-ao-cliente')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#C4A898] bg-white px-4 py-2.5 text-xs font-bold text-[#181615] transition-colors hover:bg-[#FAF8F6]"
                >
                  <span>Canal de resolução rápida</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        )}

        {/* 2-Column Editorial Layout */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Quick Index */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-3xl border border-[#E6DED8] bg-white p-5 sm:p-6">
              <h2 className="font-display text-xs font-bold tracking-wider text-[#78716C] uppercase">
                Índice rápido
              </h2>
              <nav aria-label="Índice da página" className="mt-3 space-y-1.5">
                {page.sections.map((section, idx) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => {
                        setActiveSectionId(section.id);
                        scrollToId(section.id, -110);
                      }}
                      className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-[#F3EBE6] font-bold text-[#181615]'
                          : 'font-medium text-[#57534E] hover:bg-[#FAF8F6] hover:text-[#181615]'
                      }`}
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#F3EBE6] text-[10px] font-bold text-[#6E5040] tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{section.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-5 rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#181615]">
                  <Mail className="h-3.5 w-3.5 text-[#6E5040]" aria-hidden="true" />
                  <span>Precisa de ajuda direta?</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  Equipa em Português Europeu (pt-PT) disponível de segunda a sexta-feira.
                </p>
                {page.slug !== 'apoio-ao-cliente' ? (
                  <button
                    type="button"
                    onClick={() => navigate('/apoio-ao-cliente')}
                    className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-3.5 py-2 text-xs font-bold text-[#181615] transition-colors hover:bg-[#C4A898]"
                  >
                    <span>Falar com Apoio ao Cliente</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => scrollToId('formulario-contacto', -110)}
                    className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#C4A898] bg-[#D5BDAF] px-3.5 py-2 text-xs font-bold text-[#181615] transition-colors hover:bg-[#C4A898]"
                  >
                    <span>Ir para o formulário</span>
                  </button>
                )}
              </div>
            </div>
          </aside>

          {/* Right Content Sections */}
          <div className="space-y-6 lg:col-span-8">
            {page.sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-3xl border border-[#E6DED8] bg-white p-6 sm:p-8"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F3EBE6] text-xs font-bold text-[#6E5040] tabular-nums">
                    {idx + 1}
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight text-[#181615] sm:text-2xl">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>
                      {paragraph.bold && (
                        <strong className="font-bold text-[#181615]">
                          {paragraph.bold}{' '}
                        </strong>
                      )}
                      {paragraph.text}
                    </p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 border-t border-[#E6DED8]/80 pt-4 text-sm leading-relaxed text-[#57534E]">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4A898]"
                        />
                        <span>
                          {bullet.bold && (
                            <strong className="font-bold text-[#181615]">
                              {bullet.bold}{' '}
                            </strong>
                          )}
                          {bullet.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div
                    className={`mt-5 rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm ${
                      section.callout.tone === 'trust'
                        ? 'border-[#15803D]/25 bg-[#ECFDF5] text-[#181615]'
                        : 'border-[#DECBC0] bg-[#F3EBE6]/70 text-[#181615]'
                    }`}
                  >
                    <p className="font-display font-bold text-[#181615]">
                      {section.callout.title}
                    </p>
                    <p className="mt-1 text-[#57534E]">{section.callout.body}</p>
                  </div>
                )}

                {page.hasContactForm && section.id === 'formulario-contacto' && (
                  <SupportContactForm />
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Related Links Footer Navigation */}
        {relatedPages.length > 0 && (
          <section
            aria-label="Páginas relacionadas"
            className="mt-12 rounded-3xl border border-[#E6DED8] bg-white p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#6E5040] uppercase">
                  Continuar a consultar
                </span>
                <h2 className="font-display mt-1 text-xl font-bold text-[#181615]">
                  Informação relacionada
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-bold text-[#6E5040] hover:text-[#181615]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Regressar à loja Nívora-PT</span>
              </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {relatedPages.map((rel) => (
                <button
                  key={rel.path}
                  type="button"
                  onClick={() => navigate(rel.path)}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E6DED8] bg-[#FAF8F6] p-4 text-left transition-colors hover:border-[#D5BDAF] hover:bg-[#F3EBE6]/70"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#F3EBE6] px-2.5 py-0.5 text-[10px] font-bold text-[#6E5040]">
                      {rel.category}
                    </span>
                    <h3 className="font-display mt-2 text-sm font-bold text-[#181615]">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#6E5040] group-hover:text-[#181615]">
                    <span>Consultar</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
