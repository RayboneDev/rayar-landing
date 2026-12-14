import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HERO_SLIDES } from '../config/raynaConfig';
import { RaynaImage } from './RaynaImage';

interface HeroSectionProps {
  onOrderClick: () => void;
  onLearnMoreClick: () => void;
}

export function HeroSection({
  onOrderClick,
  onLearnMoreClick,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-[#0E2038] pt-12 pb-8 sm:pt-16 lg:pt-20"
    >
      {/* Subtle brand ambient illumination behind the product area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 h-[34rem] w-[34rem] rounded-full bg-[#F58634]/8 blur-[125px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-[#19365C]/65 blur-[110px]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-5 sm:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Right Column (RTL): Headline, Copy, Primary & Secondary CTAs */}
          <div className="text-right lg:col-span-6">
            <h1 className="text-[clamp(2.15rem,4vw,3.45rem)] font-extrabold leading-[1.28] tracking-tight text-[#F4F7FB]">
              یک هدیه سازمانی که هر روز به کار می‌آید
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.9] text-[#B4C5DC] sm:text-lg">
              گجت رومیزی راینا، ترکیبی از طراحی چشم‌نواز و فناوری کاربردی است که از
              قیمت روز طلا و ارز گرفته تا وضعیت آب و هوا خبر دارد. هم در جلسات یاری
              می‌کند هم موقع تفریح و استراحت همراه‌تان خواهد بود.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderClick}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#F58634] px-7 py-3.5 text-base font-bold text-[#0A1729] shadow-lg shadow-black/25 transition-all duration-200 hover:bg-[#FF9A4D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2038]"
              >
                الان سفارش بدهید
              </button>

              <button
                type="button"
                onClick={onLearnMoreClick}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg border border-[#F4F7FB]/25 bg-transparent px-6 py-3.5 text-base font-medium text-[#F4F7FB] transition-colors duration-200 hover:border-[#F58634]/70 hover:bg-[#19365C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634]"
              >
                از راینا بیشتر بدانید
              </button>
            </div>
          </div>

          {/* Left Column (RTL): Autonomous Auto-Fading Product Showcase (no user controls) */}
          <div className="lg:col-span-6 select-none">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl bg-[#0E2038]">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <RaynaImage
                      src={slide.src}
                      alt={slide.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fallbackLabel={slide.title}
                      className="h-full w-full object-cover"
                    />
                    {/* Soft radial/edge vignette blending edges seamlessly into the deep navy canvas */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, transparent 54%, rgba(14, 32, 56, 0.72) 88%, #0E2038 100%)',
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Quiet synchronized short caption below the image (non-interactive) */}
            <div className="mx-auto mt-4 max-w-xl px-1 text-center">
              <p className="text-sm font-medium text-[#B4C5DC] transition-opacity duration-500">
                {HERO_SLIDES[activeIndex].title}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Centered blinking downward cue button scrolling to Section 2 */}
      <div className="relative mt-10 flex justify-center">
        <button
          type="button"
          onClick={onLearnMoreClick}
          aria-label="رفتن به بخش طراحی و قابلیت‌های راینا"
          className="rayna-scroll-cue cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F58634]/45 bg-[#142B4A]/85 text-[#F58634] transition-colors hover:border-[#F58634] hover:bg-[#19365C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634]"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
