import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getLookPricing,
  getProductById,
  type CartItem,
  type CategoryId,
  type CompleteLook,
  type FittingSlot,
  type Product,
} from './data/catalog';
import { readStorage, writeStorage } from './utils/format';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedCollection } from './components/FeaturedCollection';
import { CompleteLooksSection } from './components/CompleteLooksSection';
import {
  VirtualFittingRoom,
  type FittingRoomState,
  type FittingSelection,
} from './components/VirtualFittingRoom';
import { EditorialAndTrust } from './components/EditorialAndTrust';
import { NewsletterAndFooter } from './components/NewsletterAndFooter';
import {
  CartDrawer,
  QuickViewModal,
  SearchOverlay,
  WishlistDrawer,
} from './components/DrawersAndModals';
import { Toast } from './components/Toast';

const DEFAULT_FITTING_STATE: FittingRoomState = {
  upper: { productId: 'suit-kurosh-db', colorId: 'charcoal', size: '۵۰' },
  lower: { productId: 'trouser-kamran-pleated', colorId: 'stone-gray', size: '۵۰' },
  shoes: { productId: 'shoe-oxford-shahin', colorId: 'black', size: '۴۲' },
  accessory: { productId: 'acc-imperial-set', colorId: 'espresso-bronze', size: 'کمربند ۹۵' },
};

const STORAGE_KEYS = {
  cart: 'iranian_demo_cart_v2',
  wishlist: 'iranian_demo_wishlist_v2',
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    colorId?: string;
  }>({ product: null });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [fittingState, setFittingState] = useState<FittingRoomState>(DEFAULT_FITTING_STATE);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2800);
  }, []);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wishlist, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cart, cartItems);
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const totalCartUnits = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(
            product ? `«${product.name}» از علاقه‌مندی‌ها حذف شد` : 'از علاقه‌مندی‌ها حذف شد'
          );
          return prev.filter((id) => id !== productId);
        }
        showToast(
          product ? `«${product.name}» به علاقه‌مندی‌ها افزوده شد` : 'به علاقه‌مندی‌ها افزوده شد'
        );
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const handleAddSingleToCart = useCallback(
    (product: Product, colorId: string, size: string) => {
      const cartKey = `single:${product.id}:${colorId}:${size}`;
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.cartKey === cartKey);
        if (idx >= 0) {
          return prev.map((item, i) =>
            i === idx ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          {
            type: 'single',
            cartKey,
            productId: product.id,
            colorId,
            size,
            quantity: 1,
          },
          ...prev,
        ];
      });
      showToast(`«${product.name}» به سبد خرید اضافه شد`);
    },
    [showToast]
  );

  const handleAddLookSetToCart = useCallback(
    (look: CompleteLook) => {
      const { original, discounted } = getLookPricing(look);
      const components = look.productIds
        .map((pid) => {
          const p = getProductById(pid);
          if (!p) return null;
          return {
            productId: p.id,
            colorId: look.defaultColors[p.id] ?? p.colors[0].id,
            size: p.sizes[Math.min(1, p.sizes.length - 1)],
          };
        })
        .filter((c): c is { productId: string; colorId: string; size: string } => Boolean(c));

      const cartKey = `set:${look.id}`;
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.cartKey === cartKey);
        if (idx >= 0) {
          return prev.map((item, i) =>
            i === idx ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          {
            type: 'set',
            cartKey,
            setId: look.id,
            title: look.title,
            components,
            unitPrice: discounted,
            originalPrice: original,
            quantity: 1,
          },
          ...prev,
        ];
      });
      showToast(`ست کامل «${look.title}» به سبد اضافه شد`);
      setCartOpen(true);
    },
    [showToast]
  );

  const handleAddFittingOutfitToCart = useCallback(
    (state: FittingRoomState, totalPrice: number) => {
      const entries: FittingSelection[] = [
        state.upper,
        state.lower,
        state.shoes,
        ...(state.accessory ? [state.accessory] : []),
      ];
      const signature = entries
        .map((e) => `${e.productId}-${e.colorId}-${e.size}`)
        .join('|');
      const cartKey = `set:custom:${signature}`;

      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.cartKey === cartKey);
        if (idx >= 0) {
          return prev.map((item, i) =>
            i === idx ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          {
            type: 'set',
            cartKey,
            setId: `custom-${Date.now()}`,
            title: 'ست اختصاصی اتاق پرو مجازی',
            components: entries,
            unitPrice: totalPrice,
            originalPrice: totalPrice,
            quantity: 1,
          },
          ...prev,
        ];
      });
      showToast('استایل اختصاصی شما به‌صورت ست کامل به سبد اضافه شد');
      setCartOpen(true);
    },
    [showToast]
  );

  const handleUpdateCartQty = useCallback((cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleUpdateFittingSlot = useCallback(
    (slot: FittingSlot, value: FittingSelection | null) => {
      setFittingState((prev) => ({
        ...prev,
        [slot]: value,
      }));
    },
    []
  );

  const handleLoadLookIntoFittingRoom = useCallback(
    (look: CompleteLook) => {
      setFittingState((prev) => {
        const next: FittingRoomState = {
          ...prev,
          accessory: null,
        };
        look.productIds.forEach((pid) => {
          const p = getProductById(pid);
          if (!p) return;
          next[p.fittingSlot] = {
            productId: p.id,
            colorId: look.defaultColors[p.id] ?? p.colors[0].id,
            size: p.sizes[Math.min(1, p.sizes.length - 1)],
          };
        });
        return next;
      });
      showToast(`«${look.title}» در اتاق پرو مجازی بارگذاری شد`);
      const el = document.getElementById('fitting-room');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [showToast]
  );

  const handleTryProductInFittingRoom = useCallback(
    (product: Product, colorId: string, size: string) => {
      setFittingState((prev) => ({
        ...prev,
        [product.fittingSlot]: {
          productId: product.id,
          colorId,
          size,
        },
      }));
      showToast(`«${product.name}» در اتاق پرو مجازی قرار گرفت`);
      const el = document.getElementById('fitting-room');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [showToast]
  );

  const handleApplySearchAndScroll = useCallback(() => {
    setSearchOpen(false);
    setActiveCategory('all');
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="min-h-screen bg-[#191B1D] text-[#E8E1D5]">
      <Header
        wishlistCount={wishlistIds.length}
        cartCount={totalCartUnits}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection />

        <CategoriesSection
          activeCategory={activeCategory}
          onSelectCategory={(cat) => setActiveCategory(cat)}
        />

        <FeaturedCollection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(product, colorId) => setQuickViewState({ product, colorId })}
          onAddToCart={handleAddSingleToCart}
        />

        <CompleteLooksSection
          onLoadLookToFittingRoom={handleLoadLookIntoFittingRoom}
          onAddSetToCart={handleAddLookSetToCart}
        />

        <VirtualFittingRoom
          state={fittingState}
          onUpdateSlot={handleUpdateFittingSlot}
          onLoadLook={handleLoadLookIntoFittingRoom}
          onReset={() => {
            setFittingState(DEFAULT_FITTING_STATE);
            showToast('اتاق پرو به استایل پیش‌فرض بازنشانی شد');
          }}
          onAddSingle={handleAddSingleToCart}
          onAddOutfitToCart={handleAddFittingOutfitToCart}
        />

        <EditorialAndTrust />
      </main>

      <NewsletterAndFooter />

      {/* Functional Overlays */}
      <SearchOverlay
        open={searchOpen}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        onClose={() => setSearchOpen(false)}
        onApplyAndScroll={handleApplySearchAndScroll}
        onQuickView={(product, colorId) => setQuickViewState({ product, colorId })}
      />

      <QuickViewModal
        product={quickViewState.product}
        initialColorId={quickViewState.colorId}
        isWishlisted={
          quickViewState.product ? wishlistIds.includes(quickViewState.product.id) : false
        }
        onClose={() => setQuickViewState({ product: null })}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddSingleToCart}
        onTryInFittingRoom={handleTryProductInFittingRoom}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onAddToCart={handleAddSingleToCart}
        onTryInFittingRoom={handleTryProductInFittingRoom}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemove={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
