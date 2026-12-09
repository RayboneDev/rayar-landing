import { RAYNA_IMAGES } from '../config/raynaConfig';
import { RaynaImage } from './RaynaImage';

interface CustomizationSectionProps {
  onOrderClick: () => void;
}

export function CustomizationSection({ onOrderClick }: CustomizationSectionProps) {
  return (
    <section
      id="customization"
      className="border-t border-[#D4A857]/10 bg-[#112E23] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Right Column (first in RTL grid): Employee birthday greeting & corporate logo image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#D4A857]/18 bg-[#0C241B]">
              <div className="aspect-[4/3] w-full">
                <RaynaImage
                  src={RAYNA_IMAGES.img10}
                  alt="کارمندی که پیام تبریک تولد را روی نمایشگر راینا دریافت کرده و لوگوی سازمان روی بدنه چوبی قابل مشاهده است"
                  fallbackLabel="پیام اختصاصی و حک لوگوی سازمان"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Left Column (second in RTL grid): Bold heading and bullet list */}
          <div className="text-right lg:col-span-6">
            <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.32] text-[#F5EFE4]">
              انتخابی ویژه سازمان شما
            </h2>

            <ul className="mt-7 space-y-4 text-base leading-relaxed text-[#AFC4B9] sm:text-[17px]">
              <li className="flex items-start gap-3">
                <span
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D4A857]"
                  aria-hidden="true"
                />
                <span>نمایش پیام اختصاصی سازمان روی نمایشگر</span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D4A857]"
                  aria-hidden="true"
                />
                <span>حک لوگوی سازمان روی بدنه چوبی</span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D4A857]"
                  aria-hidden="true"
                />
                <span>بسته‌بندی اختصاصی هدیه</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Centered CTA below the 2-column block */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={onOrderClick}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#D4A857] px-8 py-3.5 text-base font-bold text-[#07150F] shadow-lg shadow-black/25 transition-colors duration-200 hover:bg-[#E2BA6F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#112E23]"
          >
            الان سفارش بدهید
          </button>
        </div>
      </div>
    </section>
  );
}
