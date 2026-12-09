import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { NAV_LINKS, RAYNA_CONTACT } from '../config/raynaConfig';

interface FooterProps {
  onNavigateLanding: (sectionId?: string) => void;
  onOpenOrder: () => void;
}

export function Footer({ onNavigateLanding, onOpenOrder }: FooterProps) {
  return (
    <footer
      id="contact-footer"
      className="border-t border-[#D4A857]/15 bg-[#071912] py-14 text-right"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateLanding()}
              className="cursor-pointer text-2xl font-extrabold text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
            >
              {RAYNA_CONTACT.brandName}
            </button>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#AFC4B9]">
              گجت رومیزی هوشمند با طراحی چوبی و کاربرد روزانه؛ هدیه‌ای ماندگار
              برای کارکنان، مشتریان و شرکای تجاری سازمان شما.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenOrder}
                className="cursor-pointer whitespace-nowrap rounded-lg bg-[#D4A857] px-5 py-2.5 text-sm font-bold text-[#07150F] transition-colors hover:bg-[#E2BA6F]"
              >
                ثبت سفارش سازمانی
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#F5EFE4]">دسترسی سریع</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#AFC4B9]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateLanding(link.href.replace('#', ''));
                    }}
                    className="transition-colors hover:text-[#D4A857]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenOrder}
                  className="cursor-pointer transition-colors hover:text-[#D4A857]"
                >
                  تماس با ما و سفارش
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="md:col-span-5">
            <h3 className="text-sm font-bold text-[#F5EFE4]">اطلاعات تماس</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#AFC4B9]">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>تلفن فروش سازمانی:</span>
                <a
                  href={RAYNA_CONTACT.phoneHref}
                  dir="ltr"
                  className="font-medium tabular-nums text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                >
                  {RAYNA_CONTACT.phoneDisplay}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>واتساپ:</span>
                <a
                  href={`https://wa.me/${RAYNA_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-medium tabular-nums text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                >
                  {RAYNA_CONTACT.mobileDisplay}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>ایمیل:</span>
                <a
                  href={`mailto:${RAYNA_CONTACT.email}`}
                  dir="ltr"
                  className="font-medium text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                >
                  {RAYNA_CONTACT.email}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Send className="h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>تلگرام و اینستاگرام:</span>
                <a
                  href={RAYNA_CONTACT.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-medium text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                >
                  {RAYNA_CONTACT.telegramHandle}
                </a>
                <span aria-hidden="true" className="text-[#AFC4B9]/50">
                  ·
                </span>
                <a
                  href={RAYNA_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-medium text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                >
                  {RAYNA_CONTACT.instagramHandle}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>{RAYNA_CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D4A857]/12 pt-6 text-xs text-[#AFC4B9]/75 sm:flex-row">
          <p>تمامی حقوق برای برند راینا محفوظ است.</p>
          <p>{RAYNA_CONTACT.workingHours}</p>
        </div>
      </div>
    </footer>
  );
}
