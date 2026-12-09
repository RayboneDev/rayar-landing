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
    <header className="sticky top-0 z-50 border-b border-[#D4A857]/12 bg-[#071912]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1 (Right in RTL): Single clean Rayna wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateLanding();
          }}
          className="cursor-pointer whitespace-nowrap shrink-0 text-2xl font-extrabold tracking-tight text-[#F5EFE4] transition-colors duration-200 hover:text-[#D4A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071912]"
          aria-label="بازگشت به صفحه اصلی راینا"
        >
          {RAYNA_CONTACT.brandName}
        </button>

        {/* Zone 2 (Center): Concise single-line navigation links */}
        <nav
          aria-label="ناوبری اصلی"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#AFC4B9]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#F5EFE4] hover:underline hover:decoration-[#D4A857] hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] rounded-sm"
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
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#D4A857] px-4 py-2 text-sm font-bold text-[#07150F] transition-colors duration-200 hover:bg-[#E2BA6F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071912]"
          >
            {activeView === 'order' ? 'فرم سفارش فعال' : 'سفارش بدهید'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#D4A857]/25 text-[#F5EFE4] transition-colors hover:bg-[#112E23] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857]"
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
          className="border-t border-[#D4A857]/12 bg-[#0A2018] px-5 py-4 md:hidden"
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
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors hover:bg-[#15382B]"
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
