import React from 'react';
import { ArrowLeft, Shirt } from 'lucide-react';
import { BRAND_MEDIA } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-end lg:items-center overflow-hidden bg-[#191B1D]"
    >
      {/* Full-bleed cinematic campaign photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={BRAND_MEDIA.heroRunway}
          alt="کمپین مد مردانه لوکس ایرانیان — مدل با کت‌وشلوار دابل‌برست ذغالی در رواق سنگی"
          loading="eager"
          className="h-full w-full object-cover object-[66%_18%] md:object-[64%_20%] lg:object-center"
          fallbackLabel="کمپین رسمی ایرانیان"
        />
        {/* Measured scrim: preserves unobstructed model on the right while securing WCAG AA contrast on text */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(19,21,23,0.88) 0%, rgba(19,21,23,0.68) 40%, rgba(19,21,23,0.16) 72%, rgba(19,21,23,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(0deg, rgba(19,21,23,0.92) 0%, rgba(19,21,23,0.52) 48%, rgba(19,21,23,0.24) 100%)',
          }}
        />
      </div>

      {/* Content block placed on the atmospheric left colonnade so the hero model stands unobstructed on the right */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] px-5 pt-28 pb-16 md:px-8 lg:px-12 lg:py-28">
        <div dir="rtl" className="max-w-xl text-right lg:mr-auto lg:ml-0 animate-fade-up">
          {/* Quiet unboxed kicker */}
          <div className="flex items-center gap-3 text-[13px] font-medium text-[#C4A57E]">
            <span className="h-px w-8 bg-[#A98760]" aria-hidden="true" />
            <span>کالکشن پاییز و زمستان</span>
            <span className="text-[#89857D]" aria-hidden="true">·</span>
            <span dir="ltr" className="font-latin tracking-[0.22em] text-[#E8E1D5]/80 text-[12px]">
              IRANIAN
            </span>
          </div>

          <h1
            className="mt-5 font-extrabold leading-[1.22] tracking-tight text-[#E8E1D5]"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 4rem)',
              textWrap: 'balance',
            }}
          >
            قدرت استایل، امضای شخصیت توست
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-[1.9] text-[#E8E1D5]/82 md:text-[17px]">
            ایرانیان؛ انتخابی فراتر از پوشش، برای مردانی که حضورشان دیده می‌شود.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#products"
              className="group inline-flex h-12 items-center justify-center gap-3 bg-[#A98760] px-7 text-[14px] font-bold text-[#191B1D] transition-all duration-200 hover:bg-[#C4A57E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E1D5] whitespace-nowrap"
            >
              <span>مشاهده کالکشن</span>
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            </a>

            <a
              href="#fitting-room"
              className="inline-flex h-12 items-center justify-center gap-2.5 border border-[#E8E1D5]/40 bg-[#191B1D]/45 px-7 text-[14px] font-medium text-[#E8E1D5] backdrop-blur-xs transition-all duration-200 hover:border-[#C4A57E] hover:text-[#C4A57E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A57E] whitespace-nowrap"
            >
              <Shirt className="h-4 w-4 text-[#C4A57E]" strokeWidth={1.6} />
              <span>ورود به اتاق پرو مجازی</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle architectural bottom edge transition & scroll anchor */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A98760]/45 to-transparent" />
      <a
        href="#categories"
        aria-label="رفتن به دسته‌بندی‌ها"
        className="hidden md:flex absolute bottom-7 right-8 lg:right-12 z-10 items-center gap-2.5 text-[12px] text-[#E8E1D5]/70 transition-colors hover:text-[#C4A57E]"
      >
        <span className="h-6 w-px bg-[#A98760]/70" />
        <span>کاوش در کلکسیون</span>
      </a>
    </section>
  );
};
