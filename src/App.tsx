/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AtelierStorySection } from './components/AtelierStorySection';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
} from './data/products';
import {
  CartItem,
  CustomerCheckoutInfo,
  GarmentSize,
  OrderConfirmation,
  Product,
  ProductCategory,
} from './types/shop';

const CART_STORAGE_KEY = 'palmmy_cart_v1';
const ORDER_STORAGE_KEY = 'palmmy_latest_order_v1';

type SortOption = 'recommended' | 'price-asc' | 'price-desc';

const CATEGORIES: ProductCategory[] = [
  ProductCategory.ALL,
  ProductCategory.DRESS,
  ProductCategory.BLOUSE,
  ProductCategory.SKIRT,
  ProductCategory.SET,
];

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [latestOrder, setLatestOrder] = useState<OrderConfirmation | null>(() => {
    try {
      const saved = localStorage.getItem(ORDER_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderConfirmation) : null;
    } catch {
      return null;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(
    ProductCategory.ALL
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('recommended');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [drawerStep, setDrawerStep] = useState<'cart' | 'receipt'>('cart');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === ProductCategory.ALL ||
        product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.englishName.toLowerCase().includes(query) ||
        product.laceDetail.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortOption === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOption === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortOption]);

  const handleAddToCart = (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity = 1
  ) => {
    const key = `${product.id}__${size}__${color}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { key, product, size, color, quantity }];
    });
    setToastMessage(`เพิ่ม "${product.name}" (ไซส์ ${size}) ลงตะกร้าแล้ว`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCompleteOrder = (
    customer: CustomerCheckoutInfo
  ): OrderConfirmation => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const shippingFee =
      subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shippingFee;
    const orderCode = `PLM-${Math.floor(1000 + Math.random() * 9000)}`;

    const confirmation: OrderConfirmation = {
      orderNumber: orderCode,
      createdAt: new Date().toISOString(),
      items: [...cart],
      subtotal,
      shippingFee,
      total,
      customer,
    };

    setLatestOrder(confirmation);
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(confirmation));
    } catch {
      // Ignore storage quota errors
    }
    setCart([]);
    return confirmation;
  };

  const openCartDrawer = () => {
    setDrawerStep('cart');
    setCartOpen(true);
  };

  const openLatestReceipt = () => {
    if (!latestOrder) return;
    setDrawerStep('receipt');
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FDFBFA] text-[#261E1D]">
      <Navbar cartCount={totalCartCount} onOpenCart={openCartDrawer} />

      <main>
        <HeroSection
          featuredProduct={PRODUCTS[0]}
          onInspectProduct={setActiveProduct}
        />

        {/* Featured Lace Collection & Filterable Catalog */}
        <section
          id="collection"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#E8DFDB] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#984554]">
                PALMMY Lace Collection
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#261E1D] sm:text-4xl">
                สินค้าแนวหวานประดับลูกไม้
              </h2>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-56 sm:flex-initial">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5F5C]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาชื่อรุ่น หรือลายลูกไม้..."
                  aria-label="ค้นหาสินค้า"
                  className="min-h-[40px] w-full rounded-lg border border-[#E8DFDB] bg-white pl-9 pr-3 text-sm text-[#261E1D] placeholder:text-[#A59895] focus:border-[#984554] focus:outline-none"
                />
              </div>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                aria-label="เรียงลำดับสินค้า"
                className="min-h-[40px] rounded-lg border border-[#E8DFDB] bg-white px-3 text-sm text-[#261E1D] focus:border-[#984554] focus:outline-none cursor-pointer"
              >
                <option value="recommended">เรียงตาม: แนะนำ</option>
                <option value="price-asc">ราคา: น้อยไปมาก</option>
                <option value="price-desc">ราคา: มากไปน้อย</option>
              </select>
            </div>
          </div>

          {/* Interactive Segmented Category Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="หมวดหมู่เสื้อผ้า"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F6F1EE] p-1"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#261E1D] shadow-xs'
                        : 'text-[#6E5F5C] hover:text-[#261E1D]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#6E5F5C] tabular-nums">
              แสดง {filteredProducts.length} รายการ
            </p>
          </div>

          {/* 3-Column Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-xl border border-[#E8DFDB] bg-white px-6 py-14 text-center">
              <p className="text-base font-medium text-[#261E1D]">
                ไม่พบสินค้าที่ตรงกับคำค้นหาของคุณ
              </p>
              <p className="mt-1 text-sm text-[#6E5F5C]">
                ลองเลือกหมวดหมู่ทั้งหมด หรือล้างคำค้นหาเพื่อดูชุดลูกไม้รุ่นอื่นนะคะ
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(ProductCategory.ALL);
                  setSearchQuery('');
                }}
                className="mt-5 min-h-[40px] rounded-lg bg-[#984554] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#823846] cursor-pointer"
              >
                แสดงสินค้าทั้งหมด
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={setActiveProduct}
                  onQuickAdd={(item, size, color) =>
                    handleAddToCart(item, size, color, 1)
                  }
                />
              ))}
            </div>
          )}
        </section>

        <AtelierStorySection />
      </main>

      <Footer
        latestOrder={latestOrder}
        onViewLatestOrder={openLatestReceipt}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-over Cart & Checkout Drawer */}
      <CartCheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
        latestOrder={latestOrder}
        initialStep={drawerStep}
      />

      {/* Non-blocking subtle add-to-cart feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-xl border border-[#E8DFDB] bg-[#261E1D] px-4 py-3 text-xs text-white shadow-lg"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={openCartDrawer}
            className="border-b border-white/60 font-medium text-[#F5C6CE] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            เปิดตะกร้า
          </button>
        </div>
      )}
    </div>
  );
}
