import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface CategoriesSectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const handleSelect = (id: Exclude<CategoryId, 'all'>) => {
    onSelectCategory(id);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="categories"
      className="surface-graphite-gradient relative border-t border-[#A98760]/25 py-20 text-[#E8E1D5] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-[#E8E1D5]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-semibold tracking-wide text-[#C4A57E]">
              دسته‌بندی‌های منتخب
            </p>
            <h2
              className="mt-2 text-[26px] font-bold tracking-tight text-[#E8E1D5] md:text-[38px]"
              style={{ textWrap: 'balance' }}
            >
              معماری کمد لباس مردانه
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-[1.85] text-[#E8E1D5]/74">
            از دوخت رسمی و کت‌وشلوارهای خوش‌فرم تا بافت‌های لطیف مرینوس و اکسسوری‌های برنزی؛ با
            انتخاب هر دسته، آثار مرتبط نمایش داده می‌شوند.
          </p>
        </div>

        {/* Full-bleed photorealistic lookbook cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-5">
          {CATEGORIES.map((category, idx) => {
            const isSelected = activeCategory === category.id;
            const isHeroSpan = idx === 0;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelect(category.id)}
                className={`group relative overflow-hidden border text-right transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A57E] ${
                  isHeroSpan
                    ? 'col-span-2 aspect-[16/10] sm:aspect-[16/9] lg:col-span-2 lg:aspect-[16/9.6]'
                    : 'col-span-1 aspect-[3/4]'
                } ${
                  isSelected
                    ? 'border-[#C4A57E] shadow-[0_0_0_1px_rgba(196,165,126,0.45)]'
                    : 'border-[#E8E1D5]/14 hover:border-[#A98760]/80'
                }`}
              >
                <SafeImage
                  src={category.image}
                  alt={category.imageAlt}
                  className={`h-full w-full object-cover ${
                    category.imagePosition ?? 'object-center'
                  } transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                  fallbackLabel={category.title}
                />

                {/* Dramatic atmospheric scrim for razor-sharp typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111315]/92 via-[#111315]/32 to-[#111315]/10 transition-opacity duration-300 group-hover:opacity-95"
                />

                <span
                  dir="ltr"
                  className="pointer-events-none absolute top-3.5 left-4 font-latin text-[11px] tracking-[0.22em] text-[#E8E1D5]/75 drop-shadow-sm"
                >
                  {category.english}
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                  <div>
                    <h3 className="text-[16px] font-bold text-[#E8E1D5] md:text-[20px]">
                      {category.title}
                    </h3>
                    <p className="mt-1 hidden text-[12px] leading-relaxed text-[#E8E1D5]/78 sm:block">
                      {category.caption}
                    </p>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border backdrop-blur-xs transition-all duration-200 ${
                      isSelected
                        ? 'border-[#C4A57E] bg-[#A98760] text-[#191B1D]'
                        : 'border-[#E8E1D5]/30 bg-[#191B1D]/55 text-[#E8E1D5] group-hover:border-[#A98760] group-hover:bg-[#A98760] group-hover:text-[#191B1D]'
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
