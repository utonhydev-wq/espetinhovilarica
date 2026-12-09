import React, { useMemo, useState } from 'react';
import {
  BUSINESS_INFO,
  MENU_ITEMS,
  MenuItem,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/menuData';
import { BagIcon, WhatsAppIcon } from './BrandIcons';

interface OrderBagProps {
  bag: Record<string, number>;
  bagPulseKey: number;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearBag: () => void;
}

type FulfillmentType = 'Delivery' | 'Retirada no local';

export function OrderBag({
  bag,
  bagPulseKey,
  isOpen,
  onOpen,
  onClose,
  onUpdateQty,
  onClearBag,
}: OrderBagProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('Delivery');
  const [paymentNote, setPaymentNote] = useState('');
  const [extraNote, setExtraNote] = useState('');

  const bagItems = useMemo(() => {
    const list: Array<{ item: MenuItem; qty: number; lineTotal: number }> = [];
    for (const [id, qty] of Object.entries(bag)) {
      if (qty <= 0) continue;
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (item && item.price !== null) {
        list.push({ item, qty, lineTotal: item.price * qty });
      }
    }
    return list;
  }, [bag]);

  const totalCount = useMemo(
    () => bagItems.reduce((acc, entry) => acc + entry.qty, 0),
    [bagItems],
  );

  const subtotal = useMemo(
    () => bagItems.reduce((acc, entry) => acc + entry.lineTotal, 0),
    [bagItems],
  );

  const whatsappCheckoutUrl = useMemo(() => {
    const lines: string[] = [
      `Olá, ${BUSINESS_INFO.name}! Gostaria de fazer o seguinte pedido:`,
      '',
      ...bagItems.map(
        ({ item, qty, lineTotal }) =>
          `${qty}x ${item.name} — ${formatBRL(lineTotal)}`,
      ),
      '',
      `Subtotal dos itens: ${formatBRL(subtotal)}`,
      `Modalidade: ${fulfillment}`,
      `Forma de pagamento: ${paymentNote.trim() || '(a informar)'}`,
    ];

    if (extraNote.trim()) {
      lines.push(`Observações / Endereço: ${extraNote.trim()}`);
    } else if (fulfillment === 'Delivery') {
      lines.push('Endereço para entrega: (vou informar aqui)');
    }

    return buildWhatsAppUrl(lines.join('\n'));
  }, [bagItems, subtotal, fulfillment, paymentNote, extraNote]);

  const showFloatingBar = totalCount > 0 && !isOpen;

  return (
    <>
      {/* Floating Bottom Order Bar (z-40) — aligned with WhatsApp button on mobile, centered on desktop */}
      <div
        aria-hidden={!showFloatingBar}
        className={`fixed bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] left-3 right-[5.25rem] h-14 flex items-center justify-between gap-2 px-3 rounded-full bg-[#25201D] dark:bg-[#1C1815] text-white border border-white/12 dark:border-[#362E28] shadow-lg z-40 md:left-1/2 md:-translate-x-1/2 md:right-auto md:bottom-5 md:w-auto md:min-w-[340px] md:max-w-[440px] md:h-auto md:px-3.5 md:py-2 md:gap-4 transition-[opacity,transform] duration-250 ease-out ${
          showFloatingBar
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          type="button"
          tabIndex={showFloatingBar ? 0 : -1}
          onClick={onOpen}
          className="flex items-center gap-2 sm:gap-2.5 text-left min-h-[44px] min-w-0 flex-1 cursor-pointer"
          aria-label="Abrir resumo da sacola"
        >
          <span className="relative w-9 h-9 bg-white/10 rounded-full flex items-center justify-center shrink-0 text-[#E5A93B]">
            <BagIcon className="w-4 h-4" />
            <span
              key={bagPulseKey}
              className="animate-bag-pop absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C41E24] dark:bg-[#B91C1C] text-white text-[10px] font-bold tabular-nums flex items-center justify-center"
            >
              {totalCount}
            </span>
          </span>
          <div className="min-w-0">
            <p className="text-[11px] text-[#D5C9C1] dark:text-[#C2B8AE] leading-tight truncate">
              {totalCount} {totalCount === 1 ? 'item' : 'itens'}
              <span className="hidden sm:inline"> na sacola</span>
            </p>
            <p className="tabular-nums text-sm md:text-base font-bold text-white leading-tight whitespace-nowrap">
              {formatBRL(subtotal)}
            </p>
          </div>
        </button>

        <button
          type="button"
          tabIndex={showFloatingBar ? 0 : -1}
          onClick={onOpen}
          className="min-h-[38px] md:min-h-[40px] px-3.5 py-2 bg-[#C41E24] dark:bg-[#B91C1C] text-white text-xs md:text-sm font-semibold rounded-full hover:bg-[#A6171C] dark:hover:bg-[#991B1B] transition-colors duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Finalizar
        </button>
      </div>

      {/* Smooth Slide-Over Order Drawer + Backdrop (z-[70], always above everything) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-labelledby="drawer-bag-title"
        className={`fixed inset-0 z-[70] flex justify-end transition-opacity duration-250 ease-out ${
          isOpen
            ? 'opacity-100 pointer-events-auto bg-black/55 dark:bg-black/70'
            : 'opacity-0 pointer-events-none bg-black/0'
        }`}
      >
        <div className="flex-1" onClick={onClose} aria-hidden="true" />

        <div
          className={`w-full max-w-md bg-[#FAF8F5] dark:bg-[#161311] text-[#231A16] dark:text-[#F7F3ED] h-full flex flex-col border-l border-[#EAE2D8] dark:border-[#2E2722] shadow-2xl transition-transform duration-300 ease-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="bg-[#25201D] dark:bg-[#0D0B0A] text-white px-5 py-4 flex items-center justify-between border-b border-white/10 dark:border-[#2E2722] pt-safe-top shrink-0">
            <div>
              <h2 id="drawer-bag-title" className="font-display font-bold text-xl">
                Sua Sacola
              </h2>
              <p className="text-xs text-[#C6B9B0]">Envio organizado direto para o WhatsApp</p>
            </div>
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={onClose}
              className="w-11 h-11 inline-flex items-center justify-center text-white border border-white/15 rounded-lg hover:border-white/40 cursor-pointer"
              aria-label="Fechar sacola"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-5 h-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 space-y-5">
            {bagItems.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <p className="font-display font-semibold text-lg text-[#231A16] dark:text-[#F7F3ED]">
                  Sua sacola está vazia
                </p>
                <p className="text-sm text-[#5E544E] dark:text-[#C2B8AE]">
                  Adicione espetinhos, pratos ou bebidas nos destaques para montar seu pedido.
                </p>
                <button
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={onClose}
                  className="min-h-[44px] px-5 py-2.5 bg-[#C41E24] dark:bg-[#B91C1C] text-white text-sm font-semibold rounded-xl cursor-pointer"
                >
                  Voltar aos destaques
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#5E544E] dark:text-[#C2B8AE]">
                      Itens ({totalCount})
                    </span>
                    <button
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={onClearBag}
                      className="text-xs font-semibold text-[#C41E24] dark:text-[#F87171] hover:underline cursor-pointer py-1"
                    >
                      Limpar sacola
                    </button>
                  </div>

                  <ul className="divide-y divide-[#EAE2D8] dark:divide-[#2E2722] bg-white dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-xl overflow-hidden">
                    {bagItems.map(({ item, qty, lineTotal }) => (
                      <li key={item.id} className="p-3.5 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#231A16] dark:text-[#F7F3ED] leading-snug">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#5E544E] dark:text-[#C2B8AE] tabular-nums mt-0.5">
                            {formatBRL(item.price!)} un. ·{' '}
                            <span className="font-bold text-[#C41E24] dark:text-[#F87171]">
                              {formatBRL(lineTotal)}
                            </span>
                          </p>
                        </div>

                        <div className="inline-flex items-center border border-[#EAE2D8] dark:border-[#2E2722] rounded-lg shrink-0 overflow-hidden bg-transparent dark:bg-[#12100E]">
                          <button
                            type="button"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-10 h-10 inline-flex items-center justify-center text-sm font-semibold hover:bg-[#FAF8F5] dark:hover:bg-[#221D19] cursor-pointer"
                            aria-label={`Remover um ${item.name}`}
                          >
                            −
                          </button>
                          <span className="w-7 text-center text-sm font-bold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-10 h-10 inline-flex items-center justify-center text-sm font-semibold hover:bg-[#FAF8F5] dark:hover:bg-[#221D19] cursor-pointer"
                            aria-label={`Adicionar um ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Fulfillment Choice */}
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-[#5E544E] dark:text-[#C2B8AE]">
                    Modalidade do pedido
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Delivery', 'Retirada no local'] as FulfillmentType[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setFulfillment(mode)}
                        className={`min-h-[44px] px-3 py-2 text-sm font-semibold rounded-xl border transition-colors duration-150 cursor-pointer ${
                          fulfillment === mode
                            ? 'bg-[#C41E24] dark:bg-[#B91C1C] text-white border-[#C41E24] dark:border-[#B91C1C]'
                            : 'bg-white dark:bg-[#1C1815] text-[#231A16] dark:text-[#F7F3ED] border-[#EAE2D8] dark:border-[#2E2722] hover:border-[#C41E24] dark:hover:border-[#B91C1C]/60'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Notes (16px font prevents iOS Safari zoom) */}
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="bag-payment"
                      className="block text-xs font-semibold text-[#5E544E] dark:text-[#C2B8AE] mb-1.5"
                    >
                      Forma de pagamento (opcional)
                    </label>
                    <input
                      id="bag-payment"
                      type="text"
                      tabIndex={isOpen ? 0 : -1}
                      value={paymentNote}
                      onChange={(e) => setPaymentNote(e.target.value)}
                      placeholder="Ex.: Pix, cartão ou dinheiro"
                      className="w-full min-h-[44px] px-3.5 py-2 bg-white dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-xl text-[16px] text-[#231A16] dark:text-[#F7F3ED] placeholder:text-[#8A7E77] dark:placeholder:text-[#8F847A] focus:border-[#C41E24] dark:focus:border-[#B91C1C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bag-notes"
                      className="block text-xs font-semibold text-[#5E544E] dark:text-[#C2B8AE] mb-1.5"
                    >
                      {fulfillment === 'Delivery'
                        ? 'Endereço / observações (opcional)'
                        : 'Observações para preparo (opcional)'}
                    </label>
                    <textarea
                      id="bag-notes"
                      rows={2}
                      tabIndex={isOpen ? 0 : -1}
                      value={extraNote}
                      onChange={(e) => setExtraNote(e.target.value)}
                      placeholder={
                        fulfillment === 'Delivery'
                          ? 'Rua, número, bairro, ponto da carne...'
                          : 'Ex.: macaxeira ou cuscuz, ponto da carne...'
                      }
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-xl text-[16px] text-[#231A16] dark:text-[#F7F3ED] placeholder:text-[#8A7E77] dark:placeholder:text-[#8F847A] focus:border-[#C41E24] dark:focus:border-[#B91C1C] focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Drawer Footer */}
          {bagItems.length > 0 && (
            <div className="bg-white dark:bg-[#1C1815] border-t border-[#EAE2D8] dark:border-[#2E2722] px-5 py-4 space-y-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] shrink-0">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#5E544E] dark:text-[#C2B8AE]">Subtotal dos itens</span>
                <span className="font-display font-bold text-2xl tabular-nums text-[#231A16] dark:text-[#F7F3ED]">
                  {formatBRL(subtotal)}
                </span>
              </div>
              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? 0 : -1}
                className="min-h-[48px] w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#1E8E3E] text-white font-semibold text-sm sm:text-base rounded-xl hover:bg-[#177231] transition-colors duration-200 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Finalizar pedido no WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
