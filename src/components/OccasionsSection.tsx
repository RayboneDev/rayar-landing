import { OCCASIONS_LIST } from '../config/raynaConfig';
import { RaynaImage } from './RaynaImage';

export function OccasionsSection() {
  return (
    <section
      id="occasions"
      className="border-t border-[#B4C5DC]/12 bg-[#142B4A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-right">
          <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.32] text-[#F4F7FB]">
            هدیه‌ای برای لحظات به‌یادماندنی
          </h2>
        </div>

        {/* 2x2 Grid on desktop, single-column stack on mobile */}
        <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {OCCASIONS_LIST.map((occasion) => (
            <article
              key={occasion.id}
              className="group relative overflow-hidden rounded-2xl border border-[#B4C5DC]/18 bg-[#19365C]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <RaynaImage
                  src={occasion.src}
                  alt={occasion.alt}
                  fallbackLabel={occasion.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Measured bottom contrast scrim for >= 4.5:1 text legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091526]/92 via-[#091526]/38 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 text-right sm:p-7">
                <h3 className="text-xl font-bold text-[#F4F7FB] sm:text-2xl">
                  {occasion.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#D7E3F1]">
                  {occasion.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
