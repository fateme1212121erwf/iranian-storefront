import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { BrandEmblem } from './BrandEmblem';

export const NewsletterAndFooter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) {
      setStatus('error');
      setErrorMsg('لطفاً نشانی ایمیل خود را وارد کنید.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setStatus('error');
      setErrorMsg('فرمت ایمیل واردشده معتبر نیست.');
      return;
    }
    setStatus('success');
    setErrorMsg('');
    setEmail('');
  };

  return (
    <>
      {/* Newsletter / Brand Closing */}
      <section className="relative overflow-hidden border-t border-[#A98760]/30 bg-[#E8E1D5] py-20 text-[#191B1D] md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[12px] font-semibold text-[#856746]">خبرنامه اختصاصی · پیش‌نمایش محلی</p>
            <h2
              className="mt-3 text-[26px] font-extrabold leading-snug text-[#191B1D] md:text-[36px]"
              style={{ textWrap: 'balance' }}
            >
              نخستین نفری باشید که از کالکشن‌های فصلی ایرانیان باخبر می‌شود
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-[1.9] text-[#4C4D4B]">
              معرفی ست‌های جدید، راهنمای انتخاب رنگ و نکات نگهداری از پارچه‌های فاخر. این فرم فقط
              در سمت مرورگر اعتبارسنجی می‌شود و هیچ ایمیلی ارسال یا ذخیره نمی‌شود.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                نشانی ایمیل
              </label>
              <input
                id="newsletter-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="name@example.com"
                className="h-12 flex-1 border border-[#191B1D]/22 bg-[#F8F5EF] px-4 text-left text-[14px] text-[#191B1D] placeholder:text-[#89857D] focus:border-[#856746] focus:outline-none"
              />
              <button
                type="submit"
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-[#191B1D] px-7 text-[14px] font-semibold text-[#E8E1D5] transition-colors hover:bg-[#A98760] hover:text-[#191B1D] whitespace-nowrap"
              >
                <span>عضویت نمایشی</span>
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </button>
            </form>

            {status === 'error' && (
              <p role="alert" className="mt-3 text-[13px] font-medium text-[#8B2E2E]">
                {errorMsg}
              </p>
            )}

            {status === 'success' && (
              <div
                role="status"
                className="mt-4 inline-flex items-center gap-2 border border-[#856746]/40 bg-[#F5F1E9] px-4 py-2 text-[13px] font-medium text-[#191B1D]"
              >
                <CheckCircle2 className="h-4 w-4 text-[#856746]" />
                <span>ایمیل شما با موفقیت در پیش‌نمایش بررسی شد (ارسالی به سرور انجام نشد).</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="surface-charcoal-gradient border-t border-[#A98760]/30 pt-16 pb-10 text-[#E8E1D5]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 border-b border-[#E8E1D5]/12 pb-14 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <BrandEmblem variant="light" />
              <p className="mt-5 max-w-sm text-[13.5px] leading-[1.95] text-[#E8E1D5]/72">
                خانه مد مردانه ایرانیان؛ تلفیق معماری دوخت کلاسیک، پارچه‌های طبیعی و آرامش لوکس
                معاصر برای مردانی که به اصالت حضور اهمیت می‌دهند.
              </p>
              <p className="mt-4 text-[12px] leading-relaxed text-[#A98760]">
                {BRAND_INFO.supportNote}
              </p>
            </div>

            {/* Quick navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-bold text-[#C4A57E]">دسترسی سریع</h3>
              <ul className="mt-5 space-y-3 text-[13.5px] text-[#E8E1D5]/78">
                <li><a href="#home" className="transition-colors hover:text-[#C4A57E]">خانه</a></li>
                <li><a href="#categories" className="transition-colors hover:text-[#C4A57E]">دسته‌بندی‌ها</a></li>
                <li><a href="#products" className="transition-colors hover:text-[#C4A57E]">محصولات</a></li>
                <li><a href="#looks" className="transition-colors hover:text-[#C4A57E]">ست‌های پیشنهادی</a></li>
                <li><a href="#fitting-room" className="transition-colors hover:text-[#C4A57E]">اتاق پرو مجازی</a></li>
                <li><a href="#about" className="transition-colors hover:text-[#C4A57E]">درباره ما</a></li>
              </ul>
            </div>

            {/* Contact demo details */}
            <div className="lg:col-span-4">
              <h3 className="text-[13px] font-bold text-[#C4A57E]">اطلاعات تماس (نمایشی)</h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-[#E8E1D5]/78">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A98760]" />
                  <span>{BRAND_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#A98760]" />
                  <span dir="ltr" className="tabular-nums-fa">{BRAND_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#A98760]" />
                  <span dir="ltr">{BRAND_INFO.email}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#A98760]" />
                  <span>{BRAND_INFO.hours}</span>
                </li>
              </ul>
            </div>

            {/* Social demo links */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-bold text-[#C4A57E]">شبکه‌های اجتماعی</h3>
              <ul className="mt-5 space-y-3 text-[13.5px] text-[#E8E1D5]/78">
                {BRAND_INFO.socials.map((soc) => (
                  <li key={soc.label}>
                    <a
                      href="#home"
                      className="flex items-center justify-between gap-2 transition-colors hover:text-[#C4A57E]"
                    >
                      <span>{soc.label}</span>
                      <span dir="ltr" className="text-[11px] text-[#89857D]">
                        {soc.handle}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[12px] text-[#89857D] sm:flex-row">
            <p>© ۱۴۰۵ ایرانیان (IRANIAN). تمامی حقوق طراحی این نسخه نمایشی محفوظ است.</p>
            <p className="font-latin tracking-[0.22em] text-[#C4A57E]/75" dir="ltr">
              MODERN ROYAL MENSWEAR
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
