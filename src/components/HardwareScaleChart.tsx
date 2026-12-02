import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import type { RaynaModelId } from '../data/raynaContent';

interface HardwareScaleChartProps {
  selectedModelId: RaynaModelId;
  onSelectModel: (id: RaynaModelId) => void;
}

interface DimensionMetric {
  id: RaynaModelId;
  label: string;
  diagonal: string;
  /** Exact relative surface area percentage vs 4.0-inch flagship (d^2 / 16) */
  areaPercent: number;
  areaNote: string;
}

const DIMENSION_METRICS: DimensionMetric[] = [
  {
    id: '2.4',
    label: 'نسخه ۲.۴ اینچی',
    diagonal: '۲.۴″',
    areaPercent: 36,
    areaNote: 'مینیمال و کم‌جا · فضای پایه',
  },
  {
    id: '2.8',
    label: 'نسخه ۲.۸ اینچی',
    diagonal: '۲.۸″',
    areaPercent: 49,
    areaNote: '۳۶٪ فضای نمایش بیشتر از ۲.۴″',
  },
  {
    id: '4',
    label: 'نسخه ۴ اینچی (پیشرفته)',
    diagonal: '۴.۰″',
    areaPercent: 100,
    areaNote: 'بیشترین سطح نمایش · میکروفون و بلندگو',
  },
];

export function HardwareScaleChart({
  selectedModelId,
  onSelectModel,
}: HardwareScaleChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <div
      ref={containerRef}
      className="mt-8 border-t border-linen-border pt-6 dark:border-forest-border"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-sm font-bold text-ink-primary dark:text-cream-ink">
          مقایسه مهندسی سطح نمایشگر در سه نسخه
        </h4>
        <span className="text-xs text-ink-secondary tabular-nums dark:text-cream-muted">
          بر اساس نسبت واقعی مساحت نمایشگر (۲.۴″ · ۲.۸″ · ۴.۰″)
        </span>
      </div>

      <div className="mt-5 space-y-3.5">
        {DIMENSION_METRICS.map((item, idx) => {
          const isSelected = item.id === selectedModelId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectModel(item.id)}
              className={`block w-full rounded-xl border p-3.5 text-right transition-colors duration-150 ${
                isSelected
                  ? 'border-forest-accent bg-linen-canvas dark:border-sage-accent dark:bg-forest-canvas'
                  : 'border-linen-border/80 bg-transparent hover:bg-linen-canvas/60 dark:border-forest-border/70 dark:hover:bg-forest-canvas/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-ink-primary dark:text-cream-ink">
                  {item.label}
                </span>
                <span className="tabular-nums text-ink-secondary dark:text-cream-muted">
                  {item.areaNote}
                </span>
              </div>

              <div className="mt-2.5 flex items-center gap-3">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-linen-muted dark:bg-forest-elevated">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: item.areaPercent / 100 } : { scaleX: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`h-full w-full origin-right rounded-full ${
                      isSelected
                        ? 'bg-forest-accent dark:bg-sage-accent'
                        : 'bg-forest-accent/45 dark:bg-sage-accent/40'
                    }`}
                  />
                </div>
                <span className="w-12 text-left font-mono text-xs font-semibold tabular-nums text-ink-primary dark:text-cream-ink">
                  {item.diagonal}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
