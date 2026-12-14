import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: 'หน้าแรก' },
    { href: '#collection', label: 'สินค้าทั้งหมด' },
    { href: '#craftsmanship', label: 'เรื่องราวลูกไม้' },
    { href: '#contact', label: 'ติดต่อร้าน' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DFDB] bg-[#FDFBFA]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          className="font-display text-xl font-semibold tracking-tight text-[#261E1D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#984554] sm:text-2xl"
        >
          PALMMY fashion shop
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden items-center gap-7 text-sm font-normal text-[#6E5F5C] md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors duration-150 hover:border-[#984554] hover:text-[#261E1D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#984554]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#984554] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#823846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#984554] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>ตะกร้าสินค้า</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#E8DFDB] text-[#261E1D] transition-colors hover:bg-[#F6F1EE] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="เมนูนำทางมือถือ"
          className="border-t border-[#E8DFDB] bg-[#FDFBFA] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center rounded-md px-3 text-sm text-[#261E1D] transition-colors hover:bg-[#F6F1EE]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
