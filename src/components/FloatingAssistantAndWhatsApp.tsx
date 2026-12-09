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

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
    if (!isOpen) {
      setIsMoreOpen(false);
    }
  }, [messages, isOpen]);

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

  return (
    <>
      {/* Viewport-Safe Assistant Panel (z-50, never cut off at top, single internal scrollbar) */}
      <div
        role="dialog"
        aria-label="Atendente Vila Rica"
        aria-hidden={!isOpen}
        className={`fixed right-4 bottom-[calc(env(safe-area-inset-bottom,0px)+5.5rem)] w-[min(380px,calc(100vw-2rem))] h-[min(520px,calc(100dvh-7.5rem))] max-h-[calc(100dvh-7.5rem)] z-50 bg-[#FAF8F5] text-[#231A16] border border-[#EAE2D8] shadow-2xl rounded-2xl flex flex-col overflow-hidden origin-bottom-right transition-[opacity,transform] duration-250 ease-out ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
        }`}
      >
        {/* 1. Fixed Header (shrink-0 — always 100% visible) */}
        <div className="bg-[#25201D] text-white px-4 py-3 flex items-center justify-between gap-3 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
              <BrandLogo
                loading="lazy"
                className="w-full h-full object-contain"
                alt="Espetinho Vila Rica"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-base leading-tight text-white truncate">
                Atendente Vila Rica
              </p>
              <p className="text-xs text-[#C6B9B0] leading-tight mt-0.5 truncate">
                {status.label} · {status.detail}
              </p>
            </div>
          </div>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={onClose}
            className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors duration-150 cursor-pointer shrink-0"
            aria-label="Fechar Atendente Vila Rica"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="w-5 h-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* 2. Single Scrollable Messages Area (flex-1 min-h-0 overflow-y-auto) */}
        <div
          ref={listRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-3.5 space-y-3"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[92%] px-3.5 py-2.5 text-sm leading-relaxed rounded-xl ${
                  msg.sender === 'user'
                    ? 'bg-[#C41E24] text-white'
                    : 'bg-white text-[#231A16] border border-[#EAE2D8] shadow-[0_2px_6px_rgba(28,22,18,0.04)]'
                }`}
              >
                <p>{msg.text}</p>

                {msg.items && msg.items.length > 0 && (
                  <ul className="mt-2.5 divide-y divide-[#F3ECE3] border-t border-[#F3ECE3]">
                    {msg.items.map((item) => {
                      const qtyInBag = bag[item.id] ?? 0;
                      return (
                        <li
                          key={item.id}
                          className="py-2 flex items-center justify-between gap-2.5"
                        >
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[#231A16] leading-snug">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#5E544E] tabular-nums">
                              {item.price !== null ? formatBRL(item.price) : 'Consultar valor'}
                              {item.serves ? ` · ${item.serves}` : ''}
                            </p>
                          </div>

                          {item.price !== null && (
                            <button
                              type="button"
                              tabIndex={isOpen ? 0 : -1}
                              onClick={() => onAddToBag(item.id)}
                              className="min-h-[36px] px-2.5 py-1 text-xs font-semibold bg-[#FAF8F5] border border-[#EAE2D8] text-[#231A16] rounded-lg hover:bg-[#C41E24] hover:text-white hover:border-[#C41E24] transition-colors duration-150 active:scale-[0.98] shrink-0 cursor-pointer"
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
                  <div className="mt-2.5 pt-2.5 border-t border-[#F3ECE3] flex flex-wrap gap-1.5">
                    {msg.actions.map((action) => {
                      if (action.type === 'whatsapp' && action.href) {
                        return (
                          <a
                            key={action.label}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isOpen ? 0 : -1}
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1E8E3E] text-white text-xs font-semibold rounded-lg hover:bg-[#177231] transition-colors duration-150"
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
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C41E24] text-white text-xs font-semibold rounded-lg hover:bg-[#A6171C] transition-colors duration-150"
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
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#231A16] border border-[#EAE2D8] hover:border-[#EA1D2C]/60 text-xs font-semibold rounded-lg transition-colors duration-150"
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
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5] text-[#231A16] border border-[#EAE2D8] text-xs font-semibold rounded-lg hover:border-[#25201D] transition-colors duration-150"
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
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25201D] text-white text-xs font-semibold rounded-lg hover:bg-[#362F2B] transition-colors duration-150 cursor-pointer"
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
        </div>

        {/* 3. Fixed Footer (shrink-0): Transparent 3-Chip Bar + Overflow Popover + 16px Input */}
        <div className="shrink-0">
          {/* Transparent Quick-Reply Chips Area (3 primary + ••• popover) */}
          <div
            ref={moreMenuRef}
            className="px-3 pt-2 pb-1 bg-transparent border-0 flex items-center flex-wrap gap-1.5 relative"
          >
            {PRIMARY_QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => {
                  setIsMoreOpen(false);
                  sendMessage(chip);
                }}
                className="min-h-[34px] px-2.5 py-1 text-[11px] sm:text-xs font-semibold bg-white/90 text-[#231A16] border border-[#E5D9CA] rounded-full hover:border-[#C41E24] hover:text-[#C41E24] transition-colors duration-150 active:scale-[0.98] leading-snug cursor-pointer"
              >
                {chip}
              </button>
            ))}

            {/* Three-Dots Overflow Trigger */}
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setIsMoreOpen((prev) => !prev)}
              aria-label="Mais opções"
              aria-expanded={isMoreOpen}
              aria-haspopup="menu"
              className={`min-h-[34px] min-w-[38px] px-2.5 inline-flex items-center justify-center rounded-full bg-white/90 border transition-colors duration-150 active:scale-[0.98] cursor-pointer ${
                isMoreOpen
                  ? 'border-[#C41E24] text-[#C41E24]'
                  : 'border-[#E5D9CA] text-[#231A16] hover:border-[#C41E24] hover:text-[#C41E24]'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </button>

            {/* Floating Popover Above the Bar */}
            <div
              role="menu"
              aria-label="Mais atalhos rápidos"
              aria-hidden={!isMoreOpen}
              className={`absolute bottom-full right-3 mb-2 w-56 rounded-xl bg-white border border-[#EAE2D8] shadow-xl p-1.5 z-20 origin-bottom-right transition-[opacity,transform] duration-200 ease-out ${
                isMoreOpen
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-2 pointer-events-none'
              }`}
            >
              {MORE_QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  role="menuitem"
                  tabIndex={isOpen && isMoreOpen ? 0 : -1}
                  onClick={() => {
                    setIsMoreOpen(false);
                    sendMessage(chip);
                  }}
                  className="w-full text-left min-h-[38px] px-3 py-2 text-xs font-semibold text-[#231A16] rounded-lg hover:bg-[#FAF8F5] hover:text-[#C41E24] transition-colors duration-150 cursor-pointer flex items-center justify-between gap-2"
                >
                  <span>{chip}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 16px Text Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-[#EAE2D8] flex items-center gap-2"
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
              className="flex-1 min-w-0 min-h-[44px] px-3 py-2 bg-[#FAF8F5] border border-[#EAE2D8] rounded-xl text-[16px] text-[#231A16] placeholder:text-[#8A7E77] focus:border-[#C41E24] focus:outline-none"
            />
            <button
              type="submit"
              tabIndex={isOpen ? 0 : -1}
              className="min-h-[44px] px-4 py-2 bg-[#C41E24] text-white text-sm font-semibold rounded-xl hover:bg-[#A6171C] transition-colors duration-150 active:scale-[0.98] shrink-0 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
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
          <span className="hidden md:inline-block mr-2.5 px-3 py-1.5 bg-[#25201D] text-white text-xs font-medium rounded-lg shadow-md opacity-0 translate-x-1 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-[opacity,transform] duration-200 whitespace-nowrap">
            Atendente Vila Rica
          </span>

          <button
            type="button"
            tabIndex={isOpen ? -1 : 0}
            onClick={onToggle}
            className="w-14 h-14 rounded-full bg-[#25201D] text-white border border-white/15 shadow-lg inline-flex items-center justify-center hover:bg-[#C41E24] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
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
