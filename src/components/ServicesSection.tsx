import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  LayoutTemplate,
  MessageCircle,
  Minus,
  Plus,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { SITE_CONFIG, type ServiceItem } from '../data/siteContent';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const props = { className: 'h-5 w-5 text-accent', strokeWidth: 1.5 };
  switch (name) {
    case 'utensils':
      return <UtensilsCrossed {...props} />;
    case 'store':
      return <Store {...props} />;
    case 'layout':
      return <LayoutTemplate {...props} />;
  }
}

type DemoCategory = 'lanches' | 'combos' | 'bebidas';

interface DemoMenuItem {
  id: string;
  category: DemoCategory;
  name: string;
  detail: string;
  price: number;
}

const DEMO_CATEGORIES: { key: DemoCategory; label: string }[] = [
  { key: 'lanches', label: 'Lanches' },
  { key: 'combos', label: 'Combos' },
  { key: 'bebidas', label: 'Bebidas' },
];

const DEMO_MENU_ITEMS: DemoMenuItem[] = [
  {
    id: 'classic-burger',
    category: 'lanches',
    name: 'Burger da Casa',
    detail: 'Pão brioche, blend artesanal, queijo e molho',
    price: 28,
  },
  {
    id: 'bacon-melt',
    category: 'lanches',
    name: 'Bacon Melt',
    detail: 'Cheddar cremoso, bacon crocante e cebola',
    price: 32,
  },
  {
    id: 'frango-crispy',
    category: 'lanches',
    name: 'Frango Crocante',
    detail: 'Peito empanado, salada fresca e maionese',
    price: 26,
  },
  {
    id: 'combo-classico',
    category: 'combos',
    name: 'Combo Clássico',
    detail: 'Burger da Casa + batata rústica + bebida',
    price: 42,
  },
  {
    id: 'combo-duplo',
    category: 'combos',
    name: 'Combo para Dois',
    detail: '2 lanches à escolha + porção grande',
    price: 76,
  },
  {
    id: 'suco-natural',
    category: 'bebidas',
    name: 'Suco Natural 400ml',
    detail: 'Laranja, limão ou frutas vermelhas',
    price: 11,
  },
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata',
    detail: '350ml · gelado',
    price: 7,
  },
];

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/**
 * Prévia interativa ilustrativa em português demonstrando a experiência
 * real de navegação, adicionais/combos e carrinho direto para WhatsApp no celular.
 */
function DigitalMenuPreview() {
  const [category, setCategory] = useState<DemoCategory>('lanches');
  const [cart, setCart] = useState<Record<string, number>>({ 'classic-burger': 1 });
  const [showOrderHint, setShowOrderHint] = useState(false);

  const visibleItems = DEMO_MENU_ITEMS.filter((item) => item.category === category);

  const { itemCount, total } = useMemo(() => {
    let count = 0;
    let sum = 0;
    for (const item of DEMO_MENU_ITEMS) {
      const qty = cart[item.id] ?? 0;
      count += qty;
      sum += qty * item.price;
    }
    return { itemCount: count, total: sum };
  }, [cart]);

  const updateQty = (id: string, delta: number) => {
    setShowOrderHint(false);
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[id] ?? 0) + delta);
      if (nextQty === 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center rounded-lg bg-surface p-6 sm:p-8 lg:p-10">
      {/* Moldura minimalista de celular */}
      <div className="w-full max-w-[300px] overflow-hidden rounded-[26px] border-[6px] border-ink bg-canvas shadow-lg">
        {/* Topo discreto do aparelho */}
        <div className="flex items-center justify-between border-b border-line bg-surface-elevated px-4 pb-3 pt-3.5">
          <div>
            <p className="font-serif text-[15px] font-medium leading-tight text-ink">
              Brava Burguer
            </p>
            <p className="mt-0.5 text-[10px] text-muted">Exemplo ilustrativo · Cardápio</p>
          </div>
          <span className="text-[10px] font-medium text-accent">Aberto</span>
        </div>

        {/* Categorias interativas */}
        <div
          role="tablist"
          aria-label="Categorias da prévia de cardápio"
          className="grid grid-cols-3 border-b border-line bg-surface/70 p-1"
        >
          {DEMO_CATEGORIES.map((tab) => {
            const active = category === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.key)}
                className={`rounded-md py-1.5 text-[11px] font-medium transition-colors duration-150 ${
                  active
                    ? 'bg-canvas text-ink shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Lista de produtos */}
        <div className="min-h-[218px] divide-y divide-line bg-surface-elevated px-3.5 py-1">
          {visibleItems.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-ink">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-muted">
                    {item.detail}
                  </p>
                  <p className="mt-1.5 text-[11.5px] font-semibold tabular-nums text-ink">
                    {formatBRL(item.price)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1 pt-0.5">
                  {qty > 0 ? (
                    <div className="flex items-center gap-1 rounded-md border border-line bg-surface p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Remover ${item.name}`}
                        className="flex h-6 w-6 items-center justify-center rounded text-ink transition-colors hover:bg-canvas"
                      >
                        <Minus className="h-3 w-3" strokeWidth={1.8} />
                      </button>
                      <span className="min-w-[16px] text-center text-[11px] font-semibold tabular-nums text-ink">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label={`Adicionar mais ${item.name}`}
                        className="flex h-6 w-6 items-center justify-center rounded text-ink transition-colors hover:bg-canvas"
                      >
                        <Plus className="h-3 w-3" strokeWidth={1.8} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      aria-label={`Adicionar ${item.name}`}
                      className="inline-flex h-7 items-center gap-1 rounded-md border border-line-strong px-2 text-[10.5px] font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
                    >
                      <Plus className="h-3 w-3" strokeWidth={1.8} />
                      Adicionar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Barra inferior de pedido */}
        <div className="border-t border-line bg-canvas p-3">
          <button
            type="button"
            onClick={() => setShowOrderHint((prev) => !prev)}
            disabled={itemCount === 0}
            className="flex w-full items-center justify-between gap-2 rounded-lg bg-accent px-3.5 py-2.5 text-[11px] font-medium text-canvas transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-line-strong disabled:text-muted"
          >
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
              {itemCount === 0
                ? 'Adicione itens'
                : `Enviar pedido (${itemCount})`}
            </span>
            <span className="tabular-nums whitespace-nowrap">
              {formatBRL(total)}
            </span>
          </button>

          {showOrderHint && itemCount > 0 && (
            <p className="mt-2 text-center text-[10px] leading-snug text-muted">
              No site final, este botão abre o pedido pronto direto no WhatsApp da loja.
            </p>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted">
        Prévia interativa ilustrativa — experimente trocar de categoria ou adicionar itens.
      </p>
    </div>
  );
}

export function ServicesSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const featuredService = SITE_CONFIG.services.find((service) => service.featured);
  const secondaryServices = SITE_CONFIG.services.filter((service) => !service.featured);

  return (
    <section
      id="servicos"
      className="border-t border-line bg-surface/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="max-w-[660px]">
          <p className="mb-4 text-xs font-medium tracking-wide text-accent sm:text-[13px]">
            {SITE_CONFIG.servicesSection.kicker}
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-ink">
            {SITE_CONFIG.servicesSection.headline}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
            {SITE_CONFIG.servicesSection.subtitle}
          </p>
        </div>

        {/* Destaque principal: 01. Cardápios digitais */}
        {featuredService && (
          <article className="mt-14 overflow-hidden rounded-xl border border-line-strong bg-surface-elevated">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Conteúdo principal */}
              <div className="flex flex-col p-7 sm:p-9 lg:col-span-7 lg:p-11">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-accent sm:text-[13px]">
                    <span className="tabular-nums">{featuredService.number}.</span>
                    <span aria-hidden="true" className="mx-2 text-line-strong">·</span>
                    <span>Principal serviço</span>
                  </p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                    <ServiceIcon name={featuredService.iconName} />
                  </div>
                </div>

                <h3 className="mt-6 font-serif text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium leading-[1.16] tracking-[-0.015em] text-ink">
                  {featuredService.title}
                </h3>

                <p className="mt-4 max-w-[58ch] text-base leading-[1.7] text-ink-secondary">
                  {featuredService.description}
                </p>

                {featuredService.valueNote && (
                  <p className="mt-3 max-w-[58ch] text-sm leading-[1.7] text-muted">
                    {featuredService.valueNote}
                  </p>
                )}

                <div className="mt-8 border-t border-line pt-6">
                  <p className="text-xs font-medium text-muted">
                    {featuredService.featuresTitle}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    {featuredService.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-snug text-ink-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={1.8}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-8">
                  <a
                    href="#contato"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-medium text-canvas whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-accent"
                  >
                    Quero um cardápio digital
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                  </a>
                </div>
              </div>

              {/* Prévia interativa do cardápio digital no celular */}
              <div className="border-t border-line lg:col-span-5 lg:border-l lg:border-t-0">
                <DigitalMenuPreview />
              </div>
            </div>
          </article>
        )}

        {/* Serviços complementares: 02 e 03 */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {secondaryServices.map((service) => {
            const hasImageError = Boolean(failedImages[service.id]);
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface-elevated transition-colors duration-200 hover:border-line-strong"
              >
                {/* Imagem editorial coerente com a categoria */}
                {service.imageUrl && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-line bg-surface">
                    {!hasImageError ? (
                      <img
                        src={service.imageUrl}
                        alt={service.imageAlt ?? service.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-surface">
                        <ServiceIcon name={service.iconName} />
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium tabular-nums text-muted">
                      {service.number}.
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface">
                      <ServiceIcon name={service.iconName} />
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium leading-[1.22] tracking-tight text-ink">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                    {service.description}
                  </p>

                  {service.segments && service.segments.length > 0 && (
                    <div className="mt-5 border-t border-line pt-4">
                      {service.segmentsLabel && (
                        <p className="text-xs font-medium text-muted">
                          {service.segmentsLabel}
                        </p>
                      )}
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {service.segments.join(' · ')}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 border-t border-line pt-5">
                    <p className="text-xs font-medium text-muted">
                      {service.featuresTitle}
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-snug text-ink-secondary"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            strokeWidth={1.8}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-7">
                    <div className="border-t border-line pt-4">
                      <a
                        href="#contato"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-accent"
                      >
                        Solicitar orçamento
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.7}
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
