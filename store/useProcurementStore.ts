// ═══════════════════════════════════════════════
// PROCUREMENT MARKETPLACE — ZUSTAND STORE
// Global state for cart, filters, and project
// ═══════════════════════════════════════════════

import { create } from "zustand";
import type {
  CartItem,
  AddToCartInput,
  ProductFilters,
  ProcurementProject,
  ProcurementMode,
  Notification,
  DeliveryAddress,
} from "@/lib/procurement/types";
import { PRODUCTS, SUPPLIERS } from "@/lib/procurement/data";

interface ProcurementState {
  // Cart
  cart: CartItem[];
  addToCart: (item: AddToCartInput) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  // Filters
  filters: ProductFilters;
  setFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;

  // Project
  activeProject: ProcurementProject | null;
  setActiveProject: (project: ProcurementProject | null) => void;

  // Location
  deliveryLocation: string;
  setDeliveryLocation: (location: string) => void;
  deliveryAddress: DeliveryAddress | null;
  setDeliveryAddress: (address: DeliveryAddress | null) => void;

  // Procurement Mode
  procurementMode: ProcurementMode;
  setProcurementMode: (mode: ProcurementMode) => void;

  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  copilotOpen: boolean;
  setCopilotOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Notifications
  notifications: Notification[];
  markNotificationRead: (id: string) => void;

  // Computed
  cartTotal: () => number;
  cartItemCount: () => number;
  cartSupplierCount: () => number;
}

export const useProcurementStore = create<ProcurementState>((set, get) => ({
  // ── Cart ────────────────────────────────
  cart: [],

  addToCart: (item) => {
    const id = `cart-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const product = item.product || PRODUCTS.find((p) => p.id === item.productId) || {
      id: item.productId || "prod-default",
      name: item.productName || "Construction Material",
      brand: "Standard",
      category: "cement" as const,
      subcategory: "Material",
      description: "",
      specifications: {},
      unit: item.unit,
      variants: [],
      tags: [],
    };
    const supplier = item.supplier || SUPPLIERS.find((s) => s.id === item.supplierId) || {
      id: item.supplierId || "sup-default",
      name: item.supplierName || "Direct Supplier",
      type: (item.supplierType as any) || "dealer",
      description: "",
      location: { address: "Site Depot", city: "Bangalore", state: "KA", pincode: "560103", lat: 12.9, lng: 77.6, serviceRadius: 30 },
      rating: 4.8,
      reviewCount: 24,
      totalOrders: 100,
      fulfillmentRate: 98,
      cancellationRate: 1,
      avgResponseTime: "15 min",
      yearsInBusiness: 5,
      gstin: "29AABCU9603R1ZM",
      verified: true,
      badges: [],
      productCount: 20,
      categories: [],
      openingHours: "9am - 8pm",
      pickupAvailable: true,
      deliveryCapable: true,
      minOrderValue: 1000,
      phone: "+91 98450 12345",
      subscription: "pro" as const,
      featured: true,
      joinedDate: "2024-01-01",
    };
    const newItem: CartItem = {
      ...item,
      id,
      product,
      supplier,
      productId: item.productId || product.id,
      productName: item.productName || product.name,
      supplierId: item.supplierId || supplier.id,
      supplierName: item.supplierName || supplier.name,
      supplierType: item.supplierType || supplier.type,
      deliveryCost: item.deliveryCost || 450,
      total: item.unitPrice * item.quantity,
    };
    set((state) => ({ cart: [...state.cart, newItem] }));
  },

  removeFromCart: (itemId) => {
    set((state) => ({ cart: state.cart.filter((i) => i.id !== itemId) }));
  },

  updateQuantity: (itemId, quantity) => {
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === itemId
          ? { ...item, quantity, total: item.unitPrice * quantity }
          : item
      ),
    }));
  },

  clearCart: () => set({ cart: [] }),

  // ── Filters ─────────────────────────────
  filters: { sortBy: "relevance" },
  setFilters: (newFilters) =>
    set((state) => ({ filters: { ...state.filters, ...newFilters } })),
  resetFilters: () => set({ filters: { sortBy: "relevance" } }),

  // ── Project ─────────────────────────────
  activeProject: {
    id: "proj-001",
    name: "3BHK Villa — Whitefield",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    projectType: "Residential Villa",
    builtUpArea: 2400,
    constructionStage: "Structural Work",
    budget: 8500000,
    deliveryLocation: {
      label: "Whitefield Construction Site",
      address: "Plot 42, EPIP Zone, Whitefield",
      city: "Bengaluru",
      pincode: "560066",
      contactName: "Rajesh Kumar",
      contactPhone: "+91 98451 12345",
      gateInstructions: "Enter from Gate 2",
      deliveryWindow: "8 AM – 6 PM",
      vehicleRestrictions: "12-ton truck access available",
    },
    timeline: "6 months",
    createdAt: "2026-08-15",
  },
  setActiveProject: (project) => set({ activeProject: project }),

  // ── Location ────────────────────────────
  deliveryLocation: "Whitefield, Bengaluru",
  setDeliveryLocation: (location) => set({ deliveryLocation: location }),
  deliveryAddress: null,
  setDeliveryAddress: (address) => set({ deliveryAddress: address }),

  // ── Procurement Mode ───────────────────
  procurementMode: "best_value",
  setProcurementMode: (mode) => set({ procurementMode: mode }),

  // ── UI State ────────────────────────────
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  copilotOpen: false,
  setCopilotOpen: (open) => set({ copilotOpen: open }),
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),

  // ── Notifications ──────────────────────
  notifications: [],
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  // ── Computed ────────────────────────────
  cartTotal: () => get().cart.reduce((sum, i) => sum + i.total, 0),
  cartItemCount: () => get().cart.reduce((sum, i) => sum + i.quantity, 0),
  cartSupplierCount: () => new Set(get().cart.map((i) => i.supplier.id)).size,
}));
