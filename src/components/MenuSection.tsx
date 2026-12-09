import React, { useMemo } from 'react';
import {
  BUSINESS_INFO,
  HIGHLIGHT_CATEGORIES,
  HIGHLIGHT_ITEMS,
  HighlightCategoryId,
  HighlightItem,
  buildWhatsAppUrl,
  formatBRL,
  normalizeText,
} from '../data/menuData';
import {
  FastDeliveryBagIcon,
  IFoodSmileIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface MenuSectionProps {
  activeCategory: HighlightCategoryId;
  onSelectCategory: (cat: HighlightCategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  bag: Record<string, number>;
  onAddToBag: (itemId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
}

export function MenuSection({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  bag,
  onAddToBag,
  onUpdateQty,
}: MenuSectionProps) {
  const categoryCounts = useMemo(() => {
    const counts: Record<HighlightCategoryId, number> = {
      all: HIGHLIGHT_ITEMS.length,
      espetinhos: 0,
      'pratos-executivo': 0,
      arrumadinho: 0,
      petiscos: 0,
      bebidas: 0,
    };
    for (const item of HIGHLIGHT_ITEMS) {
      counts[item.categoryId] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = normalizeText(searchQuery);
    return HIGHLIGHT_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const cat = HIGHLIGHT_CATEGORIES.find((c) => c.id === item.categoryId);
      const searchable = normalizeText(
        `${item.name} ${item.description ?? ''} ${item.serves ?? ''} ${cat?.label ?? ''}`,
      );
      return q.split(' ').every((token) => searchable.includes(token));
    });
  }, [activeCategory, searchQuery]);

  const handleCategoryClick = (catId: HighlightCategoryId) => {
    onSelectCategory(catId);
    if (searchQuery) {
      onSearchChange('');
    }
  };

  const filterAnimKey = `${activeCategory}-${normalizeText(searchQuery)}`;

  return (
    <section
      id="destaques"
      aria-labelledby="destaques-heading"
      className="py-10 sm:py-14 bg-[#FAF8F5] dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Compact Heading */}
        <div className="reveal-item text-center max-w-xl mx-auto">
          <h2
            id="destaques-heading"
            className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#231A16] dark:text-[#F7F3ED] text-balance"
          >
            Destaques da Brasa
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-[#5E544E] dark:text-[#C2B8AE]">
            Escolha os favoritos para a sacola ou acesse o cardápio completo.
          </p>
        </div>

        {/* Unified Compact Search + Circular Wrapping Categories (ZERO horizontal scroll) */}
        <div className="reveal-item mt-6 max-w-3xl mx-auto">
          <div className="max-w-lg mx-auto">
            <label htmlFor="menu-search" className="sr-only">
              Buscar nos destaques por nome ou ingrediente
            </label>
            <div className="relative flex items-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-[#5E544E] dark:text-[#C2B8AE] absolute left-4 pointer-events-none"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar maminha, carne de sol, arrumadinho..."
                className="w-full min-h-[46px] pl-11 pr-10 py-2.5 bg-white dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-full text-[16px] text-[#231A16] dark:text-[#F7F3ED] placeholder:text-[#8A7E77] dark:placeholder:text-[#8F847A] focus:border-[#C41E24] dark:focus:border-[#B91C1C] focus:outline-none transition-colors duration-200 shadow-[0_2px_8px_rgba(28,22,18,0.04)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 w-9 h-9 inline-flex items-center justify-center text-[#5E544E] dark:text-[#C2B8AE] hover:text-[#231A16] dark:hover:text-[#F7F3ED] cursor-pointer"
                  aria-label="Limpar busca"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* 6 Circular/Rounded Categories Wrapping Cleanly Below Search */}
          <div
            role="tablist"
            aria-label="Categorias de destaques"
            className="mt-3 flex flex-wrap justify-center gap-2"
          >
            {HIGHLIGHT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-full border inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                    isSelected
                      ? 'bg-[#C41E24] dark:bg-[#B91C1C] text-white border-[#C41E24] dark:border-[#B91C1C] shadow-[0_4px_12px_rgba(196,30,36,0.2)]'
                      : 'bg-white dark:bg-[#1C1815] text-[#231A16] dark:text-[#F7F3ED] border-[#EAE2D8] dark:border-[#2E2722] hover:border-[#C41E24]/50 dark:hover:border-[#B91C1C]/50 hover:text-[#C41E24] dark:hover:text-[#F87171]'
                  }`}
                >
                  <span aria-hidden="true" className="text-sm sm:text-base leading-none">
                    {cat.emoji}
                  </span>
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] tabular-nums font-medium ${
                      isSelected ? 'text-white/85' : 'text-[#8A7E77] dark:text-[#9C9187]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="mt-7">
          {filteredItems.length === 0 ? (
            <div className="bg-white dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-2xl p-8 text-center max-w-lg mx-auto shadow-[0_2px_10px_rgba(28,22,18,0.05)]">
              <p className="font-display font-semibold text-xl text-[#231A16] dark:text-[#F7F3ED]">
                Nenhum destaque encontrado para &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#5E544E] dark:text-[#C2B8AE]">
                Veja todos os 52 itens no Delivery Próprio ou pergunte ao Atendente Vila Rica.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onSelectCategory('all');
                  }}
                  className="min-h-[44px] px-4 py-2 bg-[#25201D] dark:bg-[#12100E] dark:border dark:border-[#2E2722] text-white text-sm font-semibold rounded-xl hover:bg-[#362F2B] dark:hover:bg-[#26201C] transition-colors duration-200 active:scale-[0.98] cursor-pointer"
                >
                  Ver todos os destaques
                </button>
                <a
                  href={BUSINESS_INFO.deliveryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-[#C41E24] dark:bg-[#B91C1C] text-white text-sm font-semibold rounded-xl hover:bg-[#A6171C] dark:hover:bg-[#991B1B] transition-colors duration-200"
                >
                  <FastDeliveryBagIcon className="w-4 h-4 shrink-0" />
                  <span>Ver Cardápio Completo</span>
                </a>
              </div>
            </div>
          ) : (
            <div
              key={filterAnimKey}
              className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4"
            >
              {filteredItems.map((item, idx) => (
                <HighlightDishCard
                  key={item.id}
                  item={item}
                  index={idx}
                  bag={bag}
                  onAddToBag={onAddToBag}
                  onUpdateQty={onUpdateQty}
                />
              ))}
            </div>
          )}
        </div>

        {/* Calm Warm Sand / Dark Charcoal Full Menu Redirect Banner (ZERO overflow, icon inside button) */}
        <div
          id="cardapio-completo"
          className="reveal-item mt-10 sm:mt-12 bg-[#F3ECE3] dark:bg-[#1C1815] text-[#231A16] dark:text-[#F7F3ED] border border-[#E5D9CA] dark:border-[#2E2722] p-5 sm:p-8 rounded-2xl scroll-mt-24 shadow-[0_4px_18px_rgba(28,22,18,0.04)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-2 text-center lg:text-left">
              <h3 className="font-display font-bold text-2xl sm:text-[1.75rem] leading-tight text-[#231A16] dark:text-[#F7F3ED] text-balance">
                Quer ver todos os espetinhos, porções, bebidas e adicionais?
              </h3>
              <p className="text-sm sm:text-[15px] text-[#5E544E] dark:text-[#C2B8AE] leading-relaxed">
                Confira o cardápio completo no nosso Delivery Próprio, peça pelo iFood ou monte seu
                pedido direto pelo WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-6 w-full max-w-md mx-auto lg:ml-auto lg:mr-0 space-y-3">
              {/* Primary Delivery Próprio Button — Full Width, Zero Overflow, Icon Inside */}
              <a
                href={BUSINESS_INFO.deliveryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full min-h-[50px] px-5 py-3.5 rounded-xl bg-[#C41E24] dark:bg-[#B91C1C] hover:bg-[#A6171C] dark:hover:bg-[#991B1B] text-white text-sm sm:text-base font-semibold text-center leading-snug box-border overflow-hidden transition-[background-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_4px_14px_rgba(196,30,36,0.2)]"
              >
                <FastDeliveryBagIcon className="w-5 h-5 shrink-0" />
                <span>Ver Cardápio no Delivery Próprio</span>
              </a>

              {/* Secondary iFood + WhatsApp Side-by-Side Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.ifoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full min-h-[48px] px-3 py-2.5 rounded-xl bg-white dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED] border border-[#E5D9CA] dark:border-[#2E2722] hover:border-[#EA1D2C]/60 dark:hover:border-[#B91C1C]/60 text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-[border-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_2px_6px_rgba(28,22,18,0.04)]"
                >
                  <IFoodSmileIcon className="w-4 h-4 shrink-0" />
                  <span>Pedir no iFood</span>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Olá, Espetinho Vila Rica! Quero ver o cardápio completo e montar meu pedido.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full min-h-[48px] px-3 py-2.5 rounded-xl bg-white dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED] border border-[#E5D9CA] dark:border-[#2E2722] hover:border-[#1E8E3E]/60 dark:hover:border-emerald-500/50 text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-[border-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_2px_6px_rgba(28,22,18,0.04)]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#1E8E3E] dark:text-[#25D366] shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface HighlightDishCardProps {
  item: HighlightItem;
  index: number;
  bag: Record<string, number>;
  onAddToBag: (itemId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
}

function HighlightDishCard({
  item,
  index,
  bag,
  onAddToBag,
  onUpdateQty,
}: HighlightDishCardProps) {
  const qty = bag[item.id] ?? 0;
  const delayMs = Math.min(index * 30, 300);

  return (
    <article
      className="animate-card-in group bg-white dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] hover:border-[#C41E24]/45 dark:hover:border-[#B91C1C]/50 rounded-xl p-4 flex flex-col justify-between gap-3.5 shadow-[0_2px_10px_rgba(28,22,18,0.05)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(28,22,18,0.07)] dark:hover:shadow-[0_6px_18px_rgba(0,0,0,0.3)]"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="flex items-start gap-3.5">
        <div
          aria-hidden="true"
          className="w-12 h-12 rounded-xl bg-[#FAF8F5] dark:bg-[#12100E] border border-[#EAE2D8] dark:border-[#2E2722] group-hover:border-[#C41E24]/30 dark:group-hover:border-[#D97706]/40 flex items-center justify-center text-2xl shrink-0 transition-transform duration-200 ease-out group-hover:scale-105"
        >
          {item.emoji}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2.5">
            <h3 className="font-sans font-semibold text-[15px] sm:text-base text-[#231A16] dark:text-[#F7F3ED] leading-snug">
              {item.name}
            </h3>
            <span className="shrink-0 font-bold tabular-nums text-[15px] sm:text-base text-[#C41E24] dark:text-[#F87171] whitespace-nowrap">
              {item.priceDisplay ?? formatBRL(item.price)}
            </span>
          </div>

          {item.description && (
            <p className="mt-1 text-xs sm:text-[13px] text-[#5E544E] dark:text-[#C2B8AE] leading-snug line-clamp-2">
              {item.description}
            </p>
          )}

          {(item.serves || item.inStoreOnly) && (
            <p className="mt-1 text-xs font-medium text-[#7C5A3C] dark:text-[#E5A93B]">
              {item.serves && <span>Serve {item.serves}</span>}
              {item.serves && item.inStoreOnly && <span aria-hidden="true"> · </span>}
              {item.inStoreOnly && <span>Exclusivo loja física / mesa</span>}
            </p>
          )}
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#F3ECE3] dark:border-[#2E2722] flex items-center justify-between gap-2">
        {item.variants ? (
          <div className="w-full flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#7E736B] dark:text-[#9C9187]">Escolha para a sacola:</span>
            <div className="flex items-center gap-1.5">
              {item.variants.map((variant) => {
                const vQty = bag[variant.id] ?? 0;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => onAddToBag(variant.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer ${
                      vQty > 0
                        ? 'bg-[#C41E24] dark:bg-[#B91C1C] text-white border-[#C41E24] dark:border-[#B91C1C]'
                        : 'bg-[#FAF8F5] dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED] border-[#EAE2D8] dark:border-[#2E2722] hover:bg-[#C41E24] dark:hover:bg-[#B91C1C] hover:text-white hover:border-[#C41E24] dark:hover:border-[#B91C1C]'
                    }`}
                    aria-label={`Adicionar ${item.name} ${variant.label} à sacola`}
                  >
                    + {variant.label} {vQty > 0 ? `(${vQty})` : ''}
                  </button>
                );
              })}
            </div>
          </div>
        ) : qty === 0 ? (
          <>
            <span className="text-xs text-[#7E736B] dark:text-[#9C9187]">
              {item.inStoreOnly ? 'Consumo na mesa' : 'Pedido rápido no WhatsApp'}
            </span>
            <button
              type="button"
              onClick={() => onAddToBag(item.id)}
              className="min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold bg-[#FAF8F5] dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED] border border-[#EAE2D8] dark:border-[#2E2722] rounded-lg hover:bg-[#C41E24] dark:hover:bg-[#B91C1C] hover:text-white hover:border-[#C41E24] dark:hover:border-[#B91C1C] transition-colors duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={`Adicionar ${item.name} à sacola`}
            >
              + Adicionar
            </button>
          </>
        ) : (
          <>
            <span className="text-xs font-bold text-[#C41E24] dark:text-[#F87171] tabular-nums">
              {formatBRL(item.price * qty)}
            </span>
            <div
              className="inline-flex items-center border border-[#C41E24] dark:border-[#B91C1C] rounded-lg bg-[#FAF8F5] dark:bg-[#12100E] overflow-hidden"
              aria-label={`Quantidade de ${item.name}`}
            >
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, -1)}
                className="w-10 h-10 inline-flex items-center justify-center text-base font-semibold text-[#231A16] dark:text-[#F7F3ED] hover:bg-[#C41E24] dark:hover:bg-[#B91C1C] hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label={`Diminuir quantidade de ${item.name}`}
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-bold tabular-nums text-[#231A16] dark:text-[#F7F3ED]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, 1)}
                className="w-10 h-10 inline-flex items-center justify-center text-base font-semibold text-[#231A16] dark:text-[#F7F3ED] hover:bg-[#C41E24] dark:hover:bg-[#B91C1C] hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label={`Aumentar quantidade de ${item.name}`}
              >
                +
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
