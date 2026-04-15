"use client";

import { useAuth } from "@/context/AuthContext";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type WishlistProduct = {
  id: number;
  title: string;
  price: number;
  originalPrice?: number | null;
  images: string[];
  category: string;
};

export type WishlistItem = {
  id: number;
  productId: number;
  createdAt: string;
  product: WishlistProduct;
};

type WishlistContextType = {
  wishlist: WishlistItem[];
  wishlistCount: number;
  isLoading: boolean;
  isWishlisted: (productId: number) => boolean;
  refreshWishlist: () => Promise<void>;
  toggleWishlist: (productId: number) => Promise<boolean>;
  removeWishlist: (productId: number) => Promise<void>;
};

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);
const API_BASE = "http://localhost:5000/api";

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refreshWishlist = async () => {
    if (!user) {
      setWishlist([]);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/wishlist/${user.id}`);
      if (!res.ok) throw new Error("Failed to fetch wishlist");
      const items = (await res.json()) as WishlistItem[];
      setWishlist(items);
    } catch (error) {
      console.error("Wishlist refresh failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void refreshWishlist();
  }, [user?.id]);

  const isWishlisted = (productId: number) =>
    wishlist.some((item) => item.productId === productId);

  const toggleWishlist = async (productId: number) => {
    if (!user) return false;
    try {
      const res = await fetch(`${API_BASE}/wishlist/toggle`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, productId }),
      });

      if (!res.ok) throw new Error("Toggle wishlist failed");
      const payload = (await res.json()) as { status: "added" | "removed" };
      await refreshWishlist();
      return payload.status === "added";
    } catch (error) {
      console.error("Wishlist update failed", error);
      return false;
    }
  };

  const removeWishlist = async (productId: number) => {
    if (!user) return;
    try {
      await fetch(`${API_BASE}/wishlist/${user.id}/${productId}`, {
        method: "DELETE",
      });
      await refreshWishlist();
    } catch (error) {
      console.error("Wishlist remove failed", error);
    }
  };

  const value = useMemo(
    () => ({
      wishlist,
      wishlistCount: wishlist.length,
      isLoading,
      isWishlisted,
      refreshWishlist,
      toggleWishlist,
      removeWishlist,
    }),
    [wishlist, isLoading],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within WishlistProvider");
  }
  return context;
}
