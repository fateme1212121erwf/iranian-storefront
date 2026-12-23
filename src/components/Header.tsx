import React, { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';
import { toPersianDigits } from '../utils/format';

interface HeaderProps {
  wishlistCount: number;
  cartCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'خانه' },
  { href: '#products', label: 'محصولات' },
  { href: '#categories', label: 'دسته‌بندی‌ها' },
  { href: '#looks', label: 'ست‌های پیشنهادی' },
  { href: '#fitting-room', label: 'اتاق پرو مجازی' },
  { href: '#about', label: 'درباره ما' },
];

export const Header: React.FC<HeaderProps> = ({
  wishlistCount,
  cartCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#191B1D]/95 backdrop-blur-md border-b border-[#A98760]/25 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-[#191B1D]/90 via-[#191B1D]/50 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8 lg:px-12">
          {/* Brand zone */}
          <a
            href="#home"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A98760]"
            aria-label="صفحه اصلی ایرانیان"
          >
            <BrandEmblem variant="light" compact />
          </a>

          {/* Primary desktop nav */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#E8E1D5]/88"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#C4A57E] focus-visible:outline-none focus-visible:text-[#C4A57E]"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-[#A98760] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Action icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="جست‌وجو در محصولات"
              className="flex h-10 w-10 items-center justify-center text-[#E8E1D5] transition-colors hover:text-[#C4A57E] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A98760]"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="لیست علاقه‌مندی‌ها"
              className="relative flex h-10 w-10 items-center justify-center text-[#E8E1D5] transition-colors hover:text-[#C4A57E] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A98760]"
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.6} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 left-1 flex h-4 min-w-4 items-center justify-center bg-[#A98760] px-1 text-[10px] font-bold text-[#191B1D] tabular-nums-fa">
                  {toPersianDigits(wishlistCount)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="سبد خرید"
              className="relative flex h-10 items-center gap-2 border border-[#A98760]/40 bg-[#191B1D]/55 px-3 text-[#E8E1D5] transition-all hover:border-[#C4A57E] hover:bg-[#A98760] hover:text-[#191B1D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C4A57E]"
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.7} />
              <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">سبد</span>
              <span className="text-xs font-bold tabular-nums-fa">{toPersianDigits(cartCount)}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="باز کردن منو"
              className="flex h-10 w-10 items-center justify-center text-[#E8E1D5] transition-colors hover:text-[#C4A57E] lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile RTL Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="منوی موبایل">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[84vw] max-w-sm flex-col surface-charcoal-gradient border-l border-[#A98760]/25 px-6 py-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8E1D5]/12 pb-5">
              <BrandEmblem variant="light" compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="بستن منو"
                className="flex h-10 w-10 items-center justify-center text-[#E8E1D5] hover:text-[#C4A57E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col divide-y divide-[#E8E1D5]/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 text-[16px] font-medium text-[#E8E1D5] transition-colors hover:text-[#C4A57E]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-[#E8E1D5]/12 flex flex-col gap-3">
              <a
                href="#fitting-room"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 items-center justify-center bg-[#A98760] text-sm font-semibold text-[#191B1D] transition-colors hover:bg-[#C4A57E]"
              >
                ورود به اتاق پرو مجازی
              </a>
              <p className="text-center text-xs text-[#89857D]">
                نسخه نمایشی — بدون سرور و پرداخت واقعی
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
