"use client";

import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";
import { useState } from "react";

export default function WishlistToggleBtn({ productId }: { productId: number }) {
  const { user } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [isUpdating, setIsUpdating] = useState(false);
  const active = isWishlisted(productId);

  const onToggle = async () => {
    setIsUpdating(true);
    await toggleWishlist(productId);
    setIsUpdating(false);
  };

  if (!user) {
    return (
      <Link href="/login" className="border border-[#e0e0e0] text-[#212121] px-4 py-2 rounded-md font-bold text-[13px]">
        LOGIN TO WISHLIST
      </Link>
    );
  }

  return (
    <button
      onClick={onToggle}
      disabled={isUpdating}
      className={`border px-4 py-2 rounded-md font-bold text-[13px] ${active ? "border-[#ff6161] text-[#ff6161]" : "border-[#e0e0e0] text-[#212121]"}`}
    >
      {isUpdating ? "UPDATING..." : active ? "WISHLISTED" : "ADD TO WISHLIST"}
    </button>
  );
}
