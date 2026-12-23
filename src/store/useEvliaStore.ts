"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AgeStageKey, BabyProfile, CustomerAccount, SavedAddress } from "@/types";

export interface CartItem {
  key: string; // `${productId}__${ageStage}__${colorName}`
  productId: string;
  slug: string;
  sku: string;
  title: string;
  ageStage: AgeStageKey;
  colorName: string;
  colorHex: string;
  price: number;
  quantity: number;
  image: string;
}

interface EvliaStoreState {
  // Cart
  cart: CartItem[];
  cartOpen: boolean;
  giftWrap: boolean;
  giftMessage: string;
  promoCode: string;
  promoDiscount: number;
  promoDescription: string;

  // Search Overlay
  searchOpen: boolean;

  // Wishlist & Recently Viewed
  wishlist: string[];
  recentlyViewed: string[];

  // Customer Auth & Account (guest-friendly)
  user: CustomerAccount | null;
  adminAuthenticated: boolean;

  // Actions
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;

  addToCart: (item: Omit<CartItem, "key" | "quantity">, qty?: number) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  setGiftWrap: (enabled: boolean) => void;
  setGiftMessage: (msg: string) => void;
  setPromo: (code: string, discount: number, description: string) => void;
  clearPromo: () => void;

  toggleWishlist: (slug: string) => void;
  recordRecentlyViewed: (slug: string) => void;

  loginCustomer: (account: CustomerAccount) => void;
  logoutCustomer: () => void;
  updateCustomerProfile: (partial: Partial<CustomerAccount>) => void;
  addBabyProfile: (profile: BabyProfile) => void;
  removeBabyProfile: (id: string) => void;
  addSavedAddress: (addr: SavedAddress) => void;
  removeSavedAddress: (id: string) => void;

  setAdminAuthenticated: (val: boolean) => void;
}

export const useEvliaStore = create<EvliaStoreState>()(
  persist(
    (set) => ({
      cart: [],
      cartOpen: false,
      giftWrap: false,
      giftMessage: "",
      promoCode: "",
      promoDiscount: 0,
      promoDescription: "",
      searchOpen: false,
      wishlist: ["terracotta-organic-muslin-romper"],
      recentlyViewed: [],
      user: null,
      adminAuthenticated: false,

      openCart: () => set({ cartOpen: true }),
      closeCart: () => set({ cartOpen: false }),
      openSearch: () => set({ searchOpen: true }),
      closeSearch: () => set({ searchOpen: false }),

      addToCart: (item, qty = 1) =>
        set((state) => {
          const key = `${item.productId}__${item.ageStage}__${item.colorName}`;
          const existing = state.cart.find((c) => c.key === key);
          if (existing) {
            return {
              cart: state.cart.map((c) =>
                c.key === key ? { ...c, quantity: c.quantity + qty } : c
              ),
              cartOpen: true,
            };
          }
          return {
            cart: [...state.cart, { ...item, key, quantity: qty }],
            cartOpen: true,
          };
        }),

      updateQty: (key, delta) =>
        set((state) => ({
          cart: state.cart
            .map((c) => (c.key === key ? { ...c, quantity: c.quantity + delta } : c))
            .filter((c) => c.quantity > 0),
        })),

      removeFromCart: (key) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.key !== key),
        })),

      clearCart: () =>
        set({
          cart: [],
          giftWrap: false,
          giftMessage: "",
          promoCode: "",
          promoDiscount: 0,
          promoDescription: "",
        }),

      setGiftWrap: (enabled) => set({ giftWrap: enabled }),
      setGiftMessage: (msg) => set({ giftMessage: msg }),
      setPromo: (code, discount, description) =>
        set({ promoCode: code, promoDiscount: discount, promoDescription: description }),
      clearPromo: () => set({ promoCode: "", promoDiscount: 0, promoDescription: "" }),

      toggleWishlist: (slug) =>
        set((state) => ({
          wishlist: state.wishlist.includes(slug)
            ? state.wishlist.filter((s) => s !== slug)
            : [...state.wishlist, slug],
        })),

      recordRecentlyViewed: (slug) =>
        set((state) => {
          const next = [slug, ...state.recentlyViewed.filter((s) => s !== slug)].slice(0, 6);
          return { recentlyViewed: next };
        }),

      loginCustomer: (account) => set({ user: account }),
      logoutCustomer: () => set({ user: null }),
      updateCustomerProfile: (partial) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...partial } : null,
        })),

      addBabyProfile: (profile) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, babyProfiles: [...state.user.babyProfiles, profile] }
            : null,
        })),

      removeBabyProfile: (id) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                babyProfiles: state.user.babyProfiles.filter((b) => b.id !== id),
              }
            : null,
        })),

      addSavedAddress: (addr) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, addresses: [...state.user.addresses, addr] }
            : null,
        })),

      removeSavedAddress: (id) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                addresses: state.user.addresses.filter((a) => a.id !== id),
              }
            : null,
        })),

      setAdminAuthenticated: (val) => set({ adminAuthenticated: val }),
    }),
    {
      name: "evlia-store-v1",
      partialize: (state) => ({
        cart: state.cart,
        giftWrap: state.giftWrap,
        giftMessage: state.giftMessage,
        promoCode: state.promoCode,
        promoDiscount: state.promoDiscount,
        promoDescription: state.promoDescription,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        user: state.user,
        adminAuthenticated: state.adminAuthenticated,
      }),
    }
  )
);
