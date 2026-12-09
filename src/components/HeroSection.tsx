import { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-[#071912] pt-12 pb-8 sm:pt-16 lg:pt-20"
    >
      {/* Subtle warm ambient illumination behind the product area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 h-[34rem] w-[34rem] rounded-full bg-[#D4A857]/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[26rem] w-[26rem] rounded-full bg-[#194736]/35 blur-[110px]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-5 sm:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Right Column (RTL): Headline, Copy, Primary & Secondary CTAs */}
          <div className="text-right lg:col-span-6">
            <h1 className="text-[clamp(2.15rem,4vw,3.45rem)] font-extrabold leading-[1.28] tracking-tight text-[#F5EFE4]">
              یک هدیه سازمانی که هر روز به کار می‌آید
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.9] text-[#AFC4B9] sm:text-lg">
              گجت رومیزی راینا، ترکیبی از طراحی چشم‌نواز و فناوری کاربردی است که از
              قیمت روز طلا و ارز گرفته تا وضعیت آب و هوا خبر دارد. هم در جلسات یاری
              می‌کند هم موقع تفریح و استراحت همراه‌تان خواهد بود.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderClick}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#D4A857] px-7 py-3.5 text-base font-bold text-[#07150F] shadow-lg shadow-black/25 transition-all duration-200 hover:bg-[#E2BA6F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071912]"
              >
                الان سفارش بدهید
              </button>

              <button
                type="button"
                onClick={onLearnMoreClick}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg border border-[#F5EFE4]/25 bg-transparent px-6 py-3.5 text-base font-medium text-[#F5EFE4] transition-colors duration-200 hover:border-[#D4A857]/60 hover:bg-[#112E23] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857]"
              >
                از راینا بیشتر بدانید
              </button>
            </div>
          </div>

          {/* Left Column (RTL): Seamless Auto-Fading Product Showcase Slider */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl bg-[#071912]">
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
                    {/* Soft radial/edge vignette blending edges seamlessly into the deep evergreen canvas */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, transparent 54%, rgba(7, 25, 18, 0.72) 88%, #071912 100%)',
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Calm controllable slider controls */}
            <div className="mx-auto mt-5 flex max-w-xl items-center justify-between gap-4 px-1">
              <p className="text-sm text-[#AFC4B9] truncate">
                {HERO_SLIDES[activeIndex].title}
              </p>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="انتخاب تصویر محصول">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`نمایش تصویر ${idx + 1}: ${slide.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-7 bg-[#D4A857]'
                          : 'w-2 bg-[#AFC4B9]/35 hover:bg-[#AFC4B9]/70'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="تصویر قبلی"
                    className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4A857]/20 bg-[#0D241B] text-[#F5EFE4] transition-colors duration-200 hover:border-[#D4A857]/60 hover:text-[#D4A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="تصویر بعدی"
                    className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4A857]/20 bg-[#0D241B] text-[#F5EFE4] transition-colors duration-200 hover:border-[#D4A857]/60 hover:text-[#D4A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                </div>
              </div>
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
          className="rayna-scroll-cue cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A857]/35 bg-[#0C241B]/80 text-[#D4A857] transition-colors hover:border-[#D4A857] hover:bg-[#15382B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857]"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
