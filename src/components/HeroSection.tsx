import { ArrowRight } from 'lucide-react';
import { formatBaht } from '../data/products';
import { Product } from '../types/shop';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  featuredProduct: Product;
  onInspectProduct: (product: Product) => void;
}

export function HeroSection({
  featuredProduct,
  onInspectProduct,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="border-b border-[#E8DFDB] bg-[#FDFBFA]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left column: Editorial copy & primary CTA */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium tracking-wide text-[#984554]">
            คอลเลกชันใหม่จาก PALMMY fashion shop · งานลูกไม้ตัดเย็บพิเศษ
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.14] text-[#261E1D] text-balance">
            ความอ่อนหวานที่ถักทอด้วยลูกไม้ประณีต
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6E5F5C]">
            คัดสรรชุดเดรส เสื้อคอปกบัว และกระโปรงประดับลูกไม้ฝรั่งเศสเนื้อนุ่ม
            พร้อมซับในเต็มตัวที่สวมใส่สบายตลอดวัน เพื่อเติมความละมุนให้ทุกโอกาสสำคัญของคุณ
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#collection"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#984554] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#823846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#984554] whitespace-nowrap shrink-0"
            >
              <span>เลือกชมคอลเลกชัน</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onInspectProduct(featuredProduct)}
              className="inline-flex min-h-[44px] items-center border-b border-[#261E1D]/30 px-1 py-2 text-sm font-medium text-[#261E1D] transition-colors duration-150 hover:border-[#984554] hover:text-[#984554] whitespace-nowrap shrink-0 cursor-pointer"
            >
              ดูชุดซิกเนเจอร์ ({formatBaht(featuredProduct.price)})
            </button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E8DFDB] pt-6">
            <div>
              <dt className="text-xs text-[#6E5F5C]">เนื้อผ้าลูกไม้</dt>
              <dd className="mt-1 text-sm font-medium text-[#261E1D]">นุ่มสบาย ไม่คันผิว</dd>
            </div>
            <div>
              <dt className="text-xs text-[#6E5F5C]">งานตัดเย็บ</dt>
              <dd className="mt-1 text-sm font-medium text-[#261E1D]">มีซับในซาตินเต็มตัว</dd>
            </div>
            <div>
              <dt className="text-xs text-[#6E5F5C]">บริการจัดส่ง</dt>
              <dd className="mt-1 text-sm font-medium text-[#261E1D] tabular-nums">
                ฟรีเมื่อครบ ฿1,500
              </dd>
            </div>
          </dl>
        </div>

        {/* Right column: Full-height editorial portrait */}
        <div className="flex flex-col lg:col-span-6">
          <div className="group relative flex-1 overflow-hidden rounded-xl border border-[#E8DFDB] bg-[#F6F1EE]">
            <button
              type="button"
              onClick={() => onInspectProduct(featuredProduct)}
              aria-label={`ดูรายละเอียด ${featuredProduct.name}`}
              className="block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#984554]"
            >
              <div className="aspect-[3/4] w-full lg:h-full lg:max-h-[580px]">
                <ResilientImage
                  src={featuredProduct.image}
                  alt={`${featuredProduct.name} — ${featuredProduct.laceDetail}`}
                  fallbackTitle={featuredProduct.name}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6 text-white">
                <p className="text-xs text-white/85">
                  ชุดแนะนำประจำคอลเลกชัน · {featuredProduct.category}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-4">
                  <p className="text-base font-medium sm:text-lg">
                    {featuredProduct.name}
                  </p>
                  <p className="text-base font-semibold tabular-nums whitespace-nowrap shrink-0">
                    {formatBaht(featuredProduct.price)}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
