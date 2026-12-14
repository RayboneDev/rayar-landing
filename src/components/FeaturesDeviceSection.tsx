import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { DEVICE_SCREEN_SLIDES } from '../config/raynaConfig';
import { RaynaImage } from './RaynaImage';

export function FeaturesDeviceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DEVICE_SCREEN_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DEVICE_SCREEN_SLIDES.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + DEVICE_SCREEN_SLIDES.length) % DEVICE_SCREEN_SLIDES.length
    );
  };

  const currentSlide = DEVICE_SCREEN_SLIDES[activeIndex];

  return (
    <section
      id="features"
      className="border-t border-[#B4C5DC]/12 bg-[#142B4A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Right Column (RTL): Headline and structured capabilities list */}
          <div className="text-right lg:col-span-6">
            <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.32] text-[#F4F7FB]">
              طراحی زیبا؛ همراه با قابلیت‌های کاربردی
            </h2>

            <div className="mt-8 space-y-6 text-[#F4F7FB]/90">
              <div className="space-y-2.5 text-base leading-relaxed sm:text-[17px]">
                <p className="font-semibold text-[#F4F7FB]">
                  بدنه از جنس چوب مرغوب و خوش‌تراش
                </p>
                <p className="font-semibold text-[#F4F7FB]">
                  طراحی مینیمال و چشم‌نواز
                </p>
              </div>

              <div className="border-t border-[#B4C5DC]/15 pt-5">
                <h3 className="text-base font-bold text-[#F58634]">
                  دارای اطلاعات بروز از:
                </h3>
                <ul className="mt-3.5 grid grid-cols-1 gap-2.5 text-[15px] text-[#B4C5DC] sm:grid-cols-2">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>قیمت طلا و سکه</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>قیمت ارزهای رایج</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>قیمت ارزهای دیجیتال</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>وضعیت آب و هوا</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>و...</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[#B4C5DC]/15 pt-5">
                <h3 className="text-base font-bold text-[#F58634]">
                  و قابلیت‌های دیگر مانند:
                </h3>
                <ul className="mt-3.5 flex flex-wrap gap-x-8 gap-y-2.5 text-[15px] text-[#B4C5DC]">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>چراغ خواب</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>ساعت</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58634]" aria-hidden="true" />
                    <span>فال</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Left Column (RTL): Rectangular Light-Brown Wood Bezel Frame with Right-Sliding Screen Carousel */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="mx-auto w-full max-w-xl">
              {/* Outer cuboid wooden casing (light brown frame matching real Rayna geometry) */}
              <div className="rayna-wood-frame relative rounded-[24px] p-4 sm:p-5">
                {/* Inner recessed matte dark screen bezel */}
                <div className="relative overflow-hidden rounded-[14px] border-2 border-[#3C2814]/80 bg-[#081220] shadow-inner">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.div
                        key={currentSlide.id}
                        initial={{ x: '-100%', opacity: 0.7 }}
                        animate={{ x: '0%', opacity: 1 }}
                        exit={{ x: '100%', opacity: 0.7 }}
                        transition={{
                          duration: 0.75,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0"
                      >
                        <RaynaImage
                          src={currentSlide.src}
                          alt={currentSlide.alt}
                          fallbackLabel={currentSlide.title}
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Subtle glass reflection sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]"
                    />
                  </div>
                </div>

                {/* Subtle engraved Rayna mark on lower wooden lip */}
                <div className="mt-2.5 flex items-center justify-center">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#4B3118]/80 select-none">
                    RAYNA
                  </span>
                </div>
              </div>

              {/* Synchronized active screen name underneath the wooden frame */}
              <div className="mt-6 flex flex-col items-center gap-4">
                <div className="relative h-8 w-full overflow-hidden text-center">
                  <AnimatePresence initial={false} mode="wait">
                    <motion.p
                      key={currentSlide.id}
                      initial={{ x: -32, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 32, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="text-base font-bold text-[#F4F7FB] sm:text-lg"
                    >
                      {currentSlide.title}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Calm manual controls & slide indicators (preserved intact) */}
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="صفحه قبلی دستگاه"
                    className="cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B4C5DC]/25 bg-[#19365C] text-[#F4F7FB] transition-colors duration-200 hover:border-[#F58634] hover:text-[#F58634] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5" role="tablist" aria-label="صفحات نمایشگر راینا">
                    {DEVICE_SCREEN_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`نمایش ${slide.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? 'w-7 bg-[#F58634]'
                            : 'w-2 bg-[#B4C5DC]/35 hover:bg-[#B4C5DC]/70'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="صفحه بعدی دستگاه"
                    className="cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B4C5DC]/25 bg-[#19365C] text-[#F4F7FB] transition-colors duration-200 hover:border-[#F58634] hover:text-[#F58634] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'ادامه پخش خودکار اسلایدر' : 'توقف موقت اسلایدر'}
                    className="cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B4C5DC]/20 bg-[#19365C]/75 text-[#B4C5DC] transition-colors duration-200 hover:border-[#F58634]/70 hover:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58634]"
                  >
                    {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
