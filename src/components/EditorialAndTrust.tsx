import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { BRAND_MEDIA, TRUST_PILLARS } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const EditorialAndTrust: React.FC = () => {
  return (
    <>
      {/* Editorial Fashion Story */}
      <section
        id="about"
        className="surface-ivory-gradient relative border-t border-[#191B1D]/10 py-20 text-[#191B1D] md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial tailoring photograph */}
            <div className="relative lg:col-span-6">
              <div className="relative aspect-[4/3] h-full w-full overflow-hidden border border-[#191B1D]/12 bg-[#191B1D] lg:aspect-auto">
                <SafeImage
                  src={BRAND_MEDIA.editorialCraft}
                  alt="استاد خیاط در آتلیه ایرانیان در حال بررسی دوخت دستی یقه کت پشمی ذغالی"
                  className="h-full w-full object-cover"
                  fallbackLabel="آتلیه دوخت ایرانیان"
                  theme="dark"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-[#66645E]">
                <span>آتلیه طراحی و کنترل دوخت</span>
                <span dir="ltr" className="font-latin tracking-[0.18em]">
                  Craftsmanship · Detail
                </span>
              </div>
            </div>

            {/* Brand Manifesto */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex items-center gap-3 text-[12px] font-semibold text-[#856746]">
                <span className="h-px w-8 bg-[#A98760]" aria-hidden="true" />
                <span>فلسفه برند ایرانیان</span>
              </div>

              <h2
                className="mt-4 text-[28px] font-extrabold leading-[1.35] tracking-tight text-[#191B1D] md:text-[38px]"
                style={{ textWrap: 'balance' }}
              >
                وقار مردانه، حاصل دقیق‌ترین انتخاب‌ها و سکوتِ جزئیات است
              </h2>

              <p className="mt-6 max-w-xl text-[15px] leading-[2] text-[#3F403E]">
                پوشش برای مردی که استاندارد خود را می‌شناسد، تلاشی برای دیده‌شدن با صدای بلند نیست؛
                بلکه زبانی آرام از اعتمادبه‌نفس، نظم ذهنی و احترام به خویشتن است. در ایرانیان، هر
                خط شانه، هر گره دکمه و هر بافت پشم مرینوس بر پایه یک اصل برگزیده می‌شود: ماندگاری
                فراتر از فصل.
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-[2] text-[#3F403E]">
                ما میان اصالت دوخت کلاسیک و سادگی معماری امروز پلی می‌سازیم تا استایل شخصی شما،
                پیش از آنکه سخن بگویید، اعتبار و شخصیتتان را بازتاب دهد.
              </p>

              <div className="mt-9 grid grid-cols-3 gap-5 border-t border-[#191B1D]/15 pt-7 max-w-lg">
                <div>
                  <div className="text-[22px] font-bold text-[#191B1D] tabular-nums-fa">۱۰۰٪</div>
                  <div className="mt-1 text-[12px] text-[#605E59]">الیاف طبیعی منتخب</div>
                </div>
                <div>
                  <div className="text-[22px] font-bold text-[#191B1D] tabular-nums-fa">۹</div>
                  <div className="mt-1 text-[12px] text-[#605E59]">اثر منحصربه‌فرد نمایشی</div>
                </div>
                <div>
                  <div className="text-[22px] font-bold text-[#191B1D] tabular-nums-fa">۴</div>
                  <div className="mt-1 text-[12px] text-[#605E59]">ست کامل پیشنهادی</div>
                </div>
              </div>

              <div className="mt-9">
                <a
                  href="#fitting-room"
                  className="group inline-flex h-12 items-center gap-3 bg-[#191B1D] px-7 text-[14px] font-semibold text-[#E8E1D5] transition-colors hover:bg-[#A98760] hover:text-[#191B1D]"
                >
                  <span>تجربه استایل شخصی در اتاق پرو</span>
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why IRANIAN Trust Section */}
      <section className="surface-graphite-gradient border-t border-[#A98760]/25 py-20 text-[#E8E1D5] md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[#E8E1D5]/12 pb-8">
            <div>
              <p className="text-[12px] font-semibold text-[#C4A57E]">تعهد کیفیت و تجربه</p>
              <h2 className="mt-2 text-[26px] font-bold md:text-[32px]">چرا ایرانیان؟</h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-[1.85] text-[#E8E1D5]/72">
              پنج اصل که هر مرحله از انتخاب تا هماهنگی استایل شما را هدایت می‌کنند.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="flex flex-col border-t border-[#A98760]/35 pt-5"
              >
                <span className="font-latin text-[22px] font-medium text-[#C4A57E] tabular-nums-fa">
                  {pillar.num}
                </span>
                <h3 className="mt-3 text-[16px] font-bold text-[#E8E1D5]">{pillar.title}</h3>
                <p className="mt-2.5 text-[13px] leading-[1.85] text-[#E8E1D5]/72">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
