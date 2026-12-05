export type BrandId = 'essence' | 'hair' | 'sandale';

export type ProductShape =
  | 'bottle'
  | 'mist'
  | 'oil'
  | 'box'
  | 'minis'
  | 'wig'
  | 'bob'
  | 'weave'
  | 'closure'
  | 'serum'
  | 'sandal'
  | 'mule'
  | 'heel'
  | 'sneaker';

export interface Brand {
  id: BrandId;
  name: string;
  verb: string;
  zone: string;
  color: string;
  dark: string;
  soft: string;
  bg: [string, string];
  tagline: string;
  desc: string;
  cats: string[];
  commits: Array<{ icon: string; title: string; subtitle: string }>;
  returns: string;
}

export interface ProductVariant {
  l: string;
  p: number;
}

export interface Product {
  id: string;
  brand: BrandId;
  cat: string;
  name: string;
  sub: string;
  shape: ProductShape;
  c: string;
  image?: string;
  bg?: [string, string];
  badge?: string;
  old?: number;
  rating: number;
  reviews: number;
  stock: number;
  desc: string;
  // Rak'Essence
  family?: string;
  conc?: string;
  tenue?: string;
  sillage?: string;
  notes?: { top: string; heart: string; base: string };
  variants?: ProductVariant[];
  // Rak Hair
  texture?: string;
  hairType?: string;
  lace?: string;
  color?: string;
  lengths?: number[];
  opt2?: { label: string; values: string[] };
  base?: number;
  li?: number;
  di?: number;
  // Mo Sandale
  price?: number;
  sizes?: number[];
  out?: number[];
  material?: string;
  sole?: string;
  heel?: string;
  fit?: string;
  colors?: string;
  limited?: { total: number; left: number; no: string };
}

export interface VariantSelection {
  v: number;
  len: number;
  o2: number;
  size: number | null;
}

export interface CartItem {
  key: string;
  id: string;
  label: string;
  price: number;
  qty: number;
}

export type ShippingId = 'domicile' | 'express' | 'relais' | 'boutique';
export type PaymentId = 'card' | 'paypal' | 'momo' | 'x3';

export interface ShippingOption {
  id: ShippingId;
  t: string;
  d: string;
  price: number;
  free?: boolean;
}

export interface PaymentOption {
  id: PaymentId;
  t: string;
  d: string;
}

export interface TotalsResult {
  sub: number;
  count: number;
  brands: BrandId[];
  look: number;
  promo: number;
  base: number;
  ship: number;
  total: number;
}

export interface BrandRevenueLine {
  brand: BrandId;
  gross: number;
  discountShare: number;
  net: number;
}

export interface OrderItemSnapshot {
  id: string;
  brand: BrandId;
  name: string;
  label: string;
  price: number;
  qty: number;
}

export type OrderStatus = 1 | 2 | 3 | 4; // 1: Payée, 2: En préparation, 3: Expédiée, 4: Livrée

export interface Order {
  no: string;
  date: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  items: OrderItemSnapshot[];
  subTotal: number;
  lookDiscount: number;
  promoDiscount: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  ship: string;
  pay: string;
  giftWrap?: boolean;
  giftMessage?: string;
  breakdown: BrandRevenueLine[];
}

export interface BeautyProfile {
  olfactoryFamilies: string[];
  hairTexture: string[];
  hairLength: string[];
  shoeSize: string[];
  occasions: string[];
}

export interface CustomerAddress {
  id: string;
  label: string;
  fullName: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface SavTicket {
  id: string;
  orderNo: string;
  itemName: string;
  type: string;
  reason: string;
  comment: string;
  status: 'Ouvert' | 'En cours' | 'Résolu';
  createdAt: string;
}

export interface AdviceRequest {
  id: string;
  productName: string;
  firstName: string;
  occasion: string;
  texture: string;
  channel: string;
  message: string;
  createdAt: string;
}

export interface StoreDb {
  products: Product[];
  orders: Order[];
  savTickets: SavTicket[];
  adviceRequests: AdviceRequest[];
  beautyProfile: BeautyProfile;
  addresses: CustomerAddress[];
  loyaltyPoints: number;
}
