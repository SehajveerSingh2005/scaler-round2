"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import Image from "next/image";
import Link from "next/link";

export default function WishlistPage() {
  const { user } = useAuth();
  const { wishlist, isLoading, removeWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!user) {
    return (
      <div className="w-full min-h-[calc(100vh-130px)] bg-[#f1f3f6] flex justify-center py-8 px-4">
        <div className="w-full max-w-[900px] bg-white rounded-lg border border-[#f0f0f0] p-10 text-center">
          <h1 className="text-[28px] font-extrabold text-[#212121]">Login to view wishlist</h1>
          <Link href="/login" className="inline-flex mt-6 bg-[#2874f0] text-white px-8 py-3 rounded-lg font-bold">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f1f3f6] min-h-screen py-6 px-4 flex justify-center">
      <div className="w-full max-w-[1248px] flex flex-col gap-4">
        <section className="bg-white rounded-lg border border-[#f0f0f0] p-6 md:p-8 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-[#2874f0] font-extrabold uppercase tracking-wide">Wishlist</p>
            <h1 className="text-[30px] font-extrabold text-[#212121] mt-2">Saved for later</h1>
          </div>
          <span className="text-[16px] font-bold text-[#212121]">{wishlist.length} items</span>
        </section>

        {isLoading ? (
          <div className="bg-white rounded-lg border border-[#f0f0f0] p-8 text-[16px] font-medium">Loading wishlist...</div>
        ) : null}

        {!isLoading && wishlist.length === 0 ? (
          <div className="bg-white rounded-lg border border-[#f0f0f0] p-10 text-center">
            <h2 className="text-[22px] font-extrabold text-[#212121]">Your wishlist is empty</h2>
            <Link href="/" className="inline-flex mt-5 bg-[#2874f0] text-white px-8 py-3 rounded-lg font-bold">
              Explore products
            </Link>
          </div>
        ) : null}

        {wishlist.map((item) => (
          <article key={item.id} className="bg-white rounded-lg border border-[#f0f0f0] p-5 flex flex-col md:flex-row gap-5">
            <Link href={`/product/${item.productId}`} className="relative w-[120px] h-[120px] shrink-0">
              <Image src={item.product.images[0]} alt={item.product.title} fill className="object-contain" sizes="120px" />
            </Link>
            <div className="flex-1">
              <Link href={`/product/${item.productId}`} className="text-[18px] font-bold text-[#212121] hover:text-[#2874f0]">
                {item.product.title}
              </Link>
              <p className="text-[14px] text-[#878787] mt-2">{item.product.category}</p>
              <p className="text-[24px] font-extrabold text-[#212121] mt-3">Rs {item.product.price.toLocaleString("en-IN")}</p>
            </div>
            <div className="flex flex-row md:flex-col gap-3 md:justify-center">
              <button
                onClick={() => {
                  addToCart({
                    id: Date.now(),
                    productId: item.productId,
                    title: item.product.title,
                    price: item.product.price,
                    originalPrice: item.product.originalPrice || null,
                    image: item.product.images[0],
                    quantity: 1,
                  });
                }}
                className="bg-[#ff9f00] text-white px-5 py-2 rounded-md font-bold text-[13px]"
              >
                ADD TO CART
              </button>
              <button
                onClick={() => removeWishlist(item.productId)}
                className="bg-white border border-[#d9d9d9] text-[#212121] px-5 py-2 rounded-md font-bold text-[13px]"
              >
                REMOVE
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
