import { ShoppingBag } from 'lucide-react';
import { formatBaht } from '../data/products';
import { GarmentSize, Product } from '../types/shop';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize, color: string) => void;
}

export function ProductCard({
  product,
  onSelectProduct,
  onQuickAdd,
}: ProductCardProps) {
  const defaultSize = product.sizes[1]?.size ?? product.sizes[0].size;
  const defaultColor = product.colors[0].name;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E8DFDB] bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Uniform 3:4 Product Image */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        aria-label={`ดูรายละเอียดสินค้า ${product.name}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F6F1EE] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#984554]"
      >
        <ResilientImage
          src={product.image}
          alt={product.name}
          fallbackTitle={product.name}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </button>

      {/* Card Body with identical field order */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Clean unboxed metadata with typographic separator */}
          <div className="flex items-center gap-2 text-xs text-[#6E5F5C]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.availabilityLabel}</span>
          </div>

          <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#261E1D]">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left transition-colors hover:text-[#984554] cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1 line-clamp-2 text-sm text-[#6E5F5C]">
            {product.laceDetail}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F0E9E5]">
          {/* Color swatches preview */}
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {product.colors.map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  aria-label={color.name}
                  className="inline-block h-3.5 w-3.5 rounded-full border border-[#D4C7C2]"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              <span className="ml-1 text-xs text-[#6E5F5C] truncate max-w-[140px]">
                {product.colors[0].name}
              </span>
            </div>

            <p className="text-[15px] font-semibold text-[#261E1D] tabular-nums whitespace-nowrap shrink-0">
              {formatBaht(product.price)}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="flex-1 min-h-[40px] rounded-lg border border-[#E8DFDB] bg-[#FDFBFA] px-3 py-2 text-xs font-medium text-[#261E1D] transition-colors duration-150 hover:border-[#984554] hover:text-[#984554] whitespace-nowrap cursor-pointer"
            >
              เลือกไซส์ / ดูแบบ
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product, defaultSize, defaultColor)}
              aria-label={`เพิ่ม ${product.name} ไซส์ ${defaultSize} ลงตะกร้า`}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#984554] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#823846] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ใส่ตะกร้า</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
