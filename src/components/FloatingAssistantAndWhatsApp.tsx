import React, { useEffect, useRef, useState } from 'react';
import {
  BUSINESS_INFO,
  HighlightCategoryId,
  MenuItem,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/menuData';
import { BusinessStatus } from '../utils/businessHours';
import {
  AssistantAction,
  MORE_QUICK_CHIPS,
  PRIMARY_QUICK_CHIPS,
  generateAssistantReply,
} from '../utils/assistantEngine';
import {
  ArrowUpRightIcon,
  BrandLogo,
  ConciergeChatIcon,
  FastDeliveryBagIcon,
  IFoodSmileIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  items?: MenuItem[];
  actions?: AssistantAction[];
}

interface FloatingAssistantAndWhatsAppProps {
  status: BusinessStatus;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelectCategory: (cat: HighlightCategoryId) => void;
  onAddToBag: (itemId: string) => void;
  bag: Record<string, number>;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Olá! Conheço todos os itens do cardápio completo e os horários ao vivo do Espetinho Vila Rica. Pergunte o que deseja ou escolha um atalho abaixo.',
};

export function FloatingAssistantAndWhatsApp({
  status,
  isOpen,
  onToggle,
  onClose,
  onSelectCategory,
  onAddToBag,
  bag,
}: FloatingAssistantAndWhatsAppProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (instant = false) => {
    const el = listRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: instant || prefersReduced ? 'auto' : 'smooth',
    });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom(messages.length === 1);
    } else {
      setIsMoreOpen(false);
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && isMoreOpen) {
      scrollToBottom(false);
    }
  }, [isMoreOpen, isOpen]);

  useEffect(() => {
    if (!isMoreOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        moreMenuRef.current &&
        event.target instanceof Node &&
        !moreMenuRef.current.contains(event.target)
      ) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMoreOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMoreOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = generateAssistantReply(trimmed);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply.text,
      items: reply.items,
      actions: reply.actions,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleCategoryJump = (categoryId: HighlightCategoryId) => {
    onSelectCategory(categoryId);
    onClose();
    const target = document.getElementById('destaques');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const floatingWhatsAppHref = buildWhatsAppUrl(
    'Olá, Espetinho Vila Rica! Vim pelo site oficial e gostaria de atendimento.',
  );

  const chipBtnClass =
    'w-full min-h-[32px] px-2.5 py-1.5 rounded-full flex items-center justify-center text-center text-[11px] font-medium leading-none whitespace-nowrap overflow-hidden box-border bg-white/95 dark:bg-[#1C1815] text-[#231A16] dark:text-[#F7F3ED] border border-[#E5D9CA] dark:border-[#362E28] hover:border-[#C41E24] dark:hover:border-[#B91C1C]/70 hover:text-[#C41E24] dark:hover:text-[#F87171] transition-colors duration-150 active:scale-[0.98] cursor-pointer';

  const formatChipLabel = (chip: string) =>
    chip === 'Pratos para 2 a 4 pessoas' ? 'Pratos p/ 2 a 4' : chip;

  return (
    <>
      {/* Compact Viewport-Safe Assistant Panel (z-[60], generous clearance below Header on laptops) */}
      <div
        role="dialog"
        aria-label="Atendente Vila Rica"
        aria-hidden={!isOpen}
        className={`fixed right-4 bottom-[calc(env(safe-area-inset-bottom,0px)+5.5rem)] w-[calc(100vw-2rem)] sm:w-[330px] lg:w-[340px] h-[min(390px,calc(100dvh-14rem))] max-h-[min(390px,calc(100dvh-14rem))] z-[60] bg-[#FAF8F5] dark:bg-[#1C1815] text-[#231A16] dark:text-[#F7F3ED] border border-[#EAE2D8] dark:border-[#2E2722] shadow-2xl rounded-2xl flex flex-col overflow-hidden origin-bottom-right transition-[opacity,transform] duration-250 ease-out ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
        }`}
      >
        {/* 1. Compact Fixed Header (shrink-0) */}
        <div className="bg-[#25201D] dark:bg-[#0D0B0A] text-white px-3.5 py-2.5 flex items-center justify-between gap-2.5 border-b border-white/10 dark:border-[#2E2722] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
              <BrandLogo
                loading="lazy"
                className="w-full h-full object-contain"
                alt="Espetinho Vila Rica"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display font-semibold text-sm leading-tight text-white truncate">
                Atendente Vila Rica
              </p>
              <p className="text-[11px] text-[#C6B9B0] leading-tight mt-0.5 truncate">
                {status.label} · {status.detail}
              </p>
            </div>
          </div>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors duration-150 cursor-pointer shrink-0"
            aria-label="Fechar Atendente Vila Rica"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="w-4 h-4" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* 2. Scrollable Messages Area + Inline Quick-Reply Options at Bottom of Conversation */}
        <div
          ref={listRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain chat-scrollbar bg-[#FAF8F5] dark:bg-[#161311] px-3 py-3 space-y-2.5"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[92%] px-3 py-2 text-[13px] leading-relaxed rounded-xl ${
                  msg.sender === 'user'
                    ? 'bg-[#C41E24] dark:bg-[#B91C1C] text-white'
                    : 'bg-white dark:bg-[#221D19] text-[#231A16] dark:text-[#F7F3ED] border border-[#EAE2D8] dark:border-[#2E2722] shadow-[0_2px_6px_rgba(28,22,18,0.04)]'
                }`}
              >
                <p>{msg.text}</p>

                {msg.items && msg.items.length > 0 && (
                  <ul className="mt-2 divide-y divide-[#F3ECE3] dark:divide-[#2E2722] border-t border-[#F3ECE3] dark:border-[#2E2722]">
                    {msg.items.map((item) => {
                      const qtyInBag = bag[item.id] ?? 0;
                      return (
                        <li
                          key={item.id}
                          className="py-2 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#231A16] dark:text-[#F7F3ED] leading-snug">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#5E544E] dark:text-[#C2B8AE] tabular-nums">
                              {item.price !== null ? formatBRL(item.price) : 'Consultar valor'}
                              {item.serves ? ` · ${item.serves}` : ''}
                            </p>
                          </div>

                          {item.price !== null && (
                            <button
                              type="button"
                              tabIndex={isOpen ? 0 : -1}
                              onClick={() => onAddToBag(item.id)}
                              className="min-h-[32px] px-2.5 py-1 text-[11px] font-semibold bg-[#FAF8F5] dark:bg-[#12100E] border border-[#EAE2D8] dark:border-[#362E28] text-[#231A16] dark:text-[#F7F3ED] rounded-lg hover:bg-[#C41E24] dark:hover:bg-[#B91C1C] hover:text-white hover:border-[#C41E24] dark:hover:border-[#B91C1C] transition-colors duration-150 active:scale-[0.98] shrink-0 cursor-pointer"
                              aria-label={`Adicionar ${item.name} à sacola`}
                            >
                              {qtyInBag > 0 ? `+1 (${qtyInBag})` : '+ Sacola'}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-[#F3ECE3] dark:border-[#2E2722] flex flex-wrap gap-1.5">
                    {msg.actions.map((action) => {
                      if (action.type === 'whatsapp' && action.href) {
                        return (
                          <a
                            key={action.label}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isOpen ? 0 : -1}
                            className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1E8E3E] text-white text-[11px] font-semibold rounded-lg hover:bg-[#177231] transition-colors duration-150"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>{action.label}</span>
                          </a>
                        );
                      }

                      if (action.type === 'delivery' && action.href) {
                        return (
                          <a
                            key={action.label}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isOpen ? 0 : -1}
                            className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#C41E24] dark:bg-[#B91C1C] text-white text-[11px] font-semibold rounded-lg hover:bg-[#A6171C] dark:hover:bg-[#991B1B] transition-colors duration-150"
                          >
                            <FastDeliveryBagIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>{action.label}</span>
                          </a>
                        );
                      }

                      if (action.type === 'ifood' && action.href) {
                        return (
                          <a
                            key={action.label}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isOpen ? 0 : -1}
                            className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-[#1C1815] text-[#231A16] dark:text-[#F7F3ED] border border-[#EAE2D8] dark:border-[#362E28] hover:border-[#EA1D2C]/60 text-[11px] font-semibold rounded-lg transition-colors duration-150"
                          >
                            <IFoodSmileIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>{action.label}</span>
                          </a>
                        );
                      }

                      if (action.type === 'link' && action.href) {
                        return (
                          <a
                            key={action.label}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isOpen ? 0 : -1}
                            className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F5] dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED] border border-[#EAE2D8] dark:border-[#362E28] text-[11px] font-semibold rounded-lg hover:border-[#25201D] dark:hover:border-[#C2B8AE] transition-colors duration-150"
                          >
                            <span>{action.label}</span>
                            <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        );
                      }

                      if (action.type === 'category' && action.categoryId) {
                        return (
                          <button
                            key={action.label}
                            type="button"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={() => handleCategoryJump(action.categoryId!)}
                            className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#25201D] dark:bg-[#12100E] dark:border dark:border-[#362E28] text-white text-[11px] font-semibold rounded-lg hover:bg-[#362F2B] dark:hover:bg-[#2E2722] transition-colors duration-150 cursor-pointer"
                          >
                            <span>{action.label}</span>
                          </button>
                        );
                      }

                      return null;
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Quick-Reply Options INSIDE Scrollable Messages Area (scrolls naturally with conversation) */}
          <div ref={moreMenuRef} className="w-full pt-1">
            <div className="grid grid-cols-2 gap-1.5 w-full pt-1">
              {PRIMARY_QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => {
                    setIsMoreOpen(false);
                    sendMessage(chip);
                  }}
                  className={chipBtnClass}
                >
                  {chip}
                </button>
              ))}

              {/* Symmetrical 4th slot: ••• toggle for extra options */}
              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => setIsMoreOpen((prev) => !prev)}
                aria-label="Mais opções"
                aria-expanded={isMoreOpen}
                className={`${chipBtnClass} ${
                  isMoreOpen
                    ? 'border-[#C41E24] dark:border-[#B91C1C] text-[#C41E24] dark:text-[#F87171]'
                    : ''
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </button>
            </div>

            {/* Expandable Extra Quick Options (2-column symmetrical grid, zero clipping) */}
            {isMoreOpen && (
              <div
                role="group"
                aria-label="Mais atalhos rápidos"
                className="grid grid-cols-2 gap-1.5 w-full pt-1.5"
              >
                {MORE_QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => {
                      setIsMoreOpen(false);
                      sendMessage(chip);
                    }}
                    title={chip}
                    className={chipBtnClass}
                  >
                    {formatChipLabel(chip)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 3. Compact Fixed Bottom Input Bar (shrink-0) */}
        <form
          onSubmit={handleSubmit}
          className="shrink-0 px-3 py-2 bg-white dark:bg-[#1C1815] border-t border-[#EAE2D8] dark:border-[#2E2722] flex items-center gap-2"
        >
          <label htmlFor="assistant-input" className="sr-only">
            Digite sua pergunta sobre pratos ou horários
          </label>
          <input
            id="assistant-input"
            type="text"
            tabIndex={isOpen ? 0 : -1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte sobre pratos ou horários..."
            className="flex-1 min-w-0 min-h-[38px] px-3 py-1.5 bg-[#FAF8F5] dark:bg-[#12100E] border border-[#EAE2D8] dark:border-[#2E2722] rounded-xl text-[16px] sm:text-[13px] text-[#231A16] dark:text-[#F7F3ED] placeholder:text-[#8A7E77] dark:placeholder:text-[#8F847A] focus:border-[#C41E24] dark:focus:border-[#B91C1C] focus:outline-none"
          />
          <button
            type="submit"
            tabIndex={isOpen ? 0 : -1}
            className="min-h-[38px] px-3.5 py-2 bg-[#C41E24] dark:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-[#A6171C] dark:hover:bg-[#991B1B] transition-colors duration-150 active:scale-[0.98] shrink-0 cursor-pointer"
          >
            Enviar
          </button>
        </form>
      </div>

      {/* Bottom-Right Vertical Floating Stack (z-40) */}
      <div className="fixed right-4 bottom-safe-float z-40 flex flex-col items-end gap-3">
        {/* Top Circular Button: Atendente Vila Rica (hidden cleanly while chat is open so zero overlap) */}
        <div
          className={`relative group flex items-center transition-[opacity,transform] duration-200 ${
            isOpen
              ? 'opacity-0 scale-90 pointer-events-none'
              : 'opacity-100 scale-100 pointer-events-auto'
          }`}
        >
          <span className="hidden md:inline-block mr-2.5 px-3 py-1.5 bg-[#25201D] dark:bg-[#1C1815] text-white border border-transparent dark:border-[#2E2722] text-xs font-medium rounded-lg shadow-md opacity-0 translate-x-1 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-[opacity,transform] duration-200 whitespace-nowrap">
            Atendente Vila Rica
          </span>

          <button
            type="button"
            tabIndex={isOpen ? -1 : 0}
            onClick={onToggle}
            className="w-14 h-14 rounded-full bg-[#25201D] dark:bg-[#1C1815] text-white border border-white/15 dark:border-[#362E28] shadow-lg inline-flex items-center justify-center hover:bg-[#C41E24] dark:hover:bg-[#B91C1C] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            aria-label="Abrir Atendente Vila Rica"
            aria-expanded={isOpen}
          >
            <ConciergeChatIcon className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Bottom Circular Button: Official WhatsApp (exact h-14 match with mobile Order Bag bar) */}
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366] animate-soft-pulse pointer-events-none"
          />
          <a
            href={floatingWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-14 h-14 rounded-full bg-[#1E8E3E] text-white shadow-lg inline-flex items-center justify-center hover:bg-[#177231] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            aria-label={`Pedir pelo WhatsApp ${BUSINESS_INFO.whatsappDisplay}`}
          >
            <WhatsAppIcon className="w-6 h-6" />
          </a>
        </div>
      </div>
    </>
  );
}
