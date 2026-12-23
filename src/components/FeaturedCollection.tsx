import React, { useMemo, useState } from 'react';
import { Eye, Heart, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

interface FeaturedCollectionProps {
  activeCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  searchQuery: string;
  onClearSearch: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product, colorId: string) => void;
  onAddToCart: (product: Product, colorId: string, size: string) => void;
}

type SortMode = 'featured' | 'price_asc' | 'price_desc';

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onClearSearch,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) => {
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    });

    if (sortMode === 'price_asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price_desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return list;
  }, [activeCategory, searchQuery, sortMode]);

  const filterTabs: Array<{ id: CategoryId; label: string }> = [
    { id: 'all', label: 'همه آثار' },
    ...CATEGORIES.map((c) => ({ id: c.id as CategoryId, label: c.title })),
  ];

  return (
    <section
      id="products"
      className="surface-runway-obsidian relative border-t border-[#A98760]/25 py-20 text-[#E8E1D5] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        {/* Heading row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-semibold text-[#C4A57E]">
              کالکشن منتخب · عکاسی کمپین واقعی · داده‌های نمایشی
            </p>
            <h2
              className="mt-2 text-[26px] font-bold tracking-tight text-[#E8E1D5] md:text-[38px]"
              style={{ textWrap: 'balance' }}
            >
              آثار برگزیده ایرانیان
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {searchQuery.trim() && (
              <div className="inline-flex items-center gap-2 border border-[#A98760]/50 bg-[#232629] px-3 py-2 text-[12px] text-[#E8E1D5]">
                <span>نتایج جست‌وجو برای «{searchQuery}»</span>
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="پاک کردن جست‌وجو"
                  className="text-[#C4A57E] hover:text-[#E8E1D5]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div className="inline-flex items-center gap-2 border border-[#E8E1D5]/18 bg-[#202326] px-3 py-2">
              <SlidersHorizontal className="h-4 w-4 text-[#C4A57E]" />
              <label htmlFor="catalog-sort" className="sr-only">
                مرتب‌سازی محصولات
              </label>
              <select
                id="catalog-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="bg-[#202326] text-[13px] font-medium text-[#E8E1D5] focus:outline-none cursor-pointer"
              >
                <option value="featured">پیشنهاد استایلیست</option>
                <option value="price_asc">قیمت: کم به زیاد</option>
                <option value="price_desc">قیمت: زیاد به کم</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="فیلتر دسته‌بندی محصولات"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#E8E1D5]/12"
        >
          {filterTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.id)}
                className={`relative shrink-0 whitespace-nowrap px-4 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? 'bg-[#A98760] text-[#191B1D] font-bold'
                    : 'text-[#E8E1D5]/74 hover:bg-[#E8E1D5]/8 hover:text-[#E8E1D5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <span className="mr-auto shrink-0 pr-4 text-[12px] text-[#89857D] tabular-nums-fa">
            {toPersianDigits(filteredProducts.length)} اثر منحصربه‌فرد
          </span>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-14 border border-[#E8E1D5]/14 bg-[#1E2124] px-6 py-16 text-center">
            <p className="text-[17px] font-bold text-[#E8E1D5]">
              محصولی مطابق جست‌وجو یا فیلتر انتخابی یافت نشد
            </p>
            <p className="mt-2 text-[14px] text-[#89857D]">
              می‌توانید عبارت جست‌وجو را تغییر دهید یا تمام دسته‌بندی‌ها را نمایش دهید.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onClearSearch();
              }}
              className="mt-6 inline-flex h-11 items-center justify-center bg-[#A98760] px-6 text-[13px] font-bold text-[#191B1D] transition-colors hover:bg-[#C4A57E]"
            >
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const currentColorId = selectedColors[product.id] ?? product.colors[0].id;
              const currentColor =
                product.colors.find((c) => c.id === currentColorId) ?? product.colors[0];
              const currentSize =
                selectedSizes[product.id] ?? product.sizes[Math.min(1, product.sizes.length - 1)];
              const isWishlisted = wishlistIds.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden border border-[#E8E1D5]/12 bg-gradient-to-b from-[#202326] to-[#17191B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A98760]/70 hover:shadow-[0_22px_50px_rgba(0,0,0,0.45)]"
                >
                  {/* Full-bleed photorealistic studio campaign portrait */}
                  <div className="relative aspect-[3/3.65] w-full overflow-hidden bg-[#121416]">
                    <button
                      type="button"
                      onClick={() => onQuickView(product, currentColor.id)}
                      className="block h-full w-full text-right focus-visible:outline-none"
                      aria-label={`مشاهده سریع ${product.name}`}
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        className={`h-full w-full object-cover ${
                          product.imagePosition ?? 'object-center'
                        } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                        fallbackLabel={product.name}
                      />
                      {/* Gentle bottom vignette integrating the photo seamlessly into the dark luxury card */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#17191B] via-[#17191B]/35 to-transparent"
                      />
                    </button>

                    {product.tag && (
                      <span className="pointer-events-none absolute top-3.5 right-3.5 border border-[#C4A57E]/45 bg-[#191B1D]/82 px-2.5 py-1 text-[11px] font-medium text-[#E8E1D5] backdrop-blur-xs">
                        {product.tag}
                      </span>
                    )}

                    {/* Action icons */}
                    <div className="absolute top-3.5 left-3.5 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={
                          isWishlisted
                            ? `حذف ${product.name} از علاقه‌مندی`
                            : `افزودن ${product.name} به علاقه‌مندی`
                        }
                        className={`flex h-9 w-9 items-center justify-center border backdrop-blur-xs transition-colors duration-200 ${
                          isWishlisted
                            ? 'border-[#C4A57E] bg-[#A98760] text-[#191B1D]'
                            : 'border-[#E8E1D5]/25 bg-[#191B1D]/65 text-[#E8E1D5] hover:border-[#C4A57E] hover:text-[#C4A57E]'
                        }`}
                      >
                        <Heart
                          className="h-4 w-4"
                          fill={isWishlisted ? 'currentColor' : 'none'}
                          strokeWidth={1.7}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickView(product, currentColor.id)}
                        aria-label={`نمای سریع ${product.name}`}
                        className="flex h-9 w-9 items-center justify-center border border-[#E8E1D5]/25 bg-[#191B1D]/65 text-[#E8E1D5] backdrop-blur-xs transition-colors duration-200 hover:border-[#C4A57E] hover:text-[#C4A57E]"
                      >
                        <Eye className="h-4 w-4" strokeWidth={1.7} />
                      </button>
                    </div>
                  </div>

                  {/* Card details */}
                  <div className="flex flex-1 flex-col p-5 pt-3">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#C4A57E]">
                      <span>{product.categoryLabel}</span>
                      <span className="text-[#89857D]">·</span>
                      <span className="truncate text-[#B6B0A6]">{currentColor.name}</span>
                    </div>

                    <h3 className="mt-2 text-[17px] font-bold leading-snug text-[#E8E1D5]">
                      <button
                        type="button"
                        onClick={() => onQuickView(product, currentColor.id)}
                        className="text-right transition-colors hover:text-[#C4A57E]"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-1 text-[13px] text-[#A29D94]">{product.subtitle}</p>

                    {/* Color swatches & quick size selector */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E1D5]/10 pt-3.5">
                      <div
                        className="flex items-center gap-2"
                        role="radiogroup"
                        aria-label={`انتخاب رنگ ${product.name}`}
                      >
                        {product.colors.map((color) => {
                          const selected = color.id === currentColor.id;
                          return (
                            <button
                              key={color.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              aria-label={color.name}
                              title={color.name}
                              onClick={() =>
                                setSelectedColors((prev) => ({ ...prev, [product.id]: color.id }))
                              }
                              className={`h-5 w-5 border transition-transform ${
                                selected
                                  ? 'scale-110 border-[#E8E1D5] ring-1 ring-[#A98760] ring-offset-2 ring-offset-[#191B1D]'
                                  : 'border-[#E8E1D5]/28 hover:scale-105'
                              }`}
                              style={{ backgroundColor: color.hex }}
                            />
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-1">
                        {product.sizes.slice(0, 4).map((sz) => {
                          const activeSize = sz === currentSize;
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                              }
                              className={`min-w-[28px] px-1.5 py-0.5 text-[11px] font-medium transition-colors tabular-nums-fa ${
                                activeSize
                                  ? 'bg-[#E8E1D5] text-[#191B1D] font-bold'
                                  : 'text-[#B6B0A6] hover:bg-[#E8E1D5]/10 hover:text-[#E8E1D5]'
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Price & Add to Bag baseline */}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <span className="text-[15.5px] font-bold text-[#E8E1D5] tabular-nums-fa whitespace-nowrap">
                        {formatToman(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, currentColor.id, currentSize)}
                        className="inline-flex h-10 shrink-0 items-center justify-center gap-2 bg-[#A98760] px-4 text-[12px] font-bold text-[#191B1D] transition-colors duration-200 hover:bg-[#C4A57E] whitespace-nowrap"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.8} />
                        <span>افزودن به سبد</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
