import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { RotateCcw, TrendingUp } from 'lucide-react';

type MarketTabId = 'stock-assistant' | 'gold-coin' | 'currency';

interface MarketPoint {
  label: string;
  value: number;
  displayValue: string;
  activity: number; // 0.25 to 1.0 for subtle volume/activity columns
}

interface MarketSeries {
  id: MarketTabId;
  tabLabel: string;
  widgetTitle: string;
  headlineMetric: string;
  deltaLabel: string;
  subtitle: string;
  unitNote: string;
  points: MarketPoint[];
}

const MARKET_SERIES: MarketSeries[] = [
  {
    id: 'stock-assistant',
    tabLabel: 'دستیار بورسی',
    widgetTitle: 'پایش نماد منتخب روی نمایشگر راینا',
    headlineMetric: '٪۲.۴+',
    deltaLabel: 'روند روزانه مثبت',
    subtitle: 'نمونه نمایش نمودار لحظه‌ای نمادهای منتخب و وضعیت کلی بازار سرمایه',
    unitNote: 'بازه معاملاتی روزانه (۰۹:۰۰ تا ۱۲:۳۰)',
    points: [
      { label: '۰۹:۰۰', value: 28, displayValue: '۰.۴٪+', activity: 0.42 },
      { label: '۰۹:۳۰', value: 42, displayValue: '۰.۹٪+', activity: 0.64 },
      { label: '۱۰:۰۰', value: 37, displayValue: '۰.۷٪+', activity: 0.51 },
      { label: '۱۰:۳۰', value: 58, displayValue: '۱.۴٪+', activity: 0.78 },
      { label: '۱۱:۰۰', value: 66, displayValue: '۱.۷٪+', activity: 0.7 },
      { label: '۱۱:۳۰', value: 74, displayValue: '۲.۱٪+', activity: 0.86 },
      { label: '۱۲:۳۰', value: 86, displayValue: '۲.۴٪+', activity: 0.96 },
    ],
  },
  {
    id: 'gold-coin',
    tabLabel: 'طلا و سکه',
    widgetTitle: 'روند طلای ۱۸ عیار و سکه امامی',
    headlineMetric: 'نرخ روز',
    deltaLabel: 'به‌روزرسانی خودکار بازار',
    subtitle: 'مشاهده تغییرات هفتگی طلای ۱۸ عیار و سکه امامی بدون نیاز به بررسی مداوم گوشی',
    unitNote: 'نمای روند ۷ روزه (نمونه نمایشی ویجت)',
    points: [
      { label: 'شنبه', value: 34, displayValue: 'پایه هفته', activity: 0.48 },
      { label: 'یک‌شنبه', value: 45, displayValue: '۰.۸٪+', activity: 0.58 },
      { label: 'دوشنبه', value: 41, displayValue: '۰.۵٪+', activity: 0.44 },
      { label: 'سه‌شنبه', value: 59, displayValue: '۱.۳٪+', activity: 0.76 },
      { label: 'چهارشنبه', value: 64, displayValue: '۱.۶٪+', activity: 0.68 },
      { label: 'پنج‌شنبه', value: 78, displayValue: '۲.۲٪+', activity: 0.9 },
      { label: 'امروز', value: 82, displayValue: 'نرخ روز', activity: 0.84 },
    ],
  },
  {
    id: 'currency',
    tabLabel: 'نرخ ارز',
    widgetTitle: 'پایش لحظه‌ای دلار و یورو',
    headlineMetric: 'دلار / یورو',
    deltaLabel: 'همگام‌سازی لحظه‌ای شبکه',
    subtitle: 'نمایش خوانا و یکجای نرخ ارزهای منتخب کاربر در میدان دید میز کار',
    unitNote: 'روند نوسان روزانه ارزهای منتخب (نمونه نمایشی)',
    points: [
      { label: '۱۰:۰۰', value: 40, displayValue: 'شروع بازار', activity: 0.52 },
      { label: '۱۱:۰۰', value: 48, displayValue: '۰.۴٪+', activity: 0.66 },
      { label: '۱۲:۰۰', value: 53, displayValue: '۰.۷٪+', activity: 0.72 },
      { label: '۱۳:۰۰', value: 49, displayValue: '۰.۵٪+', activity: 0.46 },
      { label: '۱۴:۰۰', value: 62, displayValue: '۱.۱٪+', activity: 0.82 },
      { label: '۱۵:۰۰', value: 71, displayValue: '۱.۵٪+', activity: 0.88 },
      { label: '۱۶:۰۰', value: 76, displayValue: 'نرخ لحظه‌ای', activity: 0.79 },
    ],
  },
];

const CHART_WIDTH = 560;
const CHART_HEIGHT = 188;
const PAD_X = 24;
const PAD_TOP = 20;
const PAD_BOTTOM = 18;

function buildChartGeometry(points: MarketPoint[]) {
  const usableW = CHART_WIDTH - PAD_X * 2;
  const usableH = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

  const coords = points.map((pt, index) => {
    const ratio = points.length > 1 ? index / (points.length - 1) : 0;
    const x = PAD_X + ratio * usableW;
    const y = PAD_TOP + (1 - pt.value / 100) * usableH;
    return { x, y, point: pt };
  });

  // Smooth cubic bezier curve through points
  let linePath = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const midX = (curr.x + next.x) / 2;
    linePath += ` C ${midX} ${curr.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }

  const baselineY = CHART_HEIGHT - PAD_BOTTOM;
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${baselineY} L ${coords[0].x} ${baselineY} Z`;

  return { coords, linePath, areaPath, baselineY };
}

interface MarketTrendChartProps {
  activeWidgetId: string;
  onSelectWidget: (widgetId: string) => void;
}

export function MarketTrendChart({
  activeWidgetId,
  onSelectWidget,
}: MarketTrendChartProps) {
  const [activeTab, setActiveTab] = useState<MarketTabId>('stock-assistant');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [replaySeed, setReplaySeed] = useState<number>(0);

  const chartRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(chartRef, { once: true, amount: 0.25 });

  // Sync chart tab when user clicks one of the 3 financial widgets in Section 03
  useEffect(() => {
    if (
      activeWidgetId === 'stock-assistant' ||
      activeWidgetId === 'gold-coin' ||
      activeWidgetId === 'currency'
    ) {
      setActiveTab(activeWidgetId);
      setHoveredIdx(null);
    }
  }, [activeWidgetId]);

  const series =
    MARKET_SERIES.find((s) => s.id === activeTab) ?? MARKET_SERIES[0];
  const { coords, linePath, areaPath } = buildChartGeometry(series.points);
  const focusedPoint =
    hoveredIdx !== null
      ? series.points[hoveredIdx]
      : series.points[series.points.length - 1];

  const handleTabChange = (tabId: MarketTabId) => {
    setActiveTab(tabId);
    setHoveredIdx(null);
    onSelectWidget(tabId);
  };

  return (
    <div
      ref={chartRef}
      className="mt-10 overflow-hidden rounded-2xl border border-linen-border bg-linen-surface dark:border-forest-border dark:bg-forest-surface"
    >
      {/* Top Bar of Chart Module */}
      <div className="flex flex-col justify-between gap-4 border-b border-linen-border p-6 sm:flex-row sm:items-center sm:px-8 dark:border-forest-border">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-brass-subtle dark:text-sage-accent">
            <TrendingUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>نمایشگر گرافیکی بازارهای مالی</span>
          </div>
          <h3 className="mt-1.5 text-lg font-bold text-ink-primary sm:text-xl dark:text-cream-ink">
            {series.widgetTitle}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="انتخاب بازار مالی برای نمودار"
            className="inline-flex items-center gap-1 rounded-xl border border-linen-border bg-linen-canvas p-1 dark:border-forest-border dark:bg-forest-canvas"
          >
            {MARKET_SERIES.map((tab) => {
              const isSelected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(tab.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    isSelected
                      ? 'bg-forest-accent text-linen-canvas dark:bg-linen-cta dark:text-forest-canvas'
                      : 'text-ink-secondary hover:text-ink-primary dark:text-cream-muted dark:hover:text-cream-ink'
                  }`}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setReplaySeed((s) => s + 1)}
            aria-label="بازپخش انیمیشن نمودار"
            title="بازپخش انیمیشن نمودار"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-linen-border bg-linen-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary whitespace-nowrap transition-colors hover:bg-linen-muted hover:text-ink-primary dark:border-forest-border dark:bg-forest-canvas dark:text-cream-muted dark:hover:bg-forest-elevated dark:hover:text-cream-ink"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">بازپخش</span>
          </button>
        </div>
      </div>

      {/* Main Engineering Chart Canvas */}
      <div className="bg-tech-grid p-6 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Metric Summary Side */}
          <div className="lg:col-span-4">
            <p className="text-xs text-ink-secondary dark:text-cream-muted">
              {series.deltaLabel}
            </p>
            <p className="mt-2 text-3xl font-extrabold tabular-nums tracking-tight text-forest-accent sm:text-4xl dark:text-sage-accent">
              {series.headlineMetric}
            </p>
            <p className="mt-3 text-sm leading-[1.8] text-ink-secondary dark:text-cream-muted">
              {series.subtitle}
            </p>

            {/* Focused Interactive Point Readout */}
            <div className="mt-6 rounded-xl border border-linen-border bg-linen-surface/95 p-4 dark:border-forest-border dark:bg-forest-canvas/90">
              <div className="flex items-center justify-between gap-3 text-xs text-ink-secondary dark:text-cream-muted">
                <span>نقطه انتخابی روی نمودار</span>
                <span className="font-mono tabular-nums">{focusedPoint.label}</span>
              </div>
              <p className="mt-1.5 text-base font-bold tabular-nums text-ink-primary dark:text-cream-ink">
                {focusedPoint.displayValue}
              </p>
            </div>
          </div>

          {/* Animated SVG Curve + Volume Bars */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-linen-border bg-linen-surface/95 p-4 sm:p-5 dark:border-forest-border dark:bg-forest-canvas/90">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-secondary dark:text-cream-muted">
                <span>{series.unitNote}</span>
                <span>برای جزئیات، نشانگر را روی نقاط نمودار ببرید</span>
              </div>

              <svg
                key={`${activeTab}-${replaySeed}`}
                viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label={`نمودار متحرک ${series.tabLabel}`}
              >
                <defs>
                  <linearGradient id={`raynaArea-${activeTab}`} x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="currentColor"
                      stopOpacity="0.22"
                    />
                    <stop
                      offset="100%"
                      stopColor="currentColor"
                      stopOpacity="0.0"
                    />
                  </linearGradient>
                </defs>

                {/* Horizontal engineering hairlines */}
                {[0.25, 0.5, 0.75, 1].map((lineRatio) => {
                  const y =
                    PAD_TOP + lineRatio * (CHART_HEIGHT - PAD_TOP - PAD_BOTTOM);
                  return (
                    <line
                      key={lineRatio}
                      x1={PAD_X}
                      x2={CHART_WIDTH - PAD_X}
                      y1={y}
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity="0.1"
                      strokeDasharray="3 4"
                      className="text-ink-primary dark:text-cream-ink"
                    />
                  );
                })}

                {/* Area fill under the line */}
                <motion.path
                  d={areaPath}
                  fill={`url(#raynaArea-${activeTab})`}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="text-forest-accent dark:text-sage-accent"
                />

                {/* Animated Vector Stroke drawing on scroll */}
                <motion.path
                  d={linePath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={
                    isInView
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0.2 }
                  }
                  transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  className="text-forest-accent dark:text-sage-accent"
                />

                {/* Interactive Staggered Data Nodes */}
                {coords.map((coord, idx) => {
                  const isFocused =
                    hoveredIdx === idx ||
                    (hoveredIdx === null && idx === coords.length - 1);
                  return (
                    <g
                      key={coord.point.label}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      onClick={() => setHoveredIdx(idx)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${coord.point.label}: ${coord.point.displayValue}`}
                      className="cursor-pointer outline-none"
                    >
                      <circle cx={coord.x} cy={coord.y} r={14} fill="transparent" />
                      <motion.circle
                        cx={coord.x}
                        cy={coord.y}
                        r={isFocused ? 5.5 : 3.5}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={
                          isInView
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0, opacity: 0 }
                        }
                        transition={{
                          duration: 0.35,
                          delay: 0.25 + idx * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={
                          isFocused
                            ? 'fill-forest-accent stroke-linen-surface stroke-2 dark:fill-sage-accent dark:stroke-forest-canvas'
                            : 'fill-linen-surface stroke-forest-accent stroke-2 dark:fill-forest-canvas dark:stroke-sage-accent'
                        }
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Scroll-Completing Activity Bars & Axis Labels */}
              <div
                key={`bars-${activeTab}-${replaySeed}`}
                className="mt-3 grid grid-cols-7 gap-2 border-t border-linen-border pt-3 dark:border-forest-border"
              >
                {series.points.map((pt, idx) => {
                  const isFocused =
                    hoveredIdx === idx ||
                    (hoveredIdx === null && idx === series.points.length - 1);
                  return (
                    <button
                      key={pt.label}
                      type="button"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() => setHoveredIdx(idx)}
                      className="flex flex-col items-center gap-1.5 text-center outline-none"
                    >
                      <div className="flex h-8 w-full max-w-[26px] items-end justify-center rounded-sm bg-linen-muted/70 p-0.5 dark:bg-forest-elevated/70">
                        <motion.div
                          initial={{ scaleY: 0 }}
                          animate={
                            isInView ? { scaleY: pt.activity } : { scaleY: 0 }
                          }
                          transition={{
                            duration: 0.75,
                            delay: 0.2 + idx * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`h-full w-full origin-bottom rounded-[2px] ${
                            isFocused
                              ? 'bg-forest-accent dark:bg-sage-accent'
                              : 'bg-forest-accent/35 dark:bg-sage-accent/35'
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[11px] tabular-nums ${
                          isFocused
                            ? 'font-bold text-ink-primary dark:text-cream-ink'
                            : 'text-ink-secondary dark:text-cream-muted'
                        }`}
                      >
                        {pt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
