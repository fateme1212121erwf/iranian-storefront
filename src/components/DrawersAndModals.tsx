import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  Search,
  Shirt,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  getProductById,
  type CartItem,
  type Product,
} from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

/* ---------------- Search Overlay ---------------- */
interface SearchOverlayProps {
  open: boolean;
  query: string;
  onQueryChange: (q: string) => void;
  onClose: () => void;
  onApplyAndScroll: () => void;
  onQuickView: (product: Product, colorId: string) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  query,
  onQueryChange,
  onClose,
  onApplyAndScroll,
  onQuickView,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col" role="dialog" aria-modal="true" aria-label="جست‌وجو">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full border-b border-[#A98760]/35 surface-charcoal-gradient shadow-2xl">
        <div className="mx-auto max-w-4xl px-5 py-7 md:px-8">
          <div className="flex items-center gap-3 border-b border-[#E8E1D5]/22 pb-4">
            <Search className="h-5 w-5 text-[#C4A57E] shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onApplyAndScroll();
                }
              }}
              placeholder="نام لباس، جنس پارچه یا رنگ را جست‌وجو کنید..."
              className="flex-1 bg-transparent text-[17px] text-[#E8E1D5] placeholder:text-[#89857D] focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن جست‌وجو"
              className="flex h-10 w-10 items-center justify-center text-[#E8E1D5]/80 hover:text-[#C4A57E]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between text-[12px] text-[#B6B0A6]">
            <span>
              {query.trim()
                ? `${toPersianDigits(matches.length)} نتیجه یافت شد`
                : 'پیشنهادهای منتخب'}
            </span>
            {query.trim() && (
              <button
                type="button"
                onClick={onApplyAndScroll}
                className="text-[#C4A57E] hover:underline"
              >
                نمایش نتایج در بخش محصولات
              </button>
            )}
          </div>

          {matches.length === 0 ? (
            <p className="py-10 text-center text-[14px] text-[#89857D]">
              موردی با عبارت «{query}» پیدا نشد. عبارت‌هایی مانند «کت»، «کشمیر»، «آکسفورد» یا «عاجی» را امتحان کنید.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 max-h-[55vh] overflow-y-auto">
              {matches.slice(0, 6).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onQuickView(p, p.colors[0].id);
                  }}
                  className="flex items-center gap-3 border border-[#E8E1D5]/12 bg-[#232629] p-2.5 text-right transition-colors hover:border-[#A98760]"
                >
                  <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#141618]">
                    <SafeImage
                      src={p.image}
                      alt={p.imageAlt}
                      className={`h-full w-full object-cover ${p.imagePosition ?? 'object-center'}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-semibold text-[#E8E1D5]">{p.name}</div>
                    <div className="mt-0.5 text-[11px] text-[#89857D]">{p.categoryLabel}</div>
                    <div className="mt-1 text-[12px] font-semibold text-[#C4A57E] tabular-nums-fa">
                      {formatToman(p.price)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- Quick View Modal ---------------- */
interface QuickViewModalProps {
  product: Product | null;
  initialColorId?: string;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, colorId: string, size: string) => void;
  onTryInFittingRoom: (product: Product, colorId: string, size: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  initialColorId,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onTryInFittingRoom,
}) => {
  const [colorId, setColorId] = useState('');
  const [size, setSize] = useState('');

  useEffect(() => {
    if (!product) return;
    setColorId(initialColorId ?? product.colors[0].id);
    setSize(product.sizes[Math.min(1, product.sizes.length - 1)]);
  }, [product, initialColorId]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const chosenColor = product.colors.find((c) => c.id === colorId) ?? product.colors[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`جزئیات ${product.name}`}
    >
      <div className="absolute inset-0 bg-black/78 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 grid w-full max-w-4xl max-h-[92vh] overflow-y-auto border border-[#A98760]/45 surface-charcoal-gradient text-[#E8E1D5] shadow-2xl md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
          className="absolute top-3 left-3 z-20 flex h-9 w-9 items-center justify-center border border-[#E8E1D5]/25 bg-[#191B1D]/85 text-[#E8E1D5] transition-colors hover:bg-[#A98760] hover:text-[#191B1D]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[3/4] w-full bg-[#121416] md:col-span-6 md:aspect-auto md:min-h-[500px]">
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
            fallbackLabel={product.name}
          />
        </div>

        <div className="flex flex-col p-6 md:col-span-6 md:p-8">
          <div className="text-[12px] font-medium text-[#C4A57E]">
            {product.categoryLabel} · {product.fit}
          </div>
          <h2 className="mt-2 text-[22px] font-extrabold text-[#E8E1D5]">{product.name}</h2>
          <p className="mt-1 text-[13.5px] text-[#B6B0A6]">{product.subtitle}</p>

          <div className="mt-4 text-[21px] font-bold text-[#E8E1D5] tabular-nums-fa">
            {formatToman(product.price)}
          </div>
          <p className="mt-0.5 text-[11px] text-[#89857D]">قیمت و موجودی نمایشی</p>

          <p className="mt-4 text-[14px] leading-[1.9] text-[#E8E1D5]/82">{product.description}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#E8E1D5]/12 py-3.5 text-[12px]">
            <div>
              <dt className="text-[#89857D]">جنس پارچه</dt>
              <dd className="mt-0.5 font-semibold text-[#E8E1D5]">{product.fabric}</dd>
            </div>
            <div>
              <dt className="text-[#89857D]">نگهداری</dt>
              <dd className="mt-0.5 font-semibold text-[#E8E1D5]">{product.careNote}</dd>
            </div>
          </dl>

          {/* Colors */}
          <div className="mt-5">
            <span className="text-[12px] font-semibold text-[#E8E1D5]">
              رنگ انتخابی: <span className="font-normal text-[#B6B0A6]">{chosenColor.name}</span>
            </span>
            <div className="mt-2.5 flex items-center gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={c.name}
                  title={c.name}
                  onClick={() => setColorId(c.id)}
                  className={`h-7 w-7 border transition-transform ${
                    c.id === chosenColor.id
                      ? 'scale-110 border-[#E8E1D5] ring-1 ring-[#A98760] ring-offset-2 ring-offset-[#191B1D]'
                      : 'border-[#E8E1D5]/30'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-5">
            <span className="text-[12px] font-semibold text-[#E8E1D5]">انتخاب سایز</span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSize(sz)}
                  className={`min-w-[44px] border px-3 py-2 text-[12px] font-semibold transition-colors tabular-nums-fa ${
                    sz === size
                      ? 'border-[#C4A57E] bg-[#A98760] text-[#191B1D]'
                      : 'border-[#E8E1D5]/22 text-[#E8E1D5]/88 hover:border-[#A98760]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-2.5">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, chosenColor.id, size);
                  onClose();
                }}
                className="flex h-12 flex-1 items-center justify-center gap-2 bg-[#A98760] px-5 text-[14px] font-bold text-[#191B1D] transition-colors hover:bg-[#C4A57E]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>افزودن به سبد خرید</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="افزودن یا حذف از علاقه‌مندی‌ها"
                className={`flex h-12 w-12 shrink-0 items-center justify-center border transition-colors ${
                  isWishlisted
                    ? 'border-[#C4A57E] bg-[#A98760] text-[#191B1D]'
                    : 'border-[#E8E1D5]/25 text-[#E8E1D5] hover:border-[#A98760]'
                }`}
              >
                <Heart className="h-4 w-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onTryInFittingRoom(product, chosenColor.id, size);
                onClose();
              }}
              className="flex h-11 w-full items-center justify-center gap-2 border border-[#E8E1D5]/28 text-[13px] font-semibold text-[#E8E1D5] transition-colors hover:border-[#C4A57E] hover:text-[#C4A57E]"
            >
              <Shirt className="h-4 w-4 text-[#C4A57E]" />
              <span>امتحان در اتاق پرو مجازی</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Wishlist Drawer ---------------- */
interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product, colorId: string, size: string) => void;
  onTryInFittingRoom: (product: Product, colorId: string, size: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onAddToCart,
  onTryInFittingRoom,
}) => {
  if (!open) return null;

  const items = wishlistIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="لیست علاقه‌مندی‌ها">
      <div className="absolute inset-0 bg-black/72 backdrop-blur-xs" onClick={onClose} />
      <aside className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col surface-charcoal-gradient border-r border-[#A98760]/30 text-[#E8E1D5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E8E1D5]/12 px-6 py-5">
          <div>
            <h2 className="text-[17px] font-bold">علاقه‌مندی‌های شما</h2>
            <p className="text-[12px] text-[#A98760] tabular-nums-fa">
              {toPersianDigits(items.length)} قطعه ذخیره‌شده
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن علاقه‌مندی‌ها"
            className="flex h-9 w-9 items-center justify-center text-[#E8E1D5]/80 hover:text-[#C4A57E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <Heart className="h-10 w-10 text-[#89857D]" strokeWidth={1.3} />
            <p className="mt-4 text-[15px] font-semibold text-[#E8E1D5]">
              لیست علاقه‌مندی‌های شما خالی است
            </p>
            <p className="mt-1.5 text-[13px] text-[#89857D]">
              با انتخاب آیکون قلب روی محصولات، قطعات دلخواه خود را برای مقایسه نگه دارید.
            </p>
          </div>
        ) : (
          <div className="flex-1 divide-y divide-[#E8E1D5]/10 overflow-y-auto px-6">
            {items.map((p) => (
              <div key={p.id} className="flex gap-4 py-5">
                <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#141618]">
                  <SafeImage
                    src={p.image}
                    alt={p.imageAlt}
                    className={`h-full w-full object-cover ${p.imagePosition ?? 'object-center'}`}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-[14px] font-semibold text-[#E8E1D5]">{p.name}</h3>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        aria-label={`حذف ${p.name}`}
                        className="text-[#89857D] hover:text-[#E88A8A]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-[13px] font-semibold text-[#C4A57E] tabular-nums-fa">
                      {formatToman(p.price)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart(p, p.colors[0].id, p.sizes[Math.min(1, p.sizes.length - 1)])
                      }
                      className="flex-1 bg-[#A98760] py-2 text-[12px] font-bold text-[#191B1D] hover:bg-[#C4A57E]"
                    >
                      افزودن به سبد
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onTryInFittingRoom(
                          p,
                          p.colors[0].id,
                          p.sizes[Math.min(1, p.sizes.length - 1)]
                        );
                        onClose();
                      }}
                      className="border border-[#E8E1D5]/22 px-3 py-2 text-[12px] text-[#E8E1D5] hover:border-[#A98760] hover:text-[#C4A57E]"
                    >
                      پرو
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
};

/* ---------------- Shopping Bag Drawer ---------------- */
interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemove: (cartKey: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [checkoutDone, setCheckoutDone] = useState(false);

  useEffect(() => {
    if (!open) setCheckoutDone(false);
  }, [open]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    if (item.type === 'set') return sum + item.unitPrice * item.quantity;
    const p = getProductById(item.productId);
    return sum + (p?.price ?? 0) * item.quantity;
  }, 0);

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="سبد خرید">
      <div className="absolute inset-0 bg-black/72 backdrop-blur-xs" onClick={onClose} />
      <aside className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col surface-charcoal-gradient border-r border-[#A98760]/30 text-[#E8E1D5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E8E1D5]/12 px-6 py-5">
          <div>
            <h2 className="text-[17px] font-bold">سبد خرید</h2>
            <p className="text-[12px] text-[#A98760] tabular-nums-fa">
              {toPersianDigits(totalUnits)} مورد انتخاب‌شده
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن سبد خرید"
            className="flex h-9 w-9 items-center justify-center text-[#E8E1D5]/80 hover:text-[#C4A57E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {checkoutDone ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#C4A57E]" strokeWidth={1.4} />
            <h3 className="mt-4 text-[18px] font-bold text-[#E8E1D5]">
              پیش‌فاکتور نمایشی ثبت شد
            </h3>
            <p className="mt-2 max-w-xs text-[13.5px] leading-[1.85] text-[#B6B0A6]">
              این وب‌سایت نسخه نمایشی سمت کاربر است و هیچ پرداخت واقعی یا ثبت سفارش سروری انجام
              نشده است.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 bg-[#A98760] px-7 py-3 text-[13px] font-bold text-[#191B1D] hover:bg-[#C4A57E]"
            >
              بازگشت به فروشگاه
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="h-10 w-10 text-[#89857D]" strokeWidth={1.3} />
            <p className="mt-4 text-[15px] font-semibold text-[#E8E1D5]">سبد خرید شما خالی است</p>
            <p className="mt-1.5 text-[13px] text-[#89857D]">
              می‌توانید از کلکسیون منتخب یا اتاق پرو مجازی، قطعات دلخواه خود را اضافه کنید.
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-[#E8E1D5]/10 overflow-y-auto px-6">
              {items.map((item) => {
                if (item.type === 'set') {
                  return (
                    <div key={item.cartKey} className="py-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-medium text-[#C4A57E]">
                            ست کامل گروهی ({toPersianDigits(item.components.length)} قطعه)
                          </span>
                          <h3 className="mt-0.5 text-[14px] font-bold text-[#E8E1D5]">
                            {item.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.cartKey)}
                          aria-label={`حذف ${item.title}`}
                          className="text-[#89857D] hover:text-[#E88A8A]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <ul className="mt-2.5 space-y-1 text-[12px] text-[#B6B0A6]">
                        {item.components.map((comp, i) => {
                          const p = getProductById(comp.productId);
                          if (!p) return null;
                          const c = p.colors.find((col) => col.id === comp.colorId) ?? p.colors[0];
                          return (
                            <li
                              key={`${comp.productId}-${i}`}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className="truncate">
                                • {p.name} ({c.name})
                              </span>
                              <span className="shrink-0 text-[11px] text-[#89857D]">
                                سایز {comp.size}
                              </span>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center border border-[#E8E1D5]/22">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            aria-label="کاهش تعداد ست"
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#E8E1D5]/10"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-[13px] tabular-nums-fa">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            aria-label="افزایش تعداد ست"
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#E8E1D5]/10"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-left">
                          {item.originalPrice > item.unitPrice && (
                            <div className="text-[11px] text-[#89857D] line-through tabular-nums-fa">
                              {formatToman(item.originalPrice * item.quantity)}
                            </div>
                          )}
                          <div className="text-[13.5px] font-bold text-[#C4A57E] tabular-nums-fa">
                            {formatToman(item.unitPrice * item.quantity)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                const p = getProductById(item.productId);
                if (!p) return null;
                const chosenColor = p.colors.find((c) => c.id === item.colorId) ?? p.colors[0];

                return (
                  <div key={item.cartKey} className="flex gap-4 py-5">
                    <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#141618]">
                      <SafeImage
                        src={p.image}
                        alt={p.imageAlt}
                        className={`h-full w-full object-cover ${p.imagePosition ?? 'object-center'}`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="truncate text-[14px] font-semibold text-[#E8E1D5]">
                            {p.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemove(item.cartKey)}
                            aria-label={`حذف ${p.name}`}
                            className="text-[#89857D] hover:text-[#E88A8A]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-[12px] text-[#B6B0A6]">
                          {chosenColor.name} · سایز {item.size}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="flex items-center border border-[#E8E1D5]/22">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            aria-label={`کاهش تعداد ${p.name}`}
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#E8E1D5]/10"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-[13px] tabular-nums-fa">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            aria-label={`افزایش تعداد ${p.name}`}
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#E8E1D5]/10"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-[13px] font-bold text-[#E8E1D5] tabular-nums-fa">
                          {formatToman(p.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-[#A98760]/35 bg-[#151719] p-6">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[14px] text-[#B6B0A6]">جمع کل قابل مشاهده</span>
                <span className="text-[20px] font-bold text-[#E8E1D5] tabular-nums-fa">
                  {formatToman(subtotal)}
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] text-[#89857D]">
                مبالغ نمایشی هستند؛ هیچ پرداخت خارجی انجام نمی‌شود.
              </p>

              <button
                type="button"
                onClick={() => {
                  setCheckoutDone(true);
                  onClearCart();
                }}
                className="mt-5 h-12 w-full bg-[#A98760] text-[14px] font-bold text-[#191B1D] transition-colors hover:bg-[#C4A57E]"
              >
                ثبت پیش‌فاکتور نمایشی
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
