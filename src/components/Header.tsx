import React, { useEffect, useState } from 'react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/menuData';
import { BusinessStatus } from '../utils/businessHours';
import { BrandLogo, MoonIcon, OpenStatusPill, SunIcon, WhatsAppIcon } from './BrandIcons';

interface HeaderProps {
  status: BusinessStatus;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  bagCount: number;
  bagPulseKey: number;
  onOpenBag: () => void;
}

export function Header({
  status,
  theme,
  onToggleTheme,
  bagCount,
  bagPulseKey,
  onOpenBag,
}: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const whatsappDirect = buildWhatsAppUrl(
    'Olá, Espetinho Vila Rica! Gostaria de fazer um pedido.',
  );

  const navLinks = [
    { href: '#destaques', label: 'Destaques' },
    { href: '#cardapio-completo', label: 'Cardápio Completo' },
    { href: '#localizacao', label: 'Horários e Local' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-[#12100E]/98 text-[#231A16] dark:text-[#F7F3ED] border-b border-[#EAE2D8] dark:border-[#2E2722] pt-safe-top">
      {/* 2px Brand Red Reading Progress Bar */}
      <div aria-hidden="true" className="h-[2px] w-full bg-[#F3ECE3] dark:bg-[#221D19] overflow-hidden">
        <div
          className="h-full w-full origin-left bg-[#C41E24] dark:bg-[#B91C1C] will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-5">
        {/* Zone 1: Circular Miniature Official Logo + Full Brand Wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2 shrink-0"
          aria-label="Espetinho Vila Rica — Início"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-[#EAE2D8] dark:border-[#2E2722] p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_2px_6px_rgba(28,22,18,0.05)]">
            <BrandLogo className="w-full h-full object-contain" />
          </span>
          <span className="font-display font-bold text-[15px] sm:text-xl tracking-tight text-[#231A16] dark:text-[#F7F3ED] whitespace-nowrap">
            Espetinho Vila Rica
          </span>
        </a>

        {/* Zone 2: Clean Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5E544E] dark:text-[#C2B8AE]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-[#C41E24] dark:hover:border-[#B91C1C] hover:text-[#231A16] dark:hover:text-[#F7F3ED] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Live Status Pill + Desktop Theme Toggle + Action + Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="sm:hidden">
            <OpenStatusPill status={status} compact />
          </div>
          <div className="hidden sm:block">
            <OpenStatusPill status={status} />
          </div>

          {/* Desktop Circular Theme Toggle (44x44) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
            title={isDark ? 'Modo Claro' : 'Modo Escuro'}
            className="hidden md:inline-flex relative items-center justify-center w-11 h-11 rounded-full bg-[#FAF8F5] dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] text-[#231A16] dark:text-[#F7F3ED] hover:border-[#C41E24] dark:hover:border-[#D97706]/50 active:scale-[0.96] transition-[opacity,transform] duration-200 shrink-0 cursor-pointer"
          >
            <span
              className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ${
                isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-45 scale-75'
              }`}
            >
              <SunIcon className="w-5 h-5 text-[#E5A93B]" />
            </span>
            <span
              className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ${
                isDark ? 'opacity-0 rotate-45 scale-75' : 'opacity-100 rotate-0 scale-100'
              }`}
            >
              <MoonIcon className="w-[18px] h-[18px] text-[#231A16]" />
            </span>
          </button>

          {bagCount > 0 && (
            <button
              type="button"
              onClick={onOpenBag}
              className="hidden md:inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[#231A16] dark:text-[#F7F3ED] bg-[#FAF8F5] dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-lg hover:border-[#C41E24] dark:hover:border-[#B91C1C]/60 hover:text-[#C41E24] dark:hover:text-[#F87171] transition-colors duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={`Abrir sacola com ${bagCount} ${bagCount === 1 ? 'item' : 'itens'}`}
            >
              <span>Sacola</span>
              <span
                key={bagPulseKey}
                className="inline-block tabular-nums text-[#C41E24] dark:text-[#F87171] font-bold animate-bag-pop"
              >
                ({bagCount})
              </span>
            </button>
          )}

          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-sm font-semibold bg-[#C41E24] dark:bg-[#B91C1C] text-white rounded-lg hover:bg-[#A6171C] dark:hover:bg-[#991B1B] transition-colors duration-200 active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Pedir no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#231A16] dark:text-[#F7F3ED] bg-[#FAF8F5] dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-lg hover:border-[#C41E24] dark:hover:border-[#B91C1C]/60 transition-colors duration-200 active:scale-[0.98] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              className="w-5 h-5 transition-transform duration-200"
              style={{ transform: mobileMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Smooth 60fps Mobile Dropdown Menu */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden absolute left-0 right-0 top-full bg-white dark:bg-[#1C1815] border-b border-[#EAE2D8] dark:border-[#2E2722] shadow-[0_12px_28px_rgba(28,22,18,0.12)] px-4 py-4 origin-top transition-[opacity,transform] duration-250 ease-out ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 scale-y-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-y-95 pointer-events-none'
        }`}
      >
        {/* Top Row: Mobile Light / Dark Mode Switch (keeps mobile Header uncluttered) */}
        <div className="md:hidden pb-3 mb-3 border-b border-[#EAE2D8] dark:border-[#2E2722]">
          <button
            type="button"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF8F5] dark:bg-[#12100E] border border-[#EAE2D8] dark:border-[#2E2722] flex items-center justify-between gap-3 text-sm font-semibold text-[#231A16] dark:text-[#F7F3ED] active:scale-[0.99] transition-[opacity,transform] duration-200 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5">
              <span className="relative w-5 h-5 inline-flex items-center justify-center shrink-0">
                <span
                  className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ${
                    isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-45 scale-75'
                  }`}
                >
                  <SunIcon className="w-4 h-4 text-[#E5A93B]" />
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ${
                    isDark ? 'opacity-0 rotate-45 scale-75' : 'opacity-100 rotate-0 scale-100'
                  }`}
                >
                  <MoonIcon className="w-4 h-4 text-[#231A16]" />
                </span>
              </span>
              <span>{isDark ? 'Modo Claro' : 'Modo Escuro'}</span>
            </span>
            <span className="text-xs font-medium text-[#5E544E] dark:text-[#C2B8AE]">
              {isDark ? 'Escuro ativo' : 'Claro ativo'}
            </span>
          </button>
        </div>

        <div className="pb-3 mb-2 border-b border-[#EAE2D8] dark:border-[#2E2722] flex items-center justify-between gap-2">
          <OpenStatusPill status={status} showDetail />
        </div>

        <nav
          aria-label="Navegação mobile"
          className="flex flex-col divide-y divide-[#F3ECE3] dark:divide-[#2E2722]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center justify-between text-base font-semibold text-[#231A16] dark:text-[#F7F3ED] py-2.5"
            >
              <span>{link.label}</span>
              <span className="text-[#C41E24] dark:text-[#F87171] text-sm" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </nav>

        <div className="pt-3.5 mt-2 border-t border-[#EAE2D8] dark:border-[#2E2722]">
          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-[46px] inline-flex items-center justify-center gap-2.5 w-full px-4 py-2.5 bg-[#C41E24] dark:bg-[#B91C1C] text-white font-semibold text-sm rounded-xl hover:bg-[#A6171C] dark:hover:bg-[#991B1B] transition-colors duration-200 active:scale-[0.98]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp · {BUSINESS_INFO.whatsappDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
