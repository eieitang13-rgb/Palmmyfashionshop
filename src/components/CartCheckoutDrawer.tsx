import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  formatBaht,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/products';
import {
  CartItem,
  CustomerCheckoutInfo,
  OrderConfirmation,
  PaymentMethod,
} from '../types/shop';
import { ResilientImage } from './ResilientImage';

type DrawerStep = 'cart' | 'checkout' | 'receipt';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (customer: CustomerCheckoutInfo) => OrderConfirmation;
  latestOrder: OrderConfirmation | null;
  initialStep?: DrawerStep;
}

export function CartCheckoutDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
  latestOrder,
  initialStep = 'cart',
}: CartCheckoutDrawerProps) {
  const [step, setStep] = useState<DrawerStep>(initialStep);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.COD);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialStep === 'receipt' && latestOrder) {
        setConfirmedOrder(latestOrder);
        setStep('receipt');
      } else {
        setStep('cart');
      }
      setFormError(null);
    }
  }, [isOpen, initialStep, latestOrder]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[^0-9]/g, '');
    const cleanedPostal = postalCode.replace(/[^0-9]/g, '');

    if (fullName.trim().length < 2) {
      setFormError('กรุณากรอกชื่อ-นามสกุลผู้รับสินค้า');
      return;
    }
    if (cleanedPhone.length < 9 || cleanedPhone.length > 10) {
      setFormError('กรุณากรอกเบอร์โทรศัพท์ที่ติดต่อได้ 9–10 หลัก');
      return;
    }
    if (address.trim().length < 8) {
      setFormError('กรุณากรอกที่อยู่จัดส่งให้ครบถ้วน');
      return;
    }
    if (cleanedPostal.length !== 5) {
      setFormError('กรุณากรอกรหัสไปรษณีย์ 5 หลักให้ถูกต้อง');
      return;
    }

    setFormError(null);
    const receipt = onCompleteOrder({
      fullName: fullName.trim(),
      phone: cleanedPhone,
      address: address.trim(),
      postalCode: cleanedPostal,
      note: note.trim(),
      paymentMethod,
    });
    setConfirmedOrder(receipt);
    setStep('receipt');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="ตะกร้าสินค้าและการสั่งซื้อ"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#E8DFDB] bg-[#FDFBFA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E8DFDB] px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="ย้อนกลับไปตะกร้าสินค้า"
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#E8DFDB] text-[#261E1D] hover:bg-[#F6F1EE] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-semibold text-[#261E1D]">
              {step === 'cart' && 'ตะกร้าสินค้าของคุณ'}
              {step === 'checkout' && 'ข้อมูลจัดส่งและชำระเงิน'}
              {step === 'receipt' && 'สรุปคำสั่งซื้อเรียบร้อย'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดตะกร้าสินค้า"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#E8DFDB] text-[#261E1D] transition-colors hover:bg-[#F6F1EE] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6F1EE] text-[#984554]">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-base font-medium text-[#261E1D]">
                    ยังไม่มีสินค้าในตะกร้า
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6E5F5C]">
                    เลือกชมชุดเดรส เสื้อคอปกบัว และกระโปรงลูกไม้แสนหวานจากคอลเลกชันของเราได้เลยค่ะ
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 min-h-[42px] rounded-lg bg-[#984554] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#823846] cursor-pointer"
                  >
                    เลือกชมสินค้าต่อ
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Free shipping threshold bar */}
                  <div className="rounded-xl border border-[#E8DFDB] bg-[#F6F1EE] p-3.5">
                    <p className="text-xs text-[#261E1D] tabular-nums">
                      {isFreeShipping ? (
                        <span className="font-medium text-[#984554]">
                          ยินดีด้วยค่ะ! คำสั่งซื้อนี้ได้รับสิทธิ์จัดส่งฟรีแล้ว
                        </span>
                      ) : (
                        <>
                          ช้อปเพิ่มอีก{' '}
                          <span className="font-semibold text-[#984554]">
                            {formatBaht(remainingForFreeShipping)}
                          </span>{' '}
                          เพื่อรับสิทธิ์จัดส่งฟรี (ครบ ฿1,500)
                        </>
                      )}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E8DFDB]">
                      <div
                        className="h-full rounded-full bg-[#984554] transition-all duration-300"
                        style={{ width: `${freeShippingProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Itemized cart list */}
                  <ul className="divide-y divide-[#E8DFDB]">
                    {items.map((item) => (
                      <li key={item.key} className="flex gap-4 py-4">
                        <div className="h-24 w-18 shrink-0 overflow-hidden rounded-lg border border-[#E8DFDB] bg-[#F6F1EE]">
                          <ResilientImage
                            src={item.product.image}
                            alt={item.product.name}
                            fallbackTitle={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-medium text-[#261E1D]">
                                {item.product.name}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#6E5F5C]">
                                ไซส์ {item.size} · {item.color}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`ลบ ${item.product.name} ออกจากตะกร้า`}
                              className="p-1.5 text-[#6E5F5C] transition-colors hover:text-[#984554] cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-md border border-[#E8DFDB] bg-white">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="ลดจำนวนสินค้า"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#261E1D] hover:bg-[#F6F1EE] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[28px] text-center text-xs font-medium text-[#261E1D] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label="เพิ่มจำนวนสินค้า"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#261E1D] hover:bg-[#F6F1EE] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <p className="text-sm font-semibold text-[#261E1D] tabular-nums">
                              {formatBaht(item.product.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#984554]/40 bg-[#FBF3F4] px-3.5 py-2.5 text-xs font-medium text-[#823846]"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#261E1D]"
                >
                  ชื่อ-นามสกุลผู้รับ *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="เช่น ณัฐชา วงศ์สุวรรณ"
                  className="mt-1.5 w-full rounded-lg border border-[#E8DFDB] bg-white px-3.5 py-2.5 text-sm text-[#261E1D] placeholder:text-[#A59895] focus:border-[#984554] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#261E1D]"
                >
                  เบอร์โทรศัพท์ติดต่อ *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="เช่น 0812345678"
                  className="mt-1.5 w-full rounded-lg border border-[#E8DFDB] bg-white px-3.5 py-2.5 text-sm text-[#261E1D] tabular-nums placeholder:text-[#A59895] focus:border-[#984554] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-[#261E1D]"
                >
                  ที่อยู่จัดส่ง (บ้านเลขที่ ถนน ตำบล/แขวง อำเภอ/เขต จังหวัด) *
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="บ้านเลขที่ ซอย ถนน แขวง เขต จังหวัด"
                  className="mt-1.5 w-full rounded-lg border border-[#E8DFDB] bg-white px-3.5 py-2.5 text-sm text-[#261E1D] placeholder:text-[#A59895] focus:border-[#984554] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="checkout-postal"
                    className="block text-xs font-medium text-[#261E1D]"
                  >
                    รหัสไปรษณีย์ *
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10110"
                    className="mt-1.5 w-full rounded-lg border border-[#E8DFDB] bg-white px-3.5 py-2.5 text-sm text-[#261E1D] tabular-nums placeholder:text-[#A59895] focus:border-[#984554] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-note"
                    className="block text-xs font-medium text-[#261E1D]"
                  >
                    หมายเหตุถึงร้าน (ถ้ามี)
                  </label>
                  <input
                    id="checkout-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="เช่น ห่อของขวัญ"
                    className="mt-1.5 w-full rounded-lg border border-[#E8DFDB] bg-white px-3.5 py-2.5 text-sm text-[#261E1D] placeholder:text-[#A59895] focus:border-[#984554] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-medium text-[#261E1D]">ช่องทางการชำระเงิน</p>
                <div className="mt-2 space-y-2">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                      paymentMethod === PaymentMethod.COD
                        ? 'border-[#984554] bg-[#FBF3F4]'
                        : 'border-[#E8DFDB] bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === PaymentMethod.COD}
                      onChange={() => setPaymentMethod(PaymentMethod.COD)}
                      className="mt-1 accent-[#984554]"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#261E1D]">
                        เก็บเงินปลายทาง (COD)
                      </p>
                      <p className="text-xs text-[#6E5F5C]">
                        ชำระเงินสดหรือสแกนจ่ายกับพนักงานจัดส่งเมื่อได้รับพัสดุ ไม่มีค่าธรรมเนียมเพิ่ม
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                      paymentMethod === PaymentMethod.PROMPTPAY
                        ? 'border-[#984554] bg-[#FBF3F4]'
                        : 'border-[#E8DFDB] bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === PaymentMethod.PROMPTPAY}
                      onChange={() => setPaymentMethod(PaymentMethod.PROMPTPAY)}
                      className="mt-1 accent-[#984554]"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#261E1D]">
                        พร้อมเพย์ / โอนชำระผ่านธนาคาร
                      </p>
                      <p className="text-xs text-[#6E5F5C]">
                        รับเลขบัญชีและคิวอาร์โค้ดในใบยืนยันคำสั่งซื้อทันทีหลังกดสั่งซื้อ
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </form>
          )}

          {step === 'receipt' && confirmedOrder && (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#E8DFDB] bg-white p-5 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF3F4] text-[#984554]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs font-medium text-[#984554] tabular-nums">
                  คำสั่งซื้อ #{confirmedOrder.orderNumber} ยืนยันเรียบร้อย
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#261E1D]">
                  กำลังเตรียมจัดส่งชุดลูกไม้ให้คุณ
                </h3>
                <p className="mt-1.5 text-xs text-[#6E5F5C]">
                  จัดส่งภายใน 1–2 วันทำการ พร้อมถุงผ้าถนอมชุดลูกไม้ทุกออเดอร์
                </p>
              </div>

              <div className="rounded-xl border border-[#E8DFDB] bg-white p-4 space-y-3 text-xs">
                <p className="font-medium text-[#261E1D]">ข้อมูลผู้รับและการชำระเงิน</p>
                <div className="space-y-1 text-[#6E5F5C]">
                  <p>
                    ผู้รับ: <span className="text-[#261E1D]">{confirmedOrder.customer.fullName}</span>
                  </p>
                  <p className="tabular-nums">
                    โทร: <span className="text-[#261E1D]">{confirmedOrder.customer.phone}</span>
                  </p>
                  <p>
                    ที่อยู่:{' '}
                    <span className="text-[#261E1D]">
                      {confirmedOrder.customer.address} {confirmedOrder.customer.postalCode}
                    </span>
                  </p>
                  <p>
                    ชำระเงิน:{' '}
                    <span className="text-[#261E1D]">
                      {confirmedOrder.customer.paymentMethod === PaymentMethod.COD
                        ? 'เก็บเงินปลายทาง (COD)'
                        : 'พร้อมเพย์ / โอนชำระผ่านธนาคาร'}
                    </span>
                  </p>
                </div>

                {confirmedOrder.customer.paymentMethod === PaymentMethod.PROMPTPAY && (
                  <div className="rounded-lg border border-[#E8DFDB] bg-[#F6F1EE] p-3 text-[#261E1D]">
                    <p className="font-medium">บัญชีร้าน PALMMY fashion shop</p>
                    <p className="mt-0.5 tabular-nums text-[#6E5F5C]">
                      พร้อมเพย์: 089-415-7890 · ยอดชำระ {formatBaht(confirmedOrder.total)}
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[#E8DFDB] bg-white p-4">
                <p className="text-xs font-medium text-[#261E1D]">รายการสินค้าที่สั่งซื้อ</p>
                <ul className="mt-3 divide-y divide-[#F0E9E5] text-xs">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <div>
                        <p className="font-medium text-[#261E1D]">{item.product.name}</p>
                        <p className="text-[#6E5F5C]">
                          ไซส์ {item.size} · {item.color} · จำนวน {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium text-[#261E1D] tabular-nums shrink-0">
                        {formatBaht(item.product.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 space-y-1.5 border-t border-[#E8DFDB] pt-3 text-xs">
                  <div className="flex justify-between text-[#6E5F5C]">
                    <span>ยอดรวมสินค้า</span>
                    <span className="tabular-nums">{formatBaht(confirmedOrder.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#6E5F5C]">
                    <span>ค่าจัดส่ง</span>
                    <span className="tabular-nums">
                      {confirmedOrder.shippingFee === 0
                        ? 'ฟรี'
                        : formatBaht(confirmedOrder.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm font-semibold text-[#261E1D]">
                    <span>ยอดชำระสุทธิ</span>
                    <span className="text-[#984554] tabular-nums">
                      {formatBaht(confirmedOrder.total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step === 'cart' && items.length > 0 && (
          <div className="border-t border-[#E8DFDB] bg-white px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6E5F5C]">
                <span>ยอดรวมสินค้า</span>
                <span className="tabular-nums">{formatBaht(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6E5F5C]">
                <span>ค่าจัดส่ง</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'ฟรี' : formatBaht(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F0E9E5] pt-2 text-base font-semibold text-[#261E1D]">
                <span>ยอดรวมทั้งหมด</span>
                <span className="text-[#984554] tabular-nums">{formatBaht(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full min-h-[44px] rounded-lg bg-[#984554] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#823846] cursor-pointer"
            >
              ดำเนินการสั่งซื้อ
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="border-t border-[#E8DFDB] bg-white px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm font-semibold text-[#261E1D]">
              <span>ยอดชำระทั้งหมด ({items.reduce((s, i) => s + i.quantity, 0)} ชิ้น)</span>
              <span className="text-[#984554] tabular-nums">{formatBaht(total)}</span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full min-h-[44px] rounded-lg bg-[#984554] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#823846] cursor-pointer"
            >
              ยืนยันคำสั่งซื้อ
            </button>
          </div>
        )}

        {step === 'receipt' && (
          <div className="border-t border-[#E8DFDB] bg-white px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] rounded-lg bg-[#261E1D] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3A2E2C] cursor-pointer"
            >
              กลับไปเลือกชมสินค้าต่อ
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
