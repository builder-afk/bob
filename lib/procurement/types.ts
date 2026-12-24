// ═══════════════════════════════════════════════
// PROCUREMENT MARKETPLACE — TYPE DEFINITIONS
// ═══════════════════════════════════════════════

// ── Supplier Types ──────────────────────────────

export type SupplierType =
  | "local_shop"
  | "dealer"
  | "distributor"
  | "wholesaler"
  | "manufacturer"
  | "enterprise"
  | "logistics";

export type VerificationBadge =
  | "gst_verified"
  | "business_verified"
  | "address_verified"
  | "brand_authorized"
  | "high_fulfillment"
  | "fast_delivery";

export interface SupplierLocation {
  address: string;
  city: string;
  state: string;
  pincode: string;
  lat: number;
  lng: number;
  serviceRadius: number; // km
}

export interface Supplier {
  id: string;
  name: string;
  type: SupplierType;
  description: string;
  location: SupplierLocation;
  address?: string;
  city?: string;
  distance?: number; // km from project
  rating: number;
  reviewCount: number;
  reviewsCount?: number;
  totalOrders: number;
  fulfillmentRate: number;
  cancellationRate: number;
  avgResponseTime: string;
  yearsInBusiness: number;
  gstin: string;
  verified: boolean;
  badges: VerificationBadge[];
  productCount: number;
  categories: string[];
  openingHours: string;
  pickupAvailable: boolean;
  deliveryCapable: boolean;
  minOrderValue: number;
  coverImage?: string;
  logo?: string;
  phone: string;
  whatsapp?: string;
  subscription: "free" | "growth" | "pro";
  featured: boolean;
  joinedDate: string;
}

// ── Product Types ───────────────────────────────

export type ProductCategory =
  | "cement"
  | "steel"
  | "bricks"
  | "sand"
  | "aggregates"
  | "concrete"
  | "plumbing"
  | "electrical"
  | "flooring"
  | "finishing"
  | "hardware"
  | "waterproofing";

export type AvailabilityStatus =
  | "in_stock"
  | "limited_stock"
  | "pre_order"
  | "out_of_stock";

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  mrp?: number;
  unit: string;
  minOrderQty: number;
  stock: number;
  availability: AvailabilityStatus;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory: string;
  description: string;
  specifications: Record<string, string>;
  unit: string;
  image?: string;
  rating?: number;
  reviewsCount?: number;
  variants: ProductVariant[];
  tags: string[];
}

export interface SupplierProduct {
  id?: string;
  product: Product;
  supplier: Supplier;
  price: number;
  mrp?: number;
  unit: string;
  stock: number;
  availability: AvailabilityStatus;
  deliveryEta: string;
  deliveryCost: number;
  minOrderQty: number;
  bulkDiscounts?: BulkDiscount[];
  lastUpdated: string;
}

export interface BulkDiscount {
  minQty: number;
  discountPercent: number;
  pricePerUnit: number;
}

// ── Category ────────────────────────────────────

export interface Category {
  id: ProductCategory;
  name: string;
  icon: string;
  description: string;
  productCount: number;
  subcategories: string[];
}

// ── Cart Types ──────────────────────────────────

export interface CartItem {
  id: string;
  product: Product;
  supplier: Supplier;
  productId?: string;
  productName?: string;
  supplierId: string;
  supplierName: string;
  supplierType: string;
  variant?: ProductVariant;
  quantity: number;
  unitPrice: number;
  unit: string;
  deliveryCost: number;
  deliveryEta: string;
  total: number;
}

export type AddToCartInput = Partial<CartItem> & {
  quantity: number;
  unitPrice: number;
  unit: string;
  deliveryEta: string;
  productId?: string;
  productName?: string;
  supplierId?: string;
  supplierName?: string;
  supplierType?: string;
};

export interface CartSummary {
  items: CartItem[];
  subtotal: number;
  deliveryTotal: number;
  gst: number;
  platformFee: number;
  grandTotal: number;
  supplierCount: number;
  itemCount: number;
}

// ── AI Optimization ─────────────────────────────

export type ProcurementMode =
  | "cheapest"
  | "fastest"
  | "best_value"
  | "single_supplier"
  | "ai_optimized"
  | "lowest_cost"
  | "balanced"
  | "split";

export interface ProcurementOption {
  mode: ProcurementMode;
  label: string;
  description: string;
  totalCost: number;
  deliveryTime: string;
  supplierCount: number;
  savings: number;
  reliability: number;
  recommended: boolean;
  items: CartItem[];
}

export interface AIInsight {
  type: "savings" | "delivery" | "reliability" | "price_alert" | "recommendation";
  title: string;
  description: string;
  value?: string;
  action?: string;
}

// ── Supplier Score ──────────────────────────────

export interface SupplierScoreWeights {
  price: number;
  availability: number;
  distance: number;
  deliveryEta: number;
  fulfillmentRate: number;
  cancellationRate: number;
  responseTime: number;
  reviews: number;
  paymentTerms: number;
}

export interface SupplierScore {
  supplier: Supplier;
  totalScore: number;
  breakdown: {
    price: number;
    availability: number;
    distance: number;
    delivery: number;
    reliability: number;
    reviews: number;
  };
  landedCost: number;
  deliveryEta: string;
}

// ── Delivery Address ────────────────────────────

export interface DeliveryAddress {
  label: string;
  address: string;
  city: string;
  pincode: string;
  lat?: number;
  lng?: number;
  contactName: string;
  contactPhone: string;
  gateInstructions?: string;
  deliveryWindow?: string;
  vehicleRestrictions?: string;
}

// ── RFQ Types ───────────────────────────────────

export type RFQStatus =
  | "draft"
  | "published"
  | "bidding"
  | "evaluation"
  | "awarded"
  | "expired"
  | "cancelled";

export interface RFQ {
  id: string;
  rfqNumber: string;
  projectName: string;
  material: string;
  specification: string;
  quantity: number;
  unit: string;
  deliveryLocation: string;
  requiredBy: string;
  status: RFQStatus;
  quotes: Quote[];
  createdAt: string;
  expiresAt: string;
}

export interface Quote {
  id: string;
  rfqId: string;
  supplier: Supplier;
  materialPrice: number;
  freight: number;
  gst: number;
  total: number;
  deliveryDays: number;
  paymentTerms: string;
  brand: string;
  grade: string;
  validity: string;
  submittedAt: string;
  status: "pending" | "accepted" | "rejected" | "expired";
}

// ── Project Types ───────────────────────────────

export interface ProcurementProject {
  id: string;
  name: string;
  location: string;
  city: string;
  projectType: string;
  builtUpArea: number;
  constructionStage: string;
  budget: number;
  deliveryLocation: DeliveryAddress;
  timeline: string;
  createdAt: string;
}

// ── BOQ Types ───────────────────────────────────

export type BOQItemStatus =
  | "pending"
  | "searching"
  | "rfq"
  | "quoted"
  | "ordered"
  | "delivered";

export interface BOQItem {
  id: string;
  material: string;
  specification: string;
  quantity: number;
  unit: string;
  requiredBy: string;
  estimatedCost: number;
  status: BOQItemStatus;
  assignedSupplier?: Supplier;
}

// ── Analytics Types ─────────────────────────────

export interface ProcurementAnalytics {
  totalSpend: number;
  totalSavings: number;
  avgSupplierPrice: number;
  orderCount: number;
  rfqCount: number;
  avgOrderValue: number;
  supplierCount: number;
  materialCount: number;
  spendByCategory: { category: string; amount: number }[];
  monthlySpend: { month: string; amount: number }[];
  supplierPerformance: { supplier: string; rating: number; orders: number }[];
}

// ── Admin Types ─────────────────────────────────

export interface AdminDashboard {
  gmv: number;
  platformRevenue: number;
  activeSuppliers: number;
  activeBuyers: number;
  totalOrders: number;
  totalRFQs: number;
  avgOrderValue: number;
  commissionRate: number;
}

// ── Price Intelligence ──────────────────────────

export interface PriceHistory {
  date: string;
  price: number;
}

export interface MaterialPriceIntel {
  material: string;
  currentPrice: number;
  unit: string;
  change30d: number;
  change90d: number;
  weekChange?: number;
  range?: { low: number; high: number };
  trend?: "rising" | "falling" | "stable";
  history: PriceHistory[];
  forecast?: number | string;
}

// ── Review Types ────────────────────────────────

export interface Review {
  id: string;
  supplierId: string;
  userName: string;
  date: string;
  overall: number;
  productQuality: number;
  priceAccuracy: number;
  deliverySpeed: number;
  packaging: number;
  quantityAccuracy: number;
  communication: number;
  comment: string;
  projectType?: string;
}

// ── Notification Types ──────────────────────────

export type NotificationType =
  | "order_confirmed"
  | "supplier_accepted"
  | "quote_received"
  | "price_change"
  | "delivery_update"
  | "stock_alert"
  | "rfq_response"
  | "payment_update"
  | "procurement_reminder";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// ── Filters ─────────────────────────────────────

export interface ProductFilters {
  category?: ProductCategory;
  subcategory?: string;
  search?: string;
  priceMin?: number;
  priceMax?: number;
  brands?: string[];
  availability?: AvailabilityStatus[];
  sortBy?: "price_low" | "price_high" | "rating" | "delivery" | "distance" | "relevance";
  supplierType?: SupplierType[];
  maxDistance?: number;
}
