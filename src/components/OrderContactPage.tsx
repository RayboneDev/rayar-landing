import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BodyMaterial,
  DeviceSize,
  OrderDraft,
  OrderRequestType,
  RAYNA_CONTACT,
  RaynaModel,
} from '../config/raynaConfig';

interface OrderContactPageProps {
  draft: OrderDraft;
  onUpdateDraft: (partial: Partial<OrderDraft>) => void;
  onBackToLanding: () => void;
}

interface FormErrors {
  organization?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

const REQUEST_LABELS: Record<OrderRequestType, string> = {
  order: 'ثبت سفارش سازمانی',
  consultation: 'درخواست مشاوره',
  catalog: 'درخواست کاتالوگ',
};

const QUANTITY_OPTIONS = [
  '۱۰ تا ۳۰ عدد',
  '۳۰ تا ۱۰۰ عدد',
  '۱۰۰ تا ۳۰۰ عدد',
  'بیش از ۳۰۰ عدد',
];

const MODEL_CHOICES: RaynaModel[] = ['راینا لایت', 'راینا پلاس', 'هر دو مدل'];
const MATERIAL_CHOICES: BodyMaterial[] = ['چوبی', 'پلکسی'];
const SIZE_CHOICES: DeviceSize[] = ['کوچک', 'بزرگ'];

function normalizeDigits(input: string): string {
  const persian = '۰۱۲۳۴۵۶۷۸۹';
  const arabic = '٠١٢٣٤٥٦٧٨٩';
  return input
    .split('')
    .map((ch) => {
      const pIdx = persian.indexOf(ch);
      if (pIdx !== -1) return String(pIdx);
      const aIdx = arabic.indexOf(ch);
      if (aIdx !== -1) return String(aIdx);
      return ch;
    })
    .join('');
}

export function OrderContactPage({
  draft,
  onUpdateDraft,
  onBackToLanding,
}: OrderContactPageProps) {
  const [organization, setOrganization] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(QUANTITY_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const summaryText = useMemo(() => {
    const lines = [
      `سلام وقت بخیر، درخواست ${REQUEST_LABELS[draft.requestType]} راینا:`,
      `• نام سازمان: ${organization.trim() || '—'}`,
      `• نام و نام خانوادگی: ${fullName.trim() || '—'}`,
      `• شماره تماس: ${phone.trim() || '—'}`,
      email.trim() ? `• ایمیل: ${email.trim()}` : null,
      `• مدل انتخابی: ${draft.model}`,
      `• جنس بدنه: ${draft.bodyMaterial}`,
      `• ابعاد: ${draft.size}`,
      `• تعداد تقریبی: ${quantity}`,
      notes.trim() ? `• توضیحات تکمیلی: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }, [draft, organization, fullName, phone, email, quantity, notes]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${RAYNA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      summaryText
    )}`;
  }, [summaryText]);

  const mailtoHref = useMemo(() => {
    const subject = `${REQUEST_LABELS[draft.requestType]} راینا - ${
      organization.trim() || fullName.trim()
    }`;
    return `mailto:${RAYNA_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(summaryText)}`;
  }, [draft.requestType, organization, fullName, summaryText]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (organization.trim().length < 2) {
      nextErrors.organization = 'لطفاً نام سازمان یا شرکت را وارد کنید.';
    }
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
    }
    const cleanPhone = normalizeDigits(phone).replace(/[\s\-()]/g, '');
    if (!/^(\+98|0098|0)?\d{8,11}$/.test(cleanPhone)) {
      nextErrors.phone = 'لطفاً شماره تماس معتبر وارد کنید (مثلاً ۰۹۱۲۳۴۵۶۷۸۹ یا ۰۲۱۸۸۴۵۱۲۳۰).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'فرمت ایمیل واردشده معتبر نیست.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#071912] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Back navigation */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToLanding}
            className="cursor-pointer inline-flex items-center gap-2 text-sm font-medium text-[#AFC4B9] transition-colors hover:text-[#D4A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] rounded-sm"
          >
            <ArrowRight className="h-4 w-4" />
            <span>بازگشت به صفحه اصلی</span>
          </button>
        </div>

        <div className="text-right">
          <h1 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold leading-[1.3] text-[#F5EFE4]">
            تماس با ما و ثبت سفارش سازمانی
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#AFC4B9]">
            مشخصات سفارش یا درخواست خود را ثبت کنید تا خلاصه درخواست آماده ارسال
            مستقیم از طریق واتساپ یا ایمیل به کارشناسان فروش سازمانی راینا شود.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Right Column: Interactive Form or Confirmation Summary */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D4A857]/18 bg-[#0C241B] p-6 sm:p-8">
              {/* Request Type Segmented Control */}
              <div
                role="tablist"
                aria-label="نوع درخواست"
                className="grid grid-cols-1 gap-2 rounded-xl bg-[#071912] p-1.5 sm:grid-cols-3"
              >
                {(['order', 'consultation', 'catalog'] as OrderRequestType[]).map(
                  (type) => {
                    const active = draft.requestType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          onUpdateDraft({ requestType: type });
                          setSubmitted(false);
                        }}
                        className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                          active
                            ? 'bg-[#D4A857] text-[#07150F]'
                            : 'text-[#AFC4B9] hover:text-[#F5EFE4]'
                        }`}
                      >
                        {REQUEST_LABELS[type]}
                      </button>
                    );
                  }
                )}
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="org-name"
                        className="block text-sm font-medium text-[#F5EFE4]"
                      >
                        نام سازمان یا شرکت
                      </label>
                      <input
                        id="org-name"
                        type="text"
                        value={organization}
                        onChange={(e) => {
                          setOrganization(e.target.value);
                          if (errors.organization) {
                            setErrors((prev) => ({ ...prev, organization: undefined }));
                          }
                        }}
                        placeholder="مثلاً گروه فناوری پارس"
                        className="mt-2 w-full rounded-lg border border-[#D4A857]/22 bg-[#071912] px-4 py-3 text-sm text-[#F5EFE4] placeholder:text-[#AFC4B9]/45 focus:border-[#D4A857] focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
                      />
                      {errors.organization && (
                        <p className="mt-1.5 text-xs text-[#F4B4A0]">
                          {errors.organization}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-sm font-medium text-[#F5EFE4]"
                      >
                        نام و نام خانوادگی
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder="مثلاً سارا احمدی"
                        className="mt-2 w-full rounded-lg border border-[#D4A857]/22 bg-[#071912] px-4 py-3 text-sm text-[#F5EFE4] placeholder:text-[#AFC4B9]/45 focus:border-[#D4A857] focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#F4B4A0]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone-input"
                        className="block text-sm font-medium text-[#F5EFE4]"
                      >
                        شماره تماس
                      </label>
                      <input
                        id="phone-input"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="09123456789"
                        className="mt-2 w-full rounded-lg border border-[#D4A857]/22 bg-[#071912] px-4 py-3 text-left text-sm tabular-nums text-[#F5EFE4] placeholder:text-[#AFC4B9]/45 focus:border-[#D4A857] focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#F4B4A0]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email-input"
                        className="block text-sm font-medium text-[#F5EFE4]"
                      >
                        ایمیل سازمانی (اختیاری)
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        dir="ltr"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="name@company.ir"
                        className="mt-2 w-full rounded-lg border border-[#D4A857]/22 bg-[#071912] px-4 py-3 text-left text-sm text-[#F5EFE4] placeholder:text-[#AFC4B9]/45 focus:border-[#D4A857] focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#F4B4A0]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Product configuration selectors */}
                  <div className="grid grid-cols-1 gap-5 border-t border-[#D4A857]/12 pt-5 sm:grid-cols-2">
                    <div>
                      <span className="block text-sm font-medium text-[#F5EFE4]">
                        مدل موردنظر
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {MODEL_CHOICES.map((model) => (
                          <button
                            key={model}
                            type="button"
                            onClick={() => onUpdateDraft({ model })}
                            className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                              draft.model === model
                                ? 'bg-[#D4A857] text-[#07150F]'
                                : 'border border-[#D4A857]/20 bg-[#112E23] text-[#F5EFE4] hover:border-[#D4A857]/60'
                            }`}
                          >
                            {model}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quantity-select"
                        className="block text-sm font-medium text-[#F5EFE4]"
                      >
                        تعداد تقریبی سفارش
                      </label>
                      <select
                        id="quantity-select"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="mt-2 w-full rounded-lg border border-[#D4A857]/22 bg-[#071912] px-4 py-2.5 text-sm text-[#F5EFE4] focus:border-[#D4A857] focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
                      >
                        {QUANTITY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#071912]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <span className="block text-sm font-medium text-[#F5EFE4]">
                        جنس بدنه
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {MATERIAL_CHOICES.map((mat) => (
                          <button
                            key={mat}
                            type="button"
                            onClick={() => onUpdateDraft({ bodyMaterial: mat })}
                            className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                              draft.bodyMaterial === mat
                                ? 'bg-[#D4A857] text-[#07150F]'
                                : 'border border-[#D4A857]/20 bg-[#112E23] text-[#F5EFE4] hover:border-[#D4A857]/60'
                            }`}
                          >
                            بدنه {mat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#F5EFE4]">
                        ابعاد دستگاه
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {SIZE_CHOICES.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => onUpdateDraft({ size: sz })}
                            className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                              draft.size === sz
                                ? 'bg-[#D4A857] text-[#07150F]'
                                : 'border border-[#D4A857]/20 bg-[#112E23] text-[#F5EFE4] hover:border-[#D4A857]/60'
                            }`}
                          >
                            ابعاد {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes-input"
                      className="block text-sm font-medium text-[#F5EFE4]"
                    >
                      توضیحات، پیام اختصاصی یا زمان تحویل مدنظر (اختیاری)
                    </label>
                    <textarea
                      id="notes-input"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="مثلاً نیاز به حک لوگوی سازمان روی بدنه چوبی و تحویل تا پایان ماه..."
                      className="mt-2 w-full rounded-lg border border-[#D4A857]/22 bg-[#071912] px-4 py-3 text-sm text-[#F5EFE4] placeholder:text-[#AFC4B9]/45 focus:border-[#D4A857] focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="cursor-pointer w-full rounded-lg bg-[#D4A857] px-6 py-3.5 text-base font-bold text-[#07150F] shadow-lg shadow-black/25 transition-colors duration-200 hover:bg-[#E2BA6F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C241B]"
                  >
                    آماده‌سازی و ارسال {REQUEST_LABELS[draft.requestType]}
                  </button>
                </form>
              ) : (
                <div className="mt-7 space-y-6 text-right">
                  <div className="rounded-xl border border-[#D4A857]/35 bg-[#112E23] p-5">
                    <div className="flex items-center gap-2.5 text-[#D4A857]">
                      <Check className="h-5 w-5 shrink-0" />
                      <h2 className="text-lg font-bold text-[#F5EFE4]">
                        درخواست شما آماده ارسال است
                      </h2>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#AFC4B9]">
                      می‌توانید متن آماده زیر را مستقیماً از طریق واتساپ یا ایمیل
                      برای کارشناسان راینا ارسال کنید.
                    </p>

                    <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-[#D4A857]/15 bg-[#071912] p-4 font-sans text-sm leading-7 text-[#F5EFE4]">
                      {summaryText}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D4A857] px-5 py-3.5 text-sm font-bold text-[#07150F] transition-colors hover:bg-[#E2BA6F]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>ارسال مستقیم در واتساپ</span>
                    </a>

                    <a
                      href={mailtoHref}
                      className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#F5EFE4]/25 bg-[#112E23] px-5 py-3.5 text-sm font-semibold text-[#F5EFE4] transition-colors hover:border-[#D4A857]/60 hover:bg-[#15382B]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>ارسال با ایمیل</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4A857]/12 pt-4">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="cursor-pointer inline-flex items-center gap-2 text-sm font-medium text-[#D4A857] transition-colors hover:text-[#E2BA6F]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>متن درخواست کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>کپی متن درخواست</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer text-sm font-medium text-[#AFC4B9] transition-colors hover:text-[#F5EFE4]"
                    >
                      ویرایش اطلاعات فرم
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Left Column: Direct Contact Details Card */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#D4A857]/18 bg-[#0C241B] p-6 text-right sm:p-8">
              <h2 className="text-xl font-bold text-[#F5EFE4]">
                راه‌های ارتباط مستقیم با فروش سازمانی
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#AFC4B9]">
                برای استعلام قیمت بر اساس تیراژ، دریافت نمونه فیزیکی یا هماهنگی
                حک اختصاصی لوگو، همه‌روزه پاسخ‌گوی شما هستیم.
              </p>

              <dl className="mt-7 space-y-5 divide-y divide-[#D4A857]/12 text-sm">
                <div className="flex items-start justify-between gap-4 pt-1">
                  <dt className="flex items-center gap-2 text-[#AFC4B9]">
                    <Phone className="h-4 w-4 text-[#D4A857]" />
                    <span>تلفن دفتر فروش</span>
                  </dt>
                  <dd>
                    <a
                      href={RAYNA_CONTACT.phoneHref}
                      dir="ltr"
                      className="font-semibold tabular-nums text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                    >
                      {RAYNA_CONTACT.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <dt className="flex items-center gap-2 text-[#AFC4B9]">
                    <MessageCircle className="h-4 w-4 text-[#D4A857]" />
                    <span>واتساپ سازمانی</span>
                  </dt>
                  <dd>
                    <a
                      href={`https://wa.me/${RAYNA_CONTACT.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="font-semibold tabular-nums text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                    >
                      {RAYNA_CONTACT.mobileDisplay}
                    </a>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <dt className="flex items-center gap-2 text-[#AFC4B9]">
                    <Mail className="h-4 w-4 text-[#D4A857]" />
                    <span>ایمیل</span>
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${RAYNA_CONTACT.email}`}
                      dir="ltr"
                      className="font-semibold text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                    >
                      {RAYNA_CONTACT.email}
                    </a>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <dt className="flex items-center gap-2 text-[#AFC4B9]">
                    <Send className="h-4 w-4 text-[#D4A857]" />
                    <span>تلگرام</span>
                  </dt>
                  <dd>
                    <a
                      href={RAYNA_CONTACT.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="font-semibold text-[#F5EFE4] transition-colors hover:text-[#D4A857]"
                    >
                      {RAYNA_CONTACT.telegramHandle}
                    </a>
                  </dd>
                </div>

                <div className="pt-5">
                  <dt className="flex items-center gap-2 text-[#AFC4B9]">
                    <MapPin className="h-4 w-4 text-[#D4A857]" />
                    <span>نشانی دفتر</span>
                  </dt>
                  <dd className="mt-2 leading-relaxed text-[#F5EFE4]">
                    {RAYNA_CONTACT.address}
                  </dd>
                  <p className="mt-2 text-xs text-[#AFC4B9]">
                    ساعات پاسخ‌گویی: {RAYNA_CONTACT.workingHours}
                  </p>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
