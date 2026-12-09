import React, { useState } from 'react';
import { BusinessStatus } from '../utils/businessHours';

interface IconProps {
  className?: string;
}

export const OFFICIAL_LOGO_SRC =
  '/assets/aistudio/Gemini_Generated_Image_3svnsr3svnsr3svn_10702bdb.png';
export const OFFICIAL_LOGO_FALLBACK =
  'https://i.postimg.cc/hGyFS2B4/logo-espetinho.jpg';

interface BrandLogoProps {
  className?: string;
  alt?: string;
  loading?: 'eager' | 'lazy';
}

/** Official Espetinho Vila Rica Logo with automatic resilient fallback */
export function BrandLogo({
  className = 'w-10 h-10 object-contain',
  alt = 'Logo oficial Espetinho Vila Rica',
  loading = 'eager',
}: BrandLogoProps) {
  const [src, setSrc] = useState(OFFICIAL_LOGO_SRC);

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== OFFICIAL_LOGO_FALLBACK) {
          setSrc(OFFICIAL_LOGO_FALLBACK);
        }
      }}
      className={className}
    />
  );
}

interface OpenStatusPillProps {
  status: BusinessStatus;
  compact?: boolean;
  showDetail?: boolean;
}

/** Accessible live Open/Closed badge combining color, dot indicator, and readable text */
export function OpenStatusPill({
  status,
  compact = false,
  showDetail = false,
}: OpenStatusPillProps) {
  if (status.isOpen) {
    return (
      <span
        role="status"
        aria-live="polite"
        className={`inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] dark:bg-emerald-950/90 dark:border-emerald-500/40 dark:text-emerald-300 font-semibold whitespace-nowrap shrink-0 ${
          compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-xs sm:text-[13px]'
        }`}
      >
        <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-[#22C55E] animate-soft-pulse" />
          <span className="relative w-2 h-2 rounded-full bg-[#22C55E]" />
        </span>
        <span>{compact ? status.shortLabel : status.label}</span>
        {showDetail && (
          <span className="font-normal text-[#166534]/85 dark:text-emerald-300/85">
            · {status.detail}
          </span>
        )}
      </span>
    );
  }

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] dark:bg-red-950/90 dark:border-red-500/40 dark:text-red-300 font-semibold whitespace-nowrap shrink-0 ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-xs sm:text-[13px]'
      }`}
    >
      <span className="w-2 h-2 rounded-full bg-[#EF4444] shrink-0" aria-hidden="true" />
      <span>{compact ? status.shortLabel : status.label}</span>
      {showDetail && (
        <span className="font-normal text-[#991B1B]/85 dark:text-red-300/85">
          · {status.detail}
        </span>
      )}
    </span>
  );
}

/** Inline Sun SVG for Light/Dark Theme Toggle */
export function SunIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2" />
      <path d="M12 19.5v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2.5 12h2" />
      <path d="M19.5 12h2" />
      <path d="m4.93 19.07 1.41-1.41" />
      <path d="m17.66 6.34 1.41-1.41" />
    </svg>
  );
}

/** Inline Moon SVG for Light/Dark Theme Toggle */
export function MoonIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" />
    </svg>
  );
}

/** Official WhatsApp inline vector logo */
export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.462 3.49 1.339 5.01L2 22l5.105-1.339a9.98 9.98 0 0 0 4.926 1.294h.004c5.524 0 10.019-4.495 10.019-10.02C22.054 6.494 17.556 2 12.031 2Zm5.828 14.183c-.246.693-1.43 1.324-1.976 1.406-.504.076-1.142.108-1.844-.115-.426-.135-.972-.316-1.671-.618-2.941-1.27-4.861-4.236-5.008-4.432-.147-.196-1.196-1.592-1.196-3.038 0-1.445.756-2.156 1.024-2.45.268-.294.585-.368.78-.368.196 0 .391.002.562.01.181.009.423-.069.662.505.246.592.835 2.04.908 2.187.074.147.123.318.025.514-.098.196-.147.318-.294.49-.147.171-.309.383-.441.514-.147.147-.3.306-.129.6.171.294.762 1.257 1.637 2.037 1.126 1.004 2.075 1.315 2.369 1.462.294.147.466.123.638-.074.171-.196.736-.858.932-1.152.196-.294.391-.245.661-.147.27.098 1.714.808 2.008.955.294.147.49.22.563.343.073.123.073.711-.173 1.404Z" />
    </svg>
  );
}

/** Fast Delivery Bag inline SVG for Delivery Próprio (Venda Mais) */
export function FastDeliveryBagIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 8h11l1.2 11.5a1 1 0 0 1-1 1.1H7.3a1 1 0 0 1-1-1.1L7.5 8Z" />
      <path d="M10 8V6.3a3 3 0 0 1 6 0V8" />
      <path d="M2.5 11.5h2.8" />
      <path d="M1.8 14.8h2.5" />
    </svg>
  );
}

/** iFood-style Red Smile Brand Mark SVG (#EA1D2C) */
export function IFoodSmileIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#EA1D2C" />
      <path
        d="M6.8 13.3C8.5 16.3 13.7 17.2 17.1 13.9"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M14.9 12.8L17.6 13.4L17 16.1"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="9.4" r="1.15" fill="#FFFFFF" />
      <circle cx="14.5" cy="9.4" r="1.15" fill="#FFFFFF" />
    </svg>
  );
}

/** Clock inline SVG */
export function ClockIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

/** Instagram inline SVG */
export function InstagramIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Map Pin inline SVG */
export function MapPinIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

/** Shopping Bag inline SVG */
export function BagIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
  );
}

/** Clean Chat / Concierge Icon (NO sparkles, NO robot) */
export function ConciergeChatIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7Z" />
      <path d="M8.5 9.2h7" />
      <path d="M8.5 12.2h4.5" />
    </svg>
  );
}

/** Star Outline for Google Review Link */
export function ReviewStarIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.8l-5.3 2.8 1-5.8-4.2-4.1 5.9-.9L12 3.5Z" />
    </svg>
  );
}

/** External Arrow Up-Right */
export function ArrowUpRightIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

/** Minimalist Architectural Street Schematic SVG styled in brand logo palette */
export function LocationSchematicSvg() {
  return (
    <svg
      viewBox="0 0 360 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      aria-hidden="true"
    >
      <rect
        x="0.5"
        y="0.5"
        width="359"
        height="123"
        rx="10"
        className="fill-white stroke-[#EAE2D8] dark:fill-[#12100E] dark:stroke-[#2E2722]"
      />
      <path
        d="M0 36H360M0 88H360M96 0V124M248 0V124"
        className="stroke-[#F3ECE3] dark:stroke-[#221D19]"
        strokeWidth="1"
      />
      <path
        d="M24 102L142 64L336 32"
        className="stroke-[#E5D9CA] dark:stroke-[#2E2722]"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M24 102L142 64L336 32"
        className="stroke-white dark:stroke-[#161311]"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
      <path
        d="M142 64L178 116"
        className="stroke-[#EAE2D8] dark:stroke-[#2E2722]"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="142" cy="64" r="16" fill="#C41E24" fillOpacity="0.16" />
      <circle cx="142" cy="64" r="6.5" fill="#C41E24" />
      <circle cx="142" cy="64" r="2.3" fill="#FFFFFF" />
      <text
        x="166"
        y="59"
        className="fill-[#231A16] dark:fill-[#F7F3ED]"
        fontSize="11"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        R. Vila Rica, 146
      </text>
      <text
        x="166"
        y="74"
        className="fill-[#5E544E] dark:fill-[#C2B8AE]"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Entrada de Santo Antônio
      </text>
    </svg>
  );
}
