import React, { useEffect, useMemo, useState } from 'react';
import { HighlightCategoryId } from './data/menuData';
import { useBusinessStatus } from './utils/businessHours';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import {
  Footer,
  LocationAndReviewSection,
} from './components/ChannelsAndLocation';
import { OrderBag } from './components/OrderBag';
import { FloatingAssistantAndWhatsApp } from './components/FloatingAssistantAndWhatsApp';

export default function App() {
  const status = useBusinessStatus();
  const [activeCategory, setActiveCategory] = useState<HighlightCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bag, setBag] = useState<Record<string, number>>({});
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      return window.localStorage.getItem('vilarica-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('vilarica-theme', theme);
    } catch {
      // ignore storage errors in private browsing
    }
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#12100E' : '#FAF8F5');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // GPU-accelerated progressive scroll reveal (unobserves immediately)
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    if (elements.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const bagCount = useMemo(
    () => Object.values(bag).reduce((sum, qty) => sum + qty, 0),
    [bag],
  );

  // Mutually exclusive panel handlers: Bag and Assistant are NEVER open simultaneously
  const handleOpenBag = () => {
    setIsChatOpen(false);
    setIsBagOpen(true);
  };

  const handleCloseBag = () => {
    setIsBagOpen(false);
  };

  const handleToggleChat = () => {
    setIsChatOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsBagOpen(false);
      }
      return next;
    });
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  const handleAddToBag = (itemId: string) => {
    setBag((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] ?? 0) + 1,
    }));
    setBagPulseKey((k) => k + 1);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setBag((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: nextQty };
    });
    if (delta > 0) {
      setBagPulseKey((k) => k + 1);
    }
  };

  const handleClearBag = () => {
    setBag({});
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#FAF8F5] dark:bg-[#12100E] text-[#231A16] dark:text-[#F7F3ED]">
      <a
        href="#destaques"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:px-4 focus:py-2 focus:bg-[#C41E24] focus:text-white focus:rounded-lg"
      >
        Ir direto para os destaques
      </a>

      <Header
        status={status}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        bagCount={bagCount}
        bagPulseKey={bagPulseKey}
        onOpenBag={handleOpenBag}
      />

      <main className="flex-1">
        <Hero status={status} />

        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          bag={bag}
          onAddToBag={handleAddToBag}
          onUpdateQty={handleUpdateQty}
        />

        <LocationAndReviewSection status={status} />
      </main>

      <Footer />

      <OrderBag
        bag={bag}
        bagPulseKey={bagPulseKey}
        isOpen={isBagOpen}
        onOpen={handleOpenBag}
        onClose={handleCloseBag}
        onUpdateQty={handleUpdateQty}
        onClearBag={handleClearBag}
      />

      <FloatingAssistantAndWhatsApp
        status={status}
        isOpen={isChatOpen}
        onToggle={handleToggleChat}
        onClose={handleCloseChat}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setSearchQuery('');
        }}
        onAddToBag={handleAddToBag}
        bag={bag}
      />
    </div>
  );
}
