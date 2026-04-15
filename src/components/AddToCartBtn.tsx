"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

type Props = {
  product: {
    id: number;
    title: string;
    price: number;
    originalPrice?: number | null;
    image: string;
    stock: number;
  };
};

export default function AddToCartBtn({ product }: Props) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAdd = () => {
    addToCart({
      id: Date.now(), // unique cart item id
      productId: product.id,
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      quantity: 1,
    });
    router.push('/cart');
  };

  const handleBuyNow = () => {
    handleAdd();
    // In a real app we might redirect straight to checkout
  };

  return (
    <div className="flex items-center gap-4 mt-6">
      <button 
        onClick={handleAdd}
        disabled={product.stock === 0}
        className="flex-1 bg-[#ff9f00] text-white py-4 font-bold text-[16px] rounded-[2px] shadow-[0_1px_2px_0_rgba(0,0,0,.2)] flex justify-center items-center gap-2 hover:shadow-[0_2px_4px_0_rgba(0,0,0,.2)] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg className="_1KOMV2" width="16" height="16" viewBox="0 0 16 15" xmlns="http://www.w3.org/2000/svg"><path className="" d="M15.32 2.405H4.887C3 2.405 2.46.805 2.46.805L2.257.21C2.208.085 2.083 0 1.946 0H.336C.1 0-.064.24.024.46l.644 1.945L3.11 9.767c.047.137.175.23.32.23h8.418l-.493 1.958H3.768l.002.003c-.017 0-.033-.003-.05-.003-1.06 0-1.92.86-1.92 1.92s.86 1.92 1.92 1.92c.99 0 1.805-.75 1.91-1.712l5.55.076c.12.922.91 1.636 1.867 1.636 1.04 0 1.885-.844 1.885-1.885 0-.866-.584-1.593-1.38-1.814l2.423-8.832c.12-.433-.206-.86-.655-.86" fill="#fff"></path></svg>
        ADD TO CART
      </button>
      <button 
        onClick={handleBuyNow}
        disabled={product.stock === 0}
        className="flex-1 bg-[#fb641b] text-white py-4 font-bold text-[16px] rounded-[2px] shadow-[0_1px_2px_0_rgba(0,0,0,.2)] flex justify-center items-center gap-2 hover:shadow-[0_2px_4px_0_rgba(0,0,0,.2)] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg className="_1KOMV2" width="14" height="14" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path className="" d="M11.516 6.069C11.516 6.069 9.871 4.542 7.747 4.542 5.093 4.542 2.766 6.574 2.766 9.387 2.766 12 5.066 14.153 7.747 14.153 10.428 14.153 12.729 12 12.729 9.387H11.516C11.516 11.233 9.898 12.941 7.747 12.941 5.596 12.941 3.979 11.233 3.979 9.387 3.979 7.541 5.596 5.833 7.747 5.833 9.213 5.833 10.292 6.772 10.292 6.772H8.384L12.729 10.6l3.525-4.53H11.516ZM7.747 1.51C10.328 1.51 12.551 2.805 13.784 4.887L11.516 4.887C10.598 3.511 9.278 2.722 7.747 2.722 7.234 2.722 6.749 2.803 6.29 2.91L5.348 1.696C6.076 1.558 6.903 1.51 7.747 1.51ZM3.709 3.099L4.652 4.313C4.167 4.609 3.736 4.96 3.332 5.39L2.363 4.148C2.848 3.69 3.253 3.394 3.709 3.099Z" fill="#fff"></path></svg>
        BUY NOW
      </button>
    </div>
  );
}
