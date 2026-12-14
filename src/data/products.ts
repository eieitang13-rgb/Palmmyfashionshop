import { GarmentSize, Product, ProductCategory } from '../types/shop';

export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_SHIPPING_FEE = 50;

export const PRODUCTS: Product[] = [
  {
    id: 'plm-chantilly-ivory',
    name: 'เดรสลูกไม้ชองติยี่แขนตุ๊กตา',
    englishName: 'Chantilly Ivory Lace Midi Dress',
    category: ProductCategory.DRESS,
    price: 1890,
    image: '/src/assets/images/dress_chantilly_ivory_1796003742013.jpg',
    laceDetail: 'ลูกไม้ชองติยี่ลายดอกไม้ฝรั่งเศส พร้อมโบว์ซาตินคาดเอว',
    fabric: 'ผ้าลูกไม้ทอลายเนื้อนุ่ม ซับในผ้าซาตินแมตต์เต็มตัว',
    description:
      'เดรสทรงเอไลน์คอหัวใจประดับลูกไม้ฝรั่งเศสทั้งตัว แขนตุ๊กตาโปร่งพองพอดี ช่วยเสริมช่วงเอวให้ดูเรียวละมุน สวมใส่สบายไม่คันผิว เหมาะสำหรับวันพิเศษ งานเลี้ยงน้ำชา หรือออกเดต',
    careNote: 'ซักมือด้วยน้ำเย็น หลีกเลี่ยงการบิดแรง และรีดด้วยไฟอ่อนผ่านผ้าขาวบาง',
    availabilityLabel: 'พร้อมส่ง',
    isFeatured: true,
    colors: [
      { name: 'สีงาช้าง (Ivory)', hex: '#F3ECE1' },
      { name: 'สีขาวนม (Milky White)', hex: '#FBF9F6' },
    ],
    sizes: [
      { size: GarmentSize.S, chestCm: '82 ซม. (32")', waistCm: '66 ซม. (26")', lengthCm: '112 ซม.' },
      { size: GarmentSize.M, chestCm: '86 ซม. (34")', waistCm: '70 ซม. (27.5")', lengthCm: '114 ซม.' },
      { size: GarmentSize.L, chestCm: '91 ซม. (36")', waistCm: '75 ซม. (29.5")', lengthCm: '116 ซม.' },
    ],
  },
  {
    id: 'plm-blush-peterpan',
    name: 'เสื้อคอปกบัวลูกไม้วินเทจ',
    englishName: 'Blush Rose Peter Pan Lace Blouse',
    category: ProductCategory.BLOUSE,
    price: 990,
    image: '/src/assets/images/blouse_rose_ruffle_1796003741911.jpg',
    laceDetail: 'ปกบัวปักลูกไม้ฉลุลายดอกไม้ และข้อมือลูกไม้หยัก',
    fabric: 'ผ้าคอตตอนลินินทอละเอียด ระบายอากาศดี',
    description:
      'เสื้อเชิ้ตแขนยาวสีชมพูกลีบกุหลาบอ่อน โดดเด่นด้วยปกบัวขนาดกำลังดีปักลายลูกไม้วินเทจและกระดุมมุกแท้ตลอดแนว แมตช์ง่ายทั้งกับกระโปรงลูกไม้และกางเกงเอวสูง',
    careNote: 'แนะนำซักมือหรือใส่ถุงถนอมผ้าโหมดอ่อนโยน ตากในที่ร่ม',
    availabilityLabel: 'พร้อมส่ง',
    colors: [
      { name: 'ชมพูกลีบกุหลาบ (Blush Rose)', hex: '#EFCFD0' },
      { name: 'ครีมอ่อน (Soft Cream)', hex: '#F5EFE6' },
    ],
    sizes: [
      { size: GarmentSize.S, chestCm: '88 ซม. (34.5")', waistCm: 'ฟรี', lengthCm: '56 ซม.' },
      { size: GarmentSize.M, chestCm: '94 ซม. (37")', waistCm: 'ฟรี', lengthCm: '58 ซม.' },
      { size: GarmentSize.L, chestCm: '100 ซม. (39.5")', waistCm: 'ฟรี', lengthCm: '60 ซม.' },
    ],
  },
  {
    id: 'plm-lavender-tulle',
    name: 'เดรสผ้ามุ้งปักลูกไม้พฤกษา',
    englishName: 'Lavender Embroidered Lace Gown',
    category: ProductCategory.DRESS,
    price: 2190,
    image: '/src/assets/images/dress_lavender_tulle_1796003743182.jpg',
    laceDetail: 'ปักลูกไม้ช่อพฤกษาขาวบนผ้ามุ้งอัดพลีทเล่นระดับ',
    fabric: 'ผ้ามุ้งเนื้อนุ่มพิเศษหลายชั้น ซับในผ้าวิสโคสเนื้อลื่น',
    description:
      'เดรสยาวคอเหลี่ยมสีม่วงลาเวนเดอร์พาสเทล ตกแต่งช่อลูกไม้ปักนูนตั้งแต่ช่วงอกไล่ระดับลงสู่กระโปรงระบายชั้น พลิ้วไหวเบาสบาย ให้ลุคอ่อนหวานดุจเจ้าหญิงในสวนดอกไม้',
    careNote: 'ซักมือเบาๆ ห้ามปั่นแห้ง แขวนผึ่งบนไม้แขวนบุฟองน้ำ',
    availabilityLabel: 'รุ่นจำนวนจำกัด',
    colors: [
      { name: 'ม่วงลาเวนเดอร์ (Lavender)', hex: '#D8CCE3' },
      { name: 'ชมพูมุก (Pearl Pink)', hex: '#F1DCE2' },
    ],
    sizes: [
      { size: GarmentSize.S, chestCm: '82 ซม. (32")', waistCm: '65 ซม. (25.5")', lengthCm: '124 ซม.' },
      { size: GarmentSize.M, chestCm: '87 ซม. (34")', waistCm: '70 ซม. (27.5")', lengthCm: '126 ซม.' },
      { size: GarmentSize.L, chestCm: '92 ซม. (36")', waistCm: '75 ซม. (29.5")', lengthCm: '128 ซม.' },
    ],
  },
  {
    id: 'plm-cream-tiered-skirt',
    name: 'กระโปรงลูกไม้ฉลุระบายสามชั้น',
    englishName: 'Vanilla Cream Tiered Lace Skirt',
    category: ProductCategory.SKIRT,
    price: 1150,
    image: '/src/assets/images/skirt_cream_tiered_1796003744094.jpg',
    laceDetail: 'ขอบลูกไม้ถักโครเชต์และผ้าฉลุลายดอกไม้สลับชั้น',
    fabric: 'ผ้าคอตตอนวอยล์ 100% พร้อมซับในผ้าฝ้ายเต็มความยาว',
    description:
      'กระโปรงทรงเอความยาวคลุมเข่าสีครีมวานิลลา เอวเชือกรูดปรับกระชับได้จริง ตกแต่งเทปลูกไม้ถักประณีต 3 ระดับ ชายกระโปรงหยักโค้งละมุน สวมใส่สบายในทุกวัน',
    careNote: 'ซักเครื่องในถุงตาข่ายน้ำอุณหภูมิปกติ รีดไอน้ำอ่อนๆ',
    availabilityLabel: 'พร้อมส่ง',
    colors: [
      { name: 'ครีมวานิลลา (Vanilla Cream)', hex: '#F6F0E4' },
      { name: 'ขาวบริสุทธิ์ (Pure White)', hex: '#FAFAFA' },
    ],
    sizes: [
      { size: GarmentSize.S, chestCm: '—', waistCm: '62–72 ซม. (24–28")', lengthCm: '78 ซม.' },
      { size: GarmentSize.M, chestCm: '—', waistCm: '68–78 ซม. (27–31")', lengthCm: '80 ซม.' },
      { size: GarmentSize.L, chestCm: '—', waistCm: '74–84 ซม. (29–33")', lengthCm: '82 ซม.' },
    ],
  },
  {
    id: 'plm-sky-eyelet-set',
    name: 'เซตสองชิ้นผ้าฉลุลูกไม้สีฟ้าพาสเทล',
    englishName: 'Sky Blue Eyelet Lace Two-Piece Set',
    category: ProductCategory.SET,
    price: 1590,
    image: '/src/assets/images/set_babyblue_coquette_1796003744768.jpg',
    laceDetail: 'แต่งระบายไหล่และชายเสื้อลูกไม้ฉลุทั้งชุด',
    fabric: 'ผ้าคอตตอนอิงลิชอายเล็ต ซับในคอตตอนเนื้อนุ่ม',
    description:
      'ชุดเซตเสื้อครอปคอเหลี่ยมแต่งระบายช่วงไหล่คู่กับกระโปรงทรงบานระบายชั้น สีฟ้าเบบี้บลูสดใส ตัดเย็บด้วยผ้าฉลุลายลูกไม้ทั้งชุด ให้ความรู้สึกอ่อนหวานและคล่องตัว',
    careNote: 'ซักมือหรือซักโหมดถนอมผ้า แยกซักผ้าสีอ่อน',
    availabilityLabel: 'พร้อมส่ง',
    colors: [
      { name: 'ฟ้าพาสเทล (Powder Blue)', hex: '#C6D9EC' },
      { name: 'งาช้าง (Ivory)', hex: '#F4EDE2' },
    ],
    sizes: [
      { size: GarmentSize.S, chestCm: '82 ซม. (32")', waistCm: '64 ซม. (25")', lengthCm: 'เสื้อ 39 / กระโปรง 68 ซม.' },
      { size: GarmentSize.M, chestCm: '86 ซม. (34")', waistCm: '69 ซม. (27")', lengthCm: 'เสื้อ 41 / กระโปรง 70 ซม.' },
      { size: GarmentSize.L, chestCm: '91 ซม. (36")', waistCm: '74 ซม. (29")', lengthCm: 'เสื้อ 43 / กระโปรง 72 ซม.' },
    ],
  },
  {
    id: 'plm-mint-bow-cardigan',
    name: 'เสื้อคลุมถักปกโครเชต์ผูกโบว์',
    englishName: 'Mint Crochet Lace Bow Cardigan',
    category: ProductCategory.BLOUSE,
    price: 1250,
    image: '/src/assets/images/cardigan_mint_crochet_1796003745567.jpg',
    laceDetail: 'ปกโครเชต์ถักมือสีครีม ขอบแขนหยัก และโบว์ซาติน 3 จุด',
    fabric: 'ไหมพรมคอตตอนทอละเอียดเนื้อนุ่ม ไม่เป็นขุย',
    description:
      'คาร์ดิแกนไหมพรมสีเขียวมิ้นท์ละมุน ตกแต่งปกและปลายแขนด้วยลูกไม้โครเชต์สีครีมเนื้อนุ่ม พร้อมโบว์ริบบิ้นซาตินผูกหน้าสุดน่ารัก สวมคลุมทับเดรสหรือใส่เดี่ยวก็สวยหวาน',
    careNote: 'ซักมือเบาๆ ไม่แขวนตากขณะเปียก ให้วางตากแนวราบเพื่อรักษารูปทรง',
    availabilityLabel: 'พร้อมส่ง',
    colors: [
      { name: 'เขียวมิ้นท์ (Pastel Mint)', hex: '#C6DDD5' },
      { name: 'ชมพูพาสเทล (Soft Pink)', hex: '#F2D6DB' },
    ],
    sizes: [
      { size: GarmentSize.S, chestCm: '90 ซม. (35")', waistCm: 'ฟรี', lengthCm: '48 ซม.' },
      { size: GarmentSize.M, chestCm: '96 ซม. (38")', waistCm: 'ฟรี', lengthCm: '50 ซม.' },
      { size: GarmentSize.L, chestCm: '102 ซม. (40")', waistCm: 'ฟรี', lengthCm: '52 ซม.' },
    ],
  },
];

export function formatBaht(amount: number): string {
  return `฿${amount.toLocaleString('th-TH')}`;
}
