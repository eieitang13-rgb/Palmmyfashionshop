import { OrderConfirmation } from '../types/shop';

interface FooterProps {
  latestOrder: OrderConfirmation | null;
  onViewLatestOrder: () => void;
}

export function Footer({ latestOrder, onViewLatestOrder }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-[#E8DFDB] bg-[#FDFBFA] py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-[#261E1D]">
              PALMMY fashion shop
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6E5F5C]">
              ร้านเสื้อผ้าออนไลน์แนวหวานประดับลูกไม้ คัดสรรงานตัดเย็บประณีต
              จัดส่งทั่วประเทศไทยพร้อมบริการเก็บเงินปลายทาง
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#261E1D]">หมวดหมู่สินค้า</p>
            <ul className="mt-3 space-y-2 text-sm text-[#6E5F5C]">
              <li>
                <a href="#collection" className="hover:text-[#984554] transition-colors">
                  เดรสลูกไม้ทั้งหมด
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#984554] transition-colors">
                  เสื้อคอปกบัวและคาร์ดิแกน
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#984554] transition-colors">
                  กระโปรงลูกไม้และชุดเซต
                </a>
              </li>
              <li>
                <a href="#craftsmanship" className="hover:text-[#984554] transition-colors">
                  เรื่องราวงานลูกไม้
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#261E1D]">ติดต่อสอบถามและสั่งตัด</p>
            <dl className="mt-3 space-y-1.5 text-sm text-[#6E5F5C]">
              <div>
                <dt className="inline">Line Official: </dt>
                <dd className="inline text-[#261E1D]">@palmmyfashion</dd>
              </div>
              <div>
                <dt className="inline">Instagram: </dt>
                <dd className="inline text-[#261E1D]">@palmmy.lace</dd>
              </div>
              <div>
                <dt className="inline">อีเมล: </dt>
                <dd className="inline text-[#261E1D]">hello@palmmyfashion.th</dd>
              </div>
              <div>
                <dt className="inline">เวลาทำการ: </dt>
                <dd className="inline text-[#261E1D] tabular-nums">ทุกวัน 10:00 – 20:00 น.</dd>
              </div>
            </dl>

            {latestOrder && (
              <button
                type="button"
                onClick={onViewLatestOrder}
                className="mt-4 inline-flex min-h-[38px] items-center rounded-lg border border-[#E8DFDB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#984554] transition-colors hover:border-[#984554] cursor-pointer tabular-nums"
              >
                ดูใบเสร็จคำสั่งซื้อล่าสุด (#{latestOrder.orderNumber})
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E8DFDB] pt-6 text-xs text-[#6E5F5C] sm:flex-row sm:items-center">
          <p>© 2026 PALMMY fashion shop. สงวนลิขสิทธิ์</p>
          <p>เปลี่ยนไซส์ได้ภายใน 7 วัน · แพ็กพร้อมถุงผ้าถนอมลูกไม้</p>
        </div>
      </div>
    </footer>
  );
}
