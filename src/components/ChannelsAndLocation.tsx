import React from 'react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/menuData';
import { BUSINESS_HOURS_SCHEDULE, BusinessStatus } from '../utils/businessHours';
import {
  BrandLogo,
  ClockIcon,
  FastDeliveryBagIcon,
  IFoodSmileIcon,
  InstagramIcon,
  LocationSchematicSvg,
  MapPinIcon,
  OpenStatusPill,
  ReviewStarIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface LocationSectionProps {
  status: BusinessStatus;
}

export function LocationAndReviewSection({ status }: LocationSectionProps) {
  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-heading"
      className="py-12 sm:py-16 bg-white dark:bg-[#12100E] border-t border-[#EAE2D8] dark:border-[#2E2722] text-[#231A16] dark:text-[#F7F3ED]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Hours, Live Status & Location */}
          <div className="lg:col-span-7 reveal-item bg-[#FAF8F5] dark:bg-[#1C1815] border border-[#EAE2D8] dark:border-[#2E2722] rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="localizacao-heading"
                  className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#231A16] dark:text-[#F7F3ED]"
                >
                  Horários e Localização
                </h2>
                <OpenStatusPill status={status} showDetail />
              </div>

              {/* Concise Real Hours Table */}
              <div className="grid grid-cols-2 gap-3 bg-white dark:bg-[#12100E] border border-[#EAE2D8] dark:border-[#2E2722] rounded-xl p-3.5">
                {BUSINESS_HOURS_SCHEDULE.map((item) => (
                  <div key={item.days} className="flex items-start gap-2">
                    <ClockIcon className="w-4 h-4 text-[#C41E24] dark:text-[#E5A93B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-[#5E544E] dark:text-[#C2B8AE]">
                        {item.days}
                      </p>
                      <p className="text-sm font-bold text-[#231A16] dark:text-[#F7F3ED] tabular-nums">
                        {item.hours}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-0.5 space-y-1">
                <p className="text-sm sm:text-base font-semibold text-[#231A16] dark:text-[#F7F3ED]">
                  {BUSINESS_INFO.addressFull}
                </p>
                <p className="text-sm text-[#5E544E] dark:text-[#C2B8AE]">
                  Delivery rápido, retirada no balcão ou atendimento presencial na loja física.
                </p>
              </div>
            </div>

            <div className="overflow-hidden pointer-events-none">
              <LocationSchematicSvg />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#25201D] dark:bg-[#12100E] dark:border dark:border-[#2E2722] text-white text-sm font-semibold rounded-xl hover:bg-[#362F2B] dark:hover:bg-[#26201C] dark:hover:border-[#D97706]/40 transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
              >
                <MapPinIcon className="w-4 h-4 text-[#EAE2D8] shrink-0" />
                <span>Abrir no Google Maps</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá, Espetinho Vila Rica! Quero pedir para retirada ou confirmar como chegar.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED] border border-[#EAE2D8] dark:border-[#2E2722] text-sm font-semibold rounded-xl hover:border-[#C41E24] dark:hover:border-[#B91C1C]/60 hover:text-[#C41E24] dark:hover:text-[#F87171] transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1E8E3E] dark:text-[#25D366] shrink-0" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Calm Matte Charcoal Review, Channels & Instagram Card */}
          <div className="lg:col-span-5 reveal-item bg-[#25201D] dark:bg-[#1C1815] text-[#FAF8F5] dark:text-[#F7F3ED] dark:border dark:border-[#2E2722] rounded-2xl p-5 sm:p-7 h-auto lg:h-full flex flex-col justify-between gap-6">
            {/* Block 1: Google Review */}
            <div className="space-y-3">
              <h2 className="font-display font-bold text-2xl sm:text-[1.7rem] tracking-tight text-white dark:text-[#F7F3ED] text-balance">
                Já provou nossa brasa?
              </h2>
              <p className="text-sm text-[#D8CEC7] dark:text-[#C2B8AE] leading-relaxed">
                Deixe sua avaliação real no Google. Sua opinião ajuda outros clientes de Jaboatão
                dos Guararapes.
              </p>

              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C41E24] dark:bg-[#B91C1C] text-white text-sm font-semibold rounded-xl hover:bg-[#A6171C] dark:hover:bg-[#991B1B] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                >
                  <ReviewStarIcon className="w-4 h-4 shrink-0" />
                  <span>Avaliar no Google</span>
                </a>
              </div>
            </div>

            {/* Block 2: Real Order Channels & Service Modalities */}
            <div className="border-t border-white/10 pt-5">
              <h3 className="font-sans font-semibold text-sm text-white">
                Canais de Pedido e Atendimento
              </h3>

              <ul className="mt-3 space-y-2.5 text-sm text-[#DDD3CC]">
                <li className="flex items-center gap-2.5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-[#E5A93B] shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M3 7h11v9H3V7Z" />
                    <path d="M14 10h4l3 3v3h-7v-6Z" />
                    <circle cx="7.5" cy="17.5" r="1.7" />
                    <circle cx="17.5" cy="17.5" r="1.7" />
                  </svg>
                  <span>Delivery rápido na região</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <FastDeliveryBagIcon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>Retirada rápida no balcão</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPinIcon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>Atendimento presencial na loja física / mesa</span>
                </li>
              </ul>

              <div className="grid grid-cols-2 gap-2.5 mt-4">
                <a
                  href={BUSINESS_INFO.deliveryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-white text-xs sm:text-sm font-semibold text-center leading-snug transition-[background-color,transform] duration-200 active:scale-[0.98]"
                >
                  <FastDeliveryBagIcon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>Delivery Próprio</span>
                </a>

                <a
                  href={BUSINESS_INFO.ifoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-white text-xs sm:text-sm font-semibold text-center leading-snug transition-[background-color,transform] duration-200 active:scale-[0.98]"
                >
                  <IFoodSmileIcon className="w-4 h-4 shrink-0" />
                  <span>iFood</span>
                </a>
              </div>
            </div>

            {/* Block 3: Official Instagram */}
            <div className="pt-5 border-t border-white/10 space-y-1.5">
              <p className="text-xs text-[#C6B9B0]">Acompanhe a casa no Instagram:</p>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2.5 text-base font-semibold text-white hover:text-[#F3ECE3] transition-colors duration-200"
              >
                <InstagramIcon className="w-5 h-5 text-[#E5A93B] shrink-0" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
                <span className="text-xs font-normal text-[#C6B9B0]">
                  ({BUSINESS_INFO.instagramFollowers})
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Espetinho Vila Rica! Gostaria de falar com o atendimento.',
  );

  return (
    <footer className="bg-[#25201D] dark:bg-[#0D0B0A] text-[#DDD3CC] dark:text-[#C2B8AE] border-t border-white/10 dark:border-[#2E2722] pt-10 pb-safe-footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 reveal-item">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10 dark:border-[#2E2722]">
          {/* Brand Column with Circular White Logo Badge */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                <BrandLogo
                  loading="lazy"
                  className="w-full h-full object-contain"
                  alt="Logo Espetinho Vila Rica"
                />
              </div>
              <div>
                <span className="block font-display font-bold text-lg text-white leading-tight">
                  {BUSINESS_INFO.name}
                </span>
                <span className="block text-xs text-[#C6B9B0] mt-0.5">
                  Seg–Sex 17h–23h · Sáb–Dom 11h–23h
                </span>
              </div>
            </div>
            <p className="text-sm text-[#C6B9B0]">{BUSINESS_INFO.addressFull}</p>
          </div>

          {/* Pedidos Column */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="font-sans font-semibold text-sm text-white">Canais de Pedido</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.deliveryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors duration-200"
                >
                  <FastDeliveryBagIcon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>Delivery Próprio (Venda Mais)</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.ifoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors duration-200"
                >
                  <IFoodSmileIcon className="w-4 h-4 shrink-0" />
                  <span>Pedir no iFood</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp · {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Local & Social Column */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-sans font-semibold text-sm text-white">Onde Encontrar</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors duration-200"
                >
                  <MapPinIcon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>Google Maps</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors duration-200"
                >
                  <InstagramIcon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors duration-200"
                >
                  <ReviewStarIcon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>Avaliar no Google</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#A89B92]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} — {BUSINESS_INFO.cityState}.
          </p>
          <p>Valores e disponibilidade confirmados no atendimento.</p>
        </div>
      </div>
    </footer>
  );
}
