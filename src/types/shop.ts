export enum ProductCategory {
  ALL = 'ทั้งหมด',
  DRESS = 'เดรสลูกไม้',
  BLOUSE = 'เสื้อลูกไม้',
  SKIRT = 'กระโปรง',
  SET = 'เซตเข้าชุด',
}

export enum GarmentSize {
  S = 'S',
  M = 'M',
  L = 'L',
}

export enum PaymentMethod {
  COD = 'cod',
  PROMPTPAY = 'promptpay',
}

export interface SizeMeasurement {
  size: GarmentSize;
  chestCm: string;
  waistCm: string;
  lengthCm: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  category: ProductCategory;
  price: number;
  image: string;
  laceDetail: string;
  fabric: string;
  description: string;
  careNote: string;
  availabilityLabel: string;
  isFeatured?: boolean;
  colors: ColorOption[];
  sizes: SizeMeasurement[];
}

export interface CartItem {
  key: string;
  product: Product;
  size: GarmentSize;
  color: string;
  quantity: number;
}

export interface CustomerCheckoutInfo {
  fullName: string;
  phone: string;
  address: string;
  postalCode: string;
  note: string;
  paymentMethod: PaymentMethod;
}

export interface OrderConfirmation {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  customer: CustomerCheckoutInfo;
}
