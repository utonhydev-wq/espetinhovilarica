import React from 'react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/menuData';
import { BusinessStatus } from '../utils/businessHours';
import {
  BrandLogo,
  ClockIcon,
  FastDeliveryBagIcon,
  IFoodSmileIcon,
  InstagramIcon,
  MapPinIcon,
  OpenStatusPill,
  WhatsAppIcon,
} from './BrandIcons';

interface HeroProps {
  status: BusinessStatus;
}

export function Hero({ status }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Espetinho Vila Rica! Vim pelo site oficial e gostaria de fazer um pedido.',
  );

  return (
    <section
      id="inicio"
      className="relative bg-[#FAF8F5] text-[#231A16] overflow-hidden border-b border-[#EAE2D8]"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-14 sm:pt-10 sm:pb-16 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Circular Official Logo Emblem (Top on Mobile, Right Column on Desktop) */}
          <div
            className="animate-hero-in lg:col-span-5 lg:order-2 flex flex-col items-center justify-center"
            style={{ animationDelay: '60ms' }}
          >
            <div className="animate-logo-float w-44 h-44 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-full bg-white border border-[#EAE2D8] ring-4 ring-[#C41E24]/8 shadow-[0_12px_32px_rgba(36,20,16,0.08)] flex items-center justify-center p-5 mx-auto">
              <BrandLogo
                className="w-full h-full object-contain"
                alt="Logo oficial Espetinho Vila Rica"
              />
            </div>

            <p className="hidden lg:flex items-center gap-1.5 mt-4 text-xs font-medium text-[#5E544E]">
              <ClockIcon className="w-3.5 h-3.5 text-[#C41E24] shrink-0" />
              <span>Seg–Sex 17h–23h · Sáb–Dom 11h–23h</span>
            </p>
          </div>

          {/* Left Column: Calm, Scannable Copy + Primary Conversion Buttons */}
          <div className="lg:col-span-7 lg:order-1 space-y-4 sm:space-y-5">
            <div
              className="animate-hero-in flex flex-wrap items-center gap-2.5"
              style={{ animationDelay: '0ms' }}
            >
              <OpenStatusPill status={status} showDetail />
              <span className="lg:hidden inline-flex items-center gap-1 text-xs font-medium text-[#5E544E]">
                <ClockIcon className="w-3.5 h-3.5 text-[#C41E24] shrink-0" />
                <span>Seg–Sex 17h–23h · Sáb–Dom 11h–23h</span>
              </span>
            </div>

            <h1
              className="animate-hero-in font-display font-bold text-[1.95rem] leading-[1.14] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.1] tracking-tight text-[#231A16] text-balance"
              style={{ animationDelay: '70ms' }}
            >
              Espetinhos na brasa e pratos feitos na hora.
            </h1>

            <p
              className="animate-hero-in text-[15px] sm:text-lg leading-snug text-[#5E544E] max-w-lg"
              style={{ animationDelay: '140ms' }}
            >
              Delivery rápido, retirada em Santo Antônio ou na nossa mesa.
            </p>

            {/* Primary CTAs */}
            <div
              className="animate-hero-in pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3"
              style={{ animationDelay: '210ms' }}
            >
              <a
                href="#destaques"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C41E24] text-white font-semibold text-base rounded-xl hover:bg-[#A6171C] transition-[background-color,transform] duration-200 active:scale-[0.98] whitespace-nowrap shadow-[0_4px_14px_rgba(196,30,36,0.2)]"
              >
                <span>Ver Destaques</span>
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#25201D] text-white font-semibold text-base rounded-xl hover:bg-[#362F2B] transition-[background-color,transform] duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366] shrink-0" />
                <span>Pedir no WhatsApp</span>
              </a>
            </div>

            {/* Compact Side-by-Side Delivery Próprio & iFood Icon Buttons */}
            <div
              className="animate-hero-in grid grid-cols-2 gap-2.5 max-w-md pt-0.5"
              style={{ animationDelay: '280ms' }}
            >
              <a
                href={BUSINESS_INFO.deliveryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-3 sm:px-4 py-2.5 bg-white border border-[#EAE2D8] hover:border-[#C41E24]/50 text-[#231A16] rounded-xl shadow-[0_2px_8px_rgba(28,22,18,0.04)] flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-center leading-snug transition-[border-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <FastDeliveryBagIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#C41E24] shrink-0" />
                <span>Delivery Próprio</span>
              </a>

              <a
                href={BUSINESS_INFO.ifoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-3 sm:px-4 py-2.5 bg-white border border-[#EAE2D8] hover:border-[#EA1D2C]/60 text-[#231A16] rounded-xl shadow-[0_2px_8px_rgba(28,22,18,0.04)] flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-center leading-snug transition-[border-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <IFoodSmileIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
                <span>Pedir no iFood</span>
              </a>
            </div>

            {/* Compact Real Location & Instagram Line */}
            <div
              className="animate-hero-in pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#5E544E]"
              style={{ animationDelay: '340ms' }}
            >
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#C41E24] transition-colors duration-200"
              >
                <MapPinIcon className="w-3.5 h-3.5 text-[#C41E24] shrink-0" />
                <span>R. Vila Rica, 146 — Entrada de Santo Antônio</span>
              </a>
              <span aria-hidden="true" className="text-[#D6CBBF]">
                ·
              </span>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#C41E24] transition-colors duration-200"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-[#C41E24] shrink-0" />
                <span>
                  {BUSINESS_INFO.instagramHandle} ({BUSINESS_INFO.instagramFollowers})
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
