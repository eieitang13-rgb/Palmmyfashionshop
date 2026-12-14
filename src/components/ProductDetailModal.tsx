import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatBaht } from '../data/products';
import { GarmentSize, Product } from '../types/shop';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    size: GarmentSize,
    color: string,
    quantity: number
  ) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>(GarmentSize.M);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1]?.size ?? product.sizes[0].size);
      setSelectedColor(product.colors[0].name);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeSizeSpec =
    product.sizes.find((s) => s.size === selectedSize) ?? product.sizes[0];

  const handleConfirmAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E8DFDB] bg-[#FDFBFA] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างรายละเอียดสินค้า"
          className="absolute right-4 top-4 z-10 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#E8DFDB] bg-white/90 text-[#261E1D] transition-colors hover:bg-[#F6F1EE] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
          {/* Left gallery column */}
          <div className="bg-[#F6F1EE] md:col-span-5">
            <div className="aspect-[3/4] h-full w-full">
              <ResilientImage
                src={product.image}
                alt={product.name}
                fallbackTitle={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right contiguous purchase module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6E5F5C]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.availabilityLabel}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-display text-2xl font-semibold text-[#261E1D] sm:text-3xl"
              >
                {product.name}
              </h2>
              <p className="mt-0.5 text-xs text-[#6E5F5C]">{product.englishName}</p>

              <p className="mt-4 text-2xl font-semibold text-[#984554] tabular-nums">
                {formatBaht(product.price)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#6E5F5C]">
                {product.description}
              </p>

              {/* Color selector */}
              <div className="mt-6">
                <p className="text-xs font-medium text-[#261E1D]">
                  สีที่เลือก: <span className="font-normal text-[#6E5F5C]">{selectedColor}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#984554] bg-[#FBF3F4] font-medium text-[#261E1D]'
                            : 'border-[#E8DFDB] bg-white text-[#6E5F5C] hover:border-[#CBBDB8]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#D4C7C2]"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size selector + live measurement readout */}
              <div className="mt-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-[#261E1D]">เลือกขนาด (ไซส์)</p>
                  <p className="text-xs text-[#6E5F5C] tabular-nums">
                    อก {activeSizeSpec.chestCm} · เอว {activeSizeSpec.waistCm}
                  </p>
                </div>

                <div className="mt-2 grid grid-cols-3 gap-2">
                  {product.sizes.map((item) => {
                    const active = selectedSize === item.size;
                    return (
                      <button
                        key={item.size}
                        type="button"
                        onClick={() => setSelectedSize(item.size)}
                        className={`min-h-[42px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#984554] bg-[#984554] text-white'
                            : 'border-[#E8DFDB] bg-white text-[#261E1D] hover:border-[#984554]'
                        }`}
                      >
                        ไซส์ {item.size}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-lg border border-[#E8DFDB] bg-[#F6F1EE]/70 px-3.5 py-2.5 text-xs text-[#6E5F5C]">
                  <p className="tabular-nums">
                    สัดส่วนไซส์ {activeSizeSpec.size}: รอบอก {activeSizeSpec.chestCm} · รอบเอว{' '}
                    {activeSizeSpec.waistCm} · ความยาว {activeSizeSpec.lengthCm}
                  </p>
                </div>
              </div>

              {/* Fabric & Care Details */}
              <dl className="mt-5 space-y-2 border-t border-[#E8DFDB] pt-4 text-xs text-[#6E5F5C]">
                <div className="flex gap-2">
                  <dt className="shrink-0 font-medium text-[#261E1D]">รายละเอียดลูกไม้:</dt>
                  <dd>{product.laceDetail}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-medium text-[#261E1D]">เนื้อผ้า:</dt>
                  <dd>{product.fabric}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-medium text-[#261E1D]">การดูแลรักษา:</dt>
                  <dd>{product.careNote}</dd>
                </div>
              </dl>
            </div>

            {/* Bottom Sticky Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E8DFDB] pt-5">
              <div className="inline-flex items-center rounded-lg border border-[#E8DFDB] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="ลดจำนวน"
                  className="inline-flex min-h-[44px] min-w-[42px] items-center justify-center text-[#261E1D] transition-colors hover:bg-[#F6F1EE] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[36px] text-center text-sm font-medium text-[#261E1D] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="เพิ่มจำนวน"
                  className="inline-flex min-h-[44px] min-w-[42px] items-center justify-center text-[#261E1D] transition-colors hover:bg-[#F6F1EE] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#984554] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#823846] whitespace-nowrap cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>เพิ่มลงตะกร้าแล้ว</span>
                  </>
                ) : (
                  <span className="tabular-nums">
                    เพิ่มลงตะกร้า · {formatBaht(product.price * quantity)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
