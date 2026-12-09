/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { OrderDraft, OrderRequestType } from './config/raynaConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesDeviceSection } from './components/FeaturesDeviceSection';
import { CustomizationSection } from './components/CustomizationSection';
import { OccasionsSection } from './components/OccasionsSection';
import { ModelsSection } from './components/ModelsSection';
import { OrderContactPage } from './components/OrderContactPage';
import { Footer } from './components/Footer';

function getViewFromHash(): 'landing' | 'order' {
  if (typeof window === 'undefined') return 'landing';
  return window.location.hash === '#order' ? 'order' : 'landing';
}

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'order'>(getViewFromHash);
  const [orderDraft, setOrderDraft] = useState<OrderDraft>({
    requestType: 'order',
    model: 'راینا پلاس',
    bodyMaterial: 'چوبی',
    size: 'بزرگ',
  });

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const updateDraft = useCallback((partial: Partial<OrderDraft>) => {
    setOrderDraft((prev) => ({ ...prev, ...partial }));
  }, []);

  const openOrderPage = useCallback((requestType: OrderRequestType = 'order') => {
    setOrderDraft((prev) => ({ ...prev, requestType }));
    setActiveView('order');
    if (window.location.hash !== '#order') {
      window.location.hash = '#order';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToLanding = useCallback((sectionId?: string) => {
    setActiveView('landing');
    if (sectionId) {
      if (window.location.hash !== `#${sectionId}`) {
        window.history.replaceState(null, '', `#${sectionId}`);
      }
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-[#071912] text-[#F5EFE4]">
      <Navbar
        activeView={activeView}
        onNavigateLanding={navigateToLanding}
        onOpenOrder={() => openOrderPage('order')}
      />

      {activeView === 'order' ? (
        <OrderContactPage
          draft={orderDraft}
          onUpdateDraft={updateDraft}
          onBackToLanding={() => navigateToLanding()}
        />
      ) : (
        <main>
          <HeroSection
            onOrderClick={() => openOrderPage('order')}
            onLearnMoreClick={() => navigateToLanding('features')}
          />

          <FeaturesDeviceSection />

          <CustomizationSection onOrderClick={() => openOrderPage('order')} />

          <OccasionsSection />

          <ModelsSection
            draft={orderDraft}
            onUpdateDraft={updateDraft}
            onRequestConsultation={() => openOrderPage('consultation')}
            onRequestCatalog={() => openOrderPage('catalog')}
          />
        </main>
      )}

      <Footer
        onNavigateLanding={navigateToLanding}
        onOpenOrder={() => openOrderPage('order')}
      />
    </div>
  );
}
