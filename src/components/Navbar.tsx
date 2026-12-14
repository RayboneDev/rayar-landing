import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, RAYNA_CONTACT } from '../config/raynaConfig';

interface NavbarProps {
  activeView: 'landing' | 'order';
  onNavigateLanding: (sectionId?: string) => void;
  onOpenOrder: () => void;
}

export function Navbar({
  activeView,
  onNavigateLanding,
  onOpenOrder,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const sectionId = href.replace('#', '');
    onNavigateLanding(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#B4C5DC]/14 bg-[#0E2038]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1 (Right in RTL): Single clean Rayna wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateLanding();
          }}
          className="cursor-pointer whitespace-nowrap shrink-0 text-2xl font-extrabold tracking-tight text-[#F4F7FB] transition-colors duration-200 hover:text-[#F58634] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2038]"
          aria-label="بازگشت به صفحه اصلی راینا"
        >
          {RAYNA_CONTACT.brandName}
        </button>

        {/* Zone 2 (Center): Concise single-line navigation links */}
        <nav
          aria-label="ناوبری اصلی"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B4C5DC]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#F4F7FB] hover:underline hover:decoration-[#F58634] hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3 (Left in RTL): Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrder();
            }}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#F58634] px-4 py-2 text-sm font-bold text-[#0A1729] transition-colors duration-200 hover:bg-[#FF9A4D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2038]"
          >
            {activeView === 'order' ? 'فرم سفارش فعال' : 'سفارش بدهید'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#B4C5DC]/25 text-[#F4F7FB] transition-colors hover:bg-[#19365C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634]"
            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="منوی موبایل"
          className="border-t border-[#B4C5DC]/14 bg-[#142B4A] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:bg-[#19365C]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
