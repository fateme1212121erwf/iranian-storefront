import React, { useMemo, useState } from 'react';
import {
  Check,
  Maximize2,
  Minimize2,
  RotateCcw,
  ShoppingBag,
  Sun,
  Moon,
  Trash2,
} from 'lucide-react';
import {
  COMPLETE_LOOKS,
  PRODUCTS,
  getProductById,
  type ColorOption,
  type CompleteLook,
  type FittingSlot,
  type Product,
} from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

export interface FittingSelection {
  productId: string;
  colorId: string;
  size: string;
}

export interface FittingRoomState {
  upper: FittingSelection;
  lower: FittingSelection;
  shoes: FittingSelection;
  accessory: FittingSelection | null;
}

interface VirtualFittingRoomProps {
  state: FittingRoomState;
  onUpdateSlot: (slot: FittingSlot, value: FittingSelection | null) => void;
  onLoadLook: (look: CompleteLook) => void;
  onReset: () => void;
  onAddSingle: (product: Product, colorId: string, size: string) => void;
  onAddOutfitToCart: (state: FittingRoomState, totalPrice: number) => void;
}

const SLOT_TABS: Array<{ id: FittingSlot; label: string }> = [
  { id: 'upper', label: 'بالاتنه' },
  { id: 'lower', label: 'شلوار' },
  { id: 'shoes', label: 'کفش' },
  { id: 'accessory', label: 'اکسسوری' },
];

const SLOT_LABELS: Record<FittingSlot, string> = {
  upper: 'بالاتنه',
  lower: 'شلوار',
  shoes: 'کفش',
  accessory: 'اکسسوری',
};

function resolveColor(product: Product, colorId: string): ColorOption {
  return product.colors.find((c) => c.id === colorId) ?? product.colors[0];
}

export const VirtualFittingRoom: React.FC<VirtualFittingRoomProps> = ({
  state,
  onUpdateSlot,
  onLoadLook,
  onReset,
  onAddSingle,
  onAddOutfitToCart,
}) => {
  const [activeTab, setActiveTab] = useState<FittingSlot>('upper');
  const [studioLight, setStudioLight] = useState<'night' | 'gallery'>('night');
  const [zoomed, setZoomed] = useState(false);

  const catalogForTab = useMemo(
    () => PRODUCTS.filter((p) => p.fittingSlot === activeTab),
    [activeTab]
  );

  const upperProduct = getProductById(state.upper.productId)!;
  const lowerProduct = getProductById(state.lower.productId)!;
  const shoesProduct = getProductById(state.shoes.productId)!;
  const accessoryProduct = state.accessory ? getProductById(state.accessory.productId) : undefined;

  const activeSlots: Array<{
    slot: FittingSlot;
    product: Product;
    sel: FittingSelection;
    optional: boolean;
  }> = [
    { slot: 'upper', product: upperProduct, sel: state.upper, optional: false },
    { slot: 'lower', product: lowerProduct, sel: state.lower, optional: false },
    { slot: 'shoes', product: shoesProduct, sel: state.shoes, optional: false },
    ...(accessoryProduct && state.accessory
      ? [{ slot: 'accessory' as FittingSlot, product: accessoryProduct, sel: state.accessory, optional: true }]
      : []),
  ];

  const totalPrice = activeSlots.reduce((sum, entry) => sum + entry.product.price, 0);

  const handleSelectProduct = (p: Product) => {
    const slot = p.fittingSlot;
    const current = state[slot];
    if (slot === 'accessory' && current?.productId === p.id) {
      onUpdateSlot('accessory', null);
      return;
    }
    onUpdateSlot(slot, {
      productId: p.id,
      colorId: p.colors[0].id,
      size: p.sizes[Math.min(1, p.sizes.length - 1)],
    });
  };

  const isSelected = (p: Product) => {
    const cur = state[p.fittingSlot];
    return Boolean(cur && cur.productId === p.id);
  };

  return (
    <section
      id="fitting-room"
      className="surface-runway-obsidian relative border-t border-[#A98760]/35 py-20 text-[#E8E1D5] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-5 border-b border-[#E8E1D5]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-semibold text-[#C4A57E]">
              تجربه امضای ایرانیان · میز استایل و لوک‌بوک تعاملی
            </p>
            <h2
              className="mt-2 text-[28px] font-extrabold tracking-tight text-[#E8E1D5] md:text-[40px]"
              style={{ textWrap: 'balance' }}
            >
              اتاق پرو مجازی
            </h2>
            <p className="mt-2.5 max-w-2xl text-[14px] leading-[1.85] text-[#E8E1D5]/74">
              قطعات دلخواه را از عکس‌های واقعی کالکسیون ایرانیان در کنار هم بچینید؛ تغییر هر قطعه
              سایر انتخاب‌های شما را حفظ می‌کند و می‌توانید کل استایل را یک‌کلیک به سبد بیفزایید.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {COMPLETE_LOOKS.map((look) => (
              <button
                key={look.id}
                type="button"
                onClick={() => onLoadLook(look)}
                className="border border-[#E8E1D5]/22 bg-[#232629] px-3 py-2 text-[12px] font-medium text-[#E8E1D5]/90 transition-colors hover:border-[#A98760] hover:text-[#C4A57E] whitespace-nowrap"
              >
                {look.title.replace('استایل ', '')}
              </button>
            ))}
            <button
              type="button"
              onClick={onReset}
              aria-label="بازنشانی اتاق پرو"
              title="بازنشانی به استایل پیش‌فرض"
              className="flex h-9 w-9 items-center justify-center border border-[#E8E1D5]/22 text-[#E8E1D5]/80 transition-colors hover:border-[#A98760] hover:text-[#C4A57E]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3-Zone Photographic Styling Studio */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Column 1: Photographic Selector */}
          <div className="order-2 flex flex-col border border-[#E8E1D5]/12 bg-[#1B1E21] lg:order-1 lg:col-span-3">
            <div className="grid grid-cols-4 border-b border-[#E8E1D5]/12" role="tablist" aria-label="بخش‌های لباس">
              {SLOT_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3.5 text-[12px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#A98760] text-[#191B1D] font-bold'
                        : 'text-[#E8E1D5]/74 hover:bg-[#272A2E] hover:text-[#E8E1D5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="p-4">
              <p className="mb-3 text-[12px] text-[#A29D94]">
                {activeTab === 'accessory'
                  ? 'برای افزودن یا برداشتن ست اکسسوری کلیک کنید.'
                  : 'با انتخاب هر مدل، سایر قطعات استایل فعلی حفظ می‌شوند.'}
              </p>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 max-h-[540px] overflow-y-auto pl-1">
                {catalogForTab.map((product) => {
                  const selected = isSelected(product);
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleSelectProduct(product)}
                      className={`group flex items-center gap-3 border p-2 text-right transition-all duration-200 flex-col lg:flex-row ${
                        selected
                          ? 'border-[#C4A57E] bg-[#26292D]'
                          : 'border-[#E8E1D5]/12 bg-[#202326] hover:border-[#A98760]/60'
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden lg:h-24 lg:w-20 lg:shrink-0">
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          className={`h-full w-full object-cover ${
                            product.imagePosition ?? 'object-center'
                          } transition-transform duration-500 group-hover:scale-[1.05]`}
                        />
                        {selected && (
                          <span className="absolute top-1.5 left-1.5 flex h-5 w-5 items-center justify-center bg-[#A98760] text-[#191B1D]">
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1 w-full">
                        <div className="truncate text-[13px] font-bold text-[#E8E1D5]">
                          {product.name}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#A29D94] truncate">
                          {product.fabric}
                        </div>
                        <div className="mt-1.5 text-[12px] font-semibold text-[#C4A57E] tabular-nums-fa">
                          {formatToman(product.price)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Central Photorealistic Editorial Lookboard */}
          <div
            className={`order-1 flex flex-col border transition-colors duration-300 lg:order-2 lg:col-span-5 ${
              studioLight === 'night'
                ? 'border-[#A98760]/40 bg-gradient-to-b from-[#17191C] via-[#131517] to-[#1A1D20]'
                : 'border-[#856746]/35 bg-gradient-to-b from-[#313437] via-[#272A2D] to-[#1D2022]'
            }`}
          >
            {/* Stage Toolbar */}
            <div className="flex items-center justify-between border-b border-[#E8E1D5]/12 px-4 py-3">
              <div className="flex items-center gap-2 text-[12px] text-[#C4A57E]">
                <span className="font-latin tracking-[0.2em]" dir="ltr">
                  LOOKBOARD
                </span>
                <span className="text-[#89857D]">·</span>
                <span className="text-[#E8E1D5]/80">
                  {toPersianDigits(activeSlots.length)} قطعه فعال
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setStudioLight((s) => (s === 'night' ? 'gallery' : 'night'))}
                  aria-label="تغییر نورپردازی استودیو"
                  title="تغییر نورپردازی استودیو"
                  className="flex h-8 w-8 items-center justify-center border border-[#E8E1D5]/22 text-[#E8E1D5]/85 transition-colors hover:border-[#C4A57E] hover:text-[#C4A57E]"
                >
                  {studioLight === 'night' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'نمای کامل' : 'نمای نزدیک بافت'}
                  title={zoomed ? 'نمای کامل' : 'نمای نزدیک بافت'}
                  className="flex h-8 w-8 items-center justify-center border border-[#E8E1D5]/22 text-[#E8E1D5]/85 transition-colors hover:border-[#C4A57E] hover:text-[#C4A57E]"
                >
                  {zoomed ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            {/* Layered Photographic Composition */}
            <div className="p-4 md:p-5">
              {/* Primary Hero Upper Portrait */}
              <div className="relative aspect-[3/3.4] w-full overflow-hidden border border-[#E8E1D5]/14 bg-[#101214]">
                <SafeImage
                  key={upperProduct.id}
                  src={upperProduct.image}
                  alt={upperProduct.imageAlt}
                  className={`h-full w-full object-cover ${
                    upperProduct.imagePosition ?? 'object-[50%_15%]'
                  } transition-all duration-700 ${zoomed ? 'scale-125' : 'scale-100'}`}
                  fallbackLabel={upperProduct.name}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111315]/92 via-[#111315]/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <div>
                    <span className="text-[11px] font-medium text-[#C4A57E]">بالاتنه انتخابی</span>
                    <h3 className="text-[16px] font-bold text-[#E8E1D5]">{upperProduct.name}</h3>
                  </div>
                  <span
                    className="h-5 w-5 border border-[#E8E1D5]/60"
                    title={resolveColor(upperProduct, state.upper.colorId).name}
                    style={{
                      backgroundColor: resolveColor(upperProduct, state.upper.colorId).hex,
                    }}
                  />
                </div>
              </div>

              {/* Paired Photorealistic Garment Strip (Trousers / Shoes / Accessories) */}
              <div className={`mt-4 grid gap-3 ${accessoryProduct ? 'grid-cols-3' : 'grid-cols-2'}`}>
                <button
                  type="button"
                  onClick={() => setActiveTab('lower')}
                  className={`group relative aspect-[3/3.4] overflow-hidden border text-right transition-colors ${
                    activeTab === 'lower' ? 'border-[#C4A57E]' : 'border-[#E8E1D5]/14 hover:border-[#A98760]'
                  }`}
                >
                  <SafeImage
                    src={lowerProduct.image}
                    alt={lowerProduct.imageAlt}
                    className="h-full w-full object-cover object-[50%_40%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/88 via-transparent to-transparent" />
                  <span className="absolute bottom-2 right-2 text-[11px] font-semibold text-[#E8E1D5]">
                    شلوار
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('shoes')}
                  className={`group relative aspect-[3/3.4] overflow-hidden border text-right transition-colors ${
                    activeTab === 'shoes' ? 'border-[#C4A57E]' : 'border-[#E8E1D5]/14 hover:border-[#A98760]'
                  }`}
                >
                  <SafeImage
                    src={shoesProduct.image}
                    alt={shoesProduct.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/88 via-transparent to-transparent" />
                  <span className="absolute bottom-2 right-2 text-[11px] font-semibold text-[#E8E1D5]">
                    کفش
                  </span>
                </button>

                {accessoryProduct && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('accessory')}
                    className={`group relative aspect-[3/3.4] overflow-hidden border text-right transition-colors ${
                      activeTab === 'accessory' ? 'border-[#C4A57E]' : 'border-[#E8E1D5]/14 hover:border-[#A98760]'
                    }`}
                  >
                    <SafeImage
                      src={accessoryProduct.image}
                      alt={accessoryProduct.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/88 via-transparent to-transparent" />
                    <span className="absolute bottom-2 right-2 text-[11px] font-semibold text-[#E8E1D5]">
                      اکسسوری
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Column 3: Outfit Summary & Actions */}
          <div className="order-3 flex flex-col border border-[#E8E1D5]/12 bg-[#1B1E21] lg:col-span-4">
            <div className="border-b border-[#E8E1D5]/12 px-5 py-4">
              <h3 className="text-[16px] font-bold text-[#E8E1D5]">خلاصه استایل انتخابی</h3>
              <p className="mt-0.5 text-[12px] text-[#C4A57E]">
                امکان تغییر رنگ، سایز و افزودن تکی هر قطعه
              </p>
            </div>

            <div className="divide-y divide-[#E8E1D5]/10 px-5">
              {activeSlots.map(({ slot, product, sel, optional }) => {
                const chosenColor = resolveColor(product, sel.colorId);
                return (
                  <div key={slot} className="py-4">
                    <div className="flex items-start gap-3">
                      <div className="h-16 w-14 shrink-0 overflow-hidden border border-[#E8E1D5]/15">
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          className={`h-full w-full object-cover ${
                            product.imagePosition ?? 'object-center'
                          }`}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-[11px] font-medium text-[#C4A57E]">
                              {SLOT_LABELS[slot]}
                            </span>
                            <h4 className="truncate text-[13.5px] font-bold text-[#E8E1D5]">
                              {product.name}
                            </h4>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onAddSingle(product, sel.colorId, sel.size)}
                              title="افزودن تکی این قطعه به سبد"
                              aria-label={`افزودن تکی ${product.name}`}
                              className="flex h-8 w-8 items-center justify-center border border-[#E8E1D5]/20 text-[#E8E1D5] hover:border-[#A98760] hover:text-[#C4A57E]"
                            >
                              <ShoppingBag className="h-3.5 w-3.5" />
                            </button>
                            {optional && (
                              <button
                                type="button"
                                onClick={() => onUpdateSlot(slot, null)}
                                title="حذف اکسسوری"
                                aria-label={`حذف ${product.name}`}
                                className="flex h-8 w-8 items-center justify-center border border-[#E8E1D5]/20 text-[#89857D] hover:border-[#B55454] hover:text-[#E88A8A]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {product.colors.map((c) => (
                              <button
                                key={c.id}
                                type="button"
                                title={c.name}
                                aria-label={`رنگ ${c.name} برای ${product.name}`}
                                onClick={() =>
                                  onUpdateSlot(slot, {
                                    ...sel,
                                    colorId: c.id,
                                  })
                                }
                                className={`h-4 w-4 border transition-transform ${
                                  c.id === chosenColor.id
                                    ? 'scale-110 border-[#E8E1D5] ring-1 ring-[#A98760] ring-offset-1 ring-offset-[#1B1E21]'
                                    : 'border-[#E8E1D5]/30'
                                }`}
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                            <span className="text-[11px] text-[#A29D94]">{chosenColor.name}</span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <label htmlFor={`fit-size-${slot}`} className="sr-only">
                              سایز {product.name}
                            </label>
                            <select
                              id={`fit-size-${slot}`}
                              value={sel.size}
                              onChange={(e) =>
                                onUpdateSlot(slot, {
                                  ...sel,
                                  size: e.target.value,
                                })
                              }
                              className="border border-[#E8E1D5]/22 bg-[#232629] px-2 py-1 text-[11px] text-[#E8E1D5] focus:border-[#A98760] focus:outline-none tabular-nums-fa"
                            >
                              {product.sizes.map((sz) => (
                                <option key={sz} value={sz}>
                                  سایز {sz}
                                </option>
                              ))}
                            </select>
                            <span className="text-[12px] font-semibold text-[#E8E1D5] tabular-nums-fa">
                              {formatToman(product.price)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto border-t border-[#A98760]/35 bg-[#151719] p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] text-[#B6B0A6]">جمع کل استایل انتخابی</span>
                <span className="text-[20px] font-bold text-[#E8E1D5] tabular-nums-fa">
                  {formatToman(totalPrice)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#89857D]">
                پیش‌نمایش ترکیبی بر پایه عکاسی واقعی کالکسیون؛ قیمت‌ها نمایشی هستند.
              </p>

              <button
                type="button"
                onClick={() => onAddOutfitToCart(state, totalPrice)}
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 bg-[#A98760] px-5 text-[14px] font-bold text-[#191B1D] transition-colors hover:bg-[#C4A57E]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
                <span>افزودن کل ست به سبد خرید</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
