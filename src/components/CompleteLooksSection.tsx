import React from 'react';
import { ArrowLeft, ShoppingBag, Sliders } from 'lucide-react';
import {
  COMPLETE_LOOKS,
  getLookPricing,
  getProductById,
  type CompleteLook,
} from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

interface CompleteLooksSectionProps {
  onLoadLookToFittingRoom: (look: CompleteLook) => void;
  onAddSetToCart: (look: CompleteLook) => void;
}

export const CompleteLooksSection: React.FC<CompleteLooksSectionProps> = ({
  onLoadLookToFittingRoom,
  onAddSetToCart,
}) => {
  return (
    <section
      id="looks"
      className="surface-charcoal-gradient relative border-t border-[#A98760]/25 py-20 text-[#E8E1D5] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-[#E8E1D5]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-semibold text-[#C4A57E]">
              پیشنهاد استایلیست‌های ایرانیان
            </p>
            <h2
              className="mt-2 text-[26px] font-bold tracking-tight text-[#E8E1D5] md:text-[36px]"
              style={{ textWrap: 'balance' }}
            >
              ست‌های کامل و هماهنگ
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-[1.85] text-[#E8E1D5]/72">
            چهار ترکیب کامل از رسمی تا ضیافت شبانه؛ می‌توانید کل ست را یکجا به سبد بیفزایید یا آن را
            مستقیماً وارد اتاق پرو مجازی کنید و به سلیقه خود تغییر دهید.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {COMPLETE_LOOKS.map((look, index) => {
            const { original, discounted } = getLookPricing(look);
            return (
              <article
                key={look.id}
                className="group flex flex-col overflow-hidden border border-[#E8E1D5]/12 bg-[#202326] transition-colors duration-300 hover:border-[#A98760]/55 lg:grid lg:grid-cols-12"
              >
                {/* Campaign portrait */}
                <div className="relative aspect-[3/4] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[470px]">
                  <SafeImage
                    src={look.image}
                    alt={look.imageAlt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    fallbackLabel={look.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191B1D]/75 via-transparent to-transparent lg:hidden" />
                  <span
                    dir="ltr"
                    className="absolute top-4 left-4 bg-[#191B1D]/82 px-2.5 py-1 font-latin text-[11px] tracking-[0.2em] text-[#C4A57E]"
                  >
                    LOOK 0{index + 1}
                  </span>
                </div>

                {/* Curated breakdown */}
                <div className="flex flex-col justify-between p-6 lg:col-span-6 lg:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-[12px] text-[#C4A57E]">
                      <span>{look.occasion}</span>
                      <span className="text-[#89857D]">·</span>
                      <span dir="ltr" className="font-latin text-[#E8E1D5]/60">
                        {look.english}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-[22px] font-bold text-[#E8E1D5]">{look.title}</h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.85] text-[#E8E1D5]/74">
                      {look.description}
                    </p>

                    {/* Included garments list */}
                    <div className="mt-6 border-t border-[#E8E1D5]/12 pt-4">
                      <p className="mb-3 text-[12px] font-medium text-[#A98760]">
                        اقلام این استایل ({toPersianDigits(look.productIds.length)} قطعه)
                      </p>
                      <ul className="divide-y divide-[#E8E1D5]/8">
                        {look.productIds.map((pid) => {
                          const p = getProductById(pid);
                          if (!p) return null;
                          return (
                            <li
                              key={pid}
                              className="flex items-center justify-between gap-3 py-2 text-[13px]"
                            >
                              <span className="text-[#E8E1D5]/90 truncate">{p.name}</span>
                              <span className="shrink-0 text-[#B6B0A6] tabular-nums-fa text-[12px]">
                                {formatToman(p.price)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  {/* Pricing & Actions */}
                  <div className="mt-7 border-t border-[#E8E1D5]/12 pt-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-[11px] text-[#A98760]">
                          قیمت ست ({toPersianDigits(look.setDiscountPercent)}٪ تخفیف نمایشی)
                        </span>
                        <div className="mt-0.5 text-[18px] font-bold text-[#E8E1D5] tabular-nums-fa">
                          {formatToman(discounted)}
                        </div>
                      </div>
                      <span className="text-[12px] text-[#89857D] line-through tabular-nums-fa">
                        {formatToman(original)}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => onAddSetToCart(look)}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 bg-[#A98760] px-4 text-[13px] font-bold text-[#191B1D] transition-colors hover:bg-[#C4A57E]"
                      >
                        <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
                        <span>افزودن کل ست به سبد</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onLoadLookToFittingRoom(look)}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 border border-[#E8E1D5]/28 bg-transparent px-4 text-[13px] font-medium text-[#E8E1D5] transition-colors hover:border-[#C4A57E] hover:text-[#C4A57E]"
                      >
                        <Sliders className="h-4 w-4 text-[#C4A57E]" strokeWidth={1.6} />
                        <span>مشاهده و تغییر این استایل</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
