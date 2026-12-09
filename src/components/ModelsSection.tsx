import {
  BodyMaterial,
  COMPARISON_ROWS,
  DeviceSize,
  OrderDraft,
  RaynaModel,
} from '../config/raynaConfig';

interface ModelsSectionProps {
  draft: OrderDraft;
  onUpdateDraft: (partial: Partial<OrderDraft>) => void;
  onRequestConsultation: () => void;
  onRequestCatalog: () => void;
}

const MODEL_OPTIONS: RaynaModel[] = ['راینا لایت', 'راینا پلاس'];
const MATERIAL_OPTIONS: BodyMaterial[] = ['چوبی', 'پلکسی'];
const SIZE_OPTIONS: DeviceSize[] = ['کوچک', 'بزرگ'];

export function ModelsSection({
  draft,
  onUpdateDraft,
  onRequestConsultation,
  onRequestCatalog,
}: ModelsSectionProps) {
  return (
    <section
      id="models"
      className="border-t border-[#D4A857]/10 bg-[#112E23] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Right-aligned bold section heading */}
        <div className="text-right">
          <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.32] text-[#F5EFE4]">
            راینا؛ متناسب با بودجه و سلیقه سازمان شما
          </h2>
          <p className="mt-4 text-lg font-semibold text-[#D4A857]">انواع مدل:</p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Clean, refined comparison table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#D4A857]/20 bg-[#0C241B]">
              <table className="w-full border-collapse text-right tabular-nums">
                <thead>
                  <tr className="border-b border-[#D4A857]/18 bg-[#15382B]/70">
                    <th
                      scope="col"
                      className="px-5 py-4 text-sm font-bold text-[#F5EFE4] sm:px-6 sm:text-base"
                    >
                      ویژگی
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-center text-sm font-bold text-[#F5EFE4] sm:px-6 sm:text-base"
                    >
                      راینا لایت
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-center text-sm font-bold text-[#D4A857] sm:px-6 sm:text-base"
                    >
                      راینا پلاس
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4A857]/12 text-[15px] sm:text-base">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-[#15382B]/35"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 font-semibold text-[#F5EFE4] sm:px-6"
                      >
                        {row.feature}
                      </th>
                      <td className="px-5 py-4 text-center text-[#AFC4B9] sm:px-6">
                        {row.lite}
                      </td>
                      <td className="px-5 py-4 text-center font-semibold text-[#F5EFE4] sm:px-6">
                        {row.plus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Budget & Customization Selector Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#D4A857]/18 bg-[#0C241B] p-6 text-right sm:p-7">
              <h3 className="text-lg font-bold text-[#F5EFE4]">
                امکان انتخاب متناسب با سلیقه و بودجه سازمان:
              </h3>

              <ul className="mt-4 space-y-2.5 text-[15px] text-[#AFC4B9]">
                <li className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C49A6C]"
                    aria-hidden="true"
                  />
                  <span>بدنه چوبی یا پلکسی</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C49A6C]"
                    aria-hidden="true"
                  />
                  <span>ابعاد کوچک یا بزرگ</span>
                </li>
              </ul>

              {/* Functional pre-selection controls that carry straight into the order page */}
              <div className="mt-6 space-y-4 border-t border-[#D4A857]/14 pt-5">
                <div>
                  <span className="block text-xs font-medium text-[#AFC4B9]">
                    مدل پیشنهادی شما
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {MODEL_OPTIONS.map((model) => {
                      const active = draft.model === model;
                      return (
                        <button
                          key={model}
                          type="button"
                          onClick={() => onUpdateDraft({ model })}
                          className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                            active
                              ? 'bg-[#D4A857] font-bold text-[#07150F]'
                              : 'border border-[#D4A857]/20 bg-[#122D22] text-[#F5EFE4] hover:border-[#D4A857]/55'
                          }`}
                        >
                          {model}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#AFC4B9]">
                    جنس بدنه
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {MATERIAL_OPTIONS.map((material) => {
                      const active = draft.bodyMaterial === material;
                      return (
                        <button
                          key={material}
                          type="button"
                          onClick={() => onUpdateDraft({ bodyMaterial: material })}
                          className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                            active
                              ? 'bg-[#D4A857] font-bold text-[#07150F]'
                              : 'border border-[#D4A857]/20 bg-[#122D22] text-[#F5EFE4] hover:border-[#D4A857]/55'
                          }`}
                        >
                          بدنه {material}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#AFC4B9]">
                    ابعاد دستگاه
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {SIZE_OPTIONS.map((size) => {
                      const active = draft.size === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => onUpdateDraft({ size })}
                          className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                            active
                              ? 'bg-[#D4A857] font-bold text-[#07150F]'
                              : 'border border-[#D4A857]/20 bg-[#122D22] text-[#F5EFE4] hover:border-[#D4A857]/55'
                          }`}
                        >
                          ابعاد {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTAs & Closing Note */}
        <div className="mt-12 flex flex-col items-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onRequestConsultation}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#D4A857] px-7 py-3.5 text-base font-bold text-[#07150F] shadow-lg shadow-black/25 transition-colors duration-200 hover:bg-[#E2BA6F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#112E23]"
            >
              درخواست مشاوره
            </button>

            <button
              type="button"
              onClick={onRequestCatalog}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg border border-[#F5EFE4]/25 bg-transparent px-7 py-3.5 text-base font-medium text-[#F5EFE4] transition-colors duration-200 hover:border-[#D4A857]/60 hover:bg-[#0C241B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857]"
            >
              درخواست کاتالوگ
            </button>
          </div>

          <p className="mt-10 max-w-2xl text-base leading-relaxed text-[#AFC4B9]">
            برای دریافت قیمت متناسب با تعداد سفارش و انتخاب مدل موردنظر، با
            کارشناسان راینا در ارتباط باشید.
          </p>
        </div>
      </div>
    </section>
  );
}
