import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteContent';

interface ContactSectionProps {
  prefilledSubject?: string;
  onClearPrefill?: () => void;
}

const SERVICE_OPTIONS = [
  'Site institucional',
  'Landing page',
  'Catálogo ou cardápio digital',
  'Reformulação de site',
  'Ainda estou definindo',
];

export function ContactSection({ prefilledSubject, onClearPrefill }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = buildWhatsAppUrl();
  const hasEmail = Boolean(SITE_CONFIG.contact.email.trim());

  useEffect(() => {
    if (prefilledSubject) {
      setMessage(
        `Olá! Gostaria de conversar sobre um projeto com referência visual semelhante ao conceito ${prefilledSubject}.`
      );
      setSubmittedSummary(null);
      onClearPrefill?.();
    }
  }, [prefilledSubject, onClearPrefill]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorText('Por favor, informe seu nome para prepararmos sua mensagem.');
      return;
    }

    if (!trimmedMessage) {
      setErrorText('Conte brevemente o que você precisa para o seu site.');
      return;
    }

    setErrorText('');

    const lines = [
      `Olá! Meu nome é ${trimmedName}.`,
      business.trim() ? `Negócio: ${business.trim()}.` : null,
      `Tipo de projeto: ${serviceType}.`,
      `Mensagem: ${trimmedMessage}`,
    ].filter(Boolean);

    const summary = lines.join('\n');
    setSubmittedSummary(summary);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const summaryWhatsAppUrl = submittedSummary
    ? buildWhatsAppUrl(submittedSummary)
    : null;

  return (
    <section
      id="contato"
      className="border-t border-line bg-ink py-20 text-canvas sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Coluna principal de contato */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-medium tracking-wide text-canvas/65 sm:text-[13px]">
              {SITE_CONFIG.contactSection.kicker}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.14] tracking-[-0.02em] text-canvas">
              {SITE_CONFIG.contactSection.headline}
            </h2>
            <p className="mt-5 max-w-[48ch] text-base leading-[1.72] text-canvas/80">
              {SITE_CONFIG.contactSection.text}
            </p>

            {/* Ação principal para WhatsApp */}
            <div className="mt-8">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-canvas px-6 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-surface-deep"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                  {SITE_CONFIG.contactSection.whatsappCta}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </a>
              ) : (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const input = document.getElementById('contato-nome');
                      input?.focus();
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-canvas px-6 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-surface-deep"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                    {SITE_CONFIG.contactSection.whatsappCta}
                  </button>
                  <p className="text-xs text-canvas/60">
                    Link direto do WhatsApp preparado para receber seu número no arquivo de configuração.
                  </p>
                </div>
              )}
            </div>

            {/* Informações de atendimento e e-mail */}
            <dl className="mt-10 divide-y divide-canvas/15 border-t border-canvas/15">
              {whatsappUrl && (
                <div className="flex items-start gap-3.5 py-4">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-canvas/65" strokeWidth={1.6} />
                  <div>
                    <dt className="text-xs text-canvas/60">WhatsApp</dt>
                    <dd className="mt-0.5 text-sm text-canvas">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-canvas/35 underline-offset-4 transition-colors hover:decoration-canvas"
                      >
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3.5 py-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-canvas/65" strokeWidth={1.6} />
                <div>
                  <dt className="text-xs text-canvas/60">E-mail profissional</dt>
                  <dd className="mt-0.5 text-sm text-canvas">
                    {hasEmail ? (
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="underline decoration-canvas/35 underline-offset-4 transition-colors hover:decoration-canvas"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    ) : (
                      <span className="text-canvas/85">
                        {SITE_CONFIG.contact.emailPlaceholderLabel}
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-canvas/65" strokeWidth={1.6} />
                <div>
                  <dt className="text-xs text-canvas/60">Região de atendimento</dt>
                  <dd className="mt-0.5 text-sm text-canvas/90">
                    {SITE_CONFIG.serviceArea}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-canvas/65" strokeWidth={1.6} />
                <div>
                  <dt className="text-xs text-canvas/60">Modalidade</dt>
                  <dd className="mt-0.5 text-sm text-canvas/90">
                    {SITE_CONFIG.remoteAvailability}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Formulário minimalista para estruturar o pedido de orçamento */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-canvas/15 bg-canvas/[0.04] p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-medium tracking-tight text-canvas">
                Conte sobre o seu projeto
              </h3>
              <p className="mt-1.5 text-sm text-canvas/70">
                Organize as informações iniciais para agilizar nossa conversa.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contato-nome"
                      className="mb-1.5 block text-xs font-medium text-canvas/85"
                    >
                      Seu nome *
                    </label>
                    <input
                      id="contato-nome"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorText) setErrorText('');
                      }}
                      placeholder="Como podemos chamar você?"
                      className="w-full rounded-md border border-canvas/20 bg-canvas/[0.05] px-3.5 py-2.5 text-sm text-canvas placeholder:text-canvas/40 transition-colors focus:border-canvas focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contato-negocio"
                      className="mb-1.5 block text-xs font-medium text-canvas/85"
                    >
                      Nome do negócio
                    </label>
                    <input
                      id="contato-negocio"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Ex.: Clínica, restaurante, loja"
                      className="w-full rounded-md border border-canvas/20 bg-canvas/[0.05] px-3.5 py-2.5 text-sm text-canvas placeholder:text-canvas/40 transition-colors focus:border-canvas focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contato-tipo"
                    className="mb-1.5 block text-xs font-medium text-canvas/85"
                  >
                    Tipo de projeto
                  </label>
                  <select
                    id="contato-tipo"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full rounded-md border border-canvas/20 bg-[#232321] px-3.5 py-2.5 text-sm text-canvas transition-colors focus:border-canvas focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#232321] text-canvas">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contato-mensagem"
                    className="mb-1.5 block text-xs font-medium text-canvas/85"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="contato-mensagem"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errorText) setErrorText('');
                    }}
                    placeholder="Conte brevemente sobre sua empresa e o que você imagina para o site."
                    className="w-full resize-none rounded-md border border-canvas/20 bg-canvas/[0.05] px-3.5 py-2.5 text-sm text-canvas placeholder:text-canvas/40 transition-colors focus:border-canvas focus:outline-none"
                  />
                </div>

                {errorText && (
                  <p role="alert" className="text-xs text-[#F3B5A0]">
                    {errorText}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-canvas px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-surface-deep"
                >
                  Preparar mensagem de orçamento
                </button>
              </form>

              {submittedSummary && (
                <div className="mt-5 rounded-lg border border-canvas/20 bg-canvas/[0.06] p-4">
                  <p className="text-xs font-medium text-canvas">
                    Mensagem pronta para envio
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-canvas/80">
                    {submittedSummary}
                  </pre>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    {summaryWhatsAppUrl && (
                      <a
                        href={summaryWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-canvas px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-deep"
                      >
                        <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
                        Enviar pelo WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-canvas/25 px-4 py-2 text-xs font-medium text-canvas transition-colors hover:bg-canvas/10"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                          Mensagem copiada
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                          Copiar mensagem
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
