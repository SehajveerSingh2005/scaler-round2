"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  if (cart.length === 0) {
    return (
      <div className="w-full min-h-[calc(100vh-80px)] bg-[#f1f3f6] flex justify-center py-8">
        <div className="w-full max-w-[1248px] bg-white p-12 flex flex-col items-center justify-center rounded-sm shadow-sm gap-4">
          <div className="relative w-[240px] h-[180px]">
            <Image 
                src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" 
                alt="Empty Cart" 
                fill 
                className="object-contain" 
            />
          </div>
          <h2 className="text-[18px] text-[#212121] font-medium">Your cart is empty!</h2>
          <p className="text-[12px] text-[#212121]">Add items to it now.</p>
          <Link href="/" className="bg-[#2874f0] text-white px-12 py-3 font-bold rounded-sm mt-4">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f1f3f6] min-h-screen py-4 flex justify-center">
      <div className="w-full max-w-[1248px] flex gap-4 px-4">
        {/* Left Column - Cart Items */}
        <div className="flex-1 flex flex-col gap-3">
            <div className="bg-white p-4 shadow-sm rounded-sm flex justify-between items-center px-6">
                <span className="text-[18px] font-bold text-[#212121]">Flipkart ({cartCount})</span>
                {user ? (
                   <div className="text-[14px]">Deliver to: <span className="font-bold">{user.name}</span></div>
                ) : (
                   <div className="text-[14px] text-[#2874f0] font-bold cursor-pointer">Enter Delivery Pincode</div>
                )}
            </div>

            <div className="bg-white shadow-sm rounded-sm overflow-hidden divide-y divide-[#f0f0f0]">
                {cart.map((item, index) => (
                    <div key={item.id} className="p-6 flex gap-6">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-[112px] h-[112px] relative cursor-pointer">
                                <Image 
                                    src={item.image} 
                                    alt={item.title} 
                                    fill 
                                    className="object-contain" 
                                    sizes="112px"
                                    priority={index === 0}
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <button 
                                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                    className="w-7 h-7 flex items-center justify-center border border-[#e0e0e0] rounded-full text-[18px] pb-1 cursor-pointer hover:bg-[#f9f9f9]"
                                >
                                    -
                                </button>
                                <div className="w-12 h-7 border border-[#e0e0e0] flex items-center justify-center text-[14px] font-bold">
                                    {item.quantity}
                                </div>
                                <button 
                                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                    className="w-7 h-7 flex items-center justify-center border border-[#e0e0e0] rounded-full text-[18px] pb-1 cursor-pointer hover:bg-[#f9f9f9]"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col justify-between py-1">
                            <div>
                                <h3 className="text-[16px] text-[#212121] leading-tight hover:text-[#2874f0] cursor-pointer">{item.title}</h3>
                                <div className="text-[12px] text-[#878787] mt-2">Seller: Flipkart Retail</div>
                                <div className="mt-4 flex items-center gap-2">
                                    <span className="text-[18px] font-bold text-[#212121]">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                                    {item.originalPrice && (
                                        <span className="text-[14px] text-[#878787] line-through">₹{(item.originalPrice * item.quantity).toLocaleString('en-IN')}</span>
                                    )}
                                    <span className="text-[14px] text-[#388e3c] font-bold">Offer Applied</span>
                                </div>
                            </div>
                            <div className="flex gap-6 mt-6">
                                <button className="text-[16px] font-bold text-[#212121] hover:text-[#2874f0] uppercase">Save for later</button>
                                <button 
                                    onClick={() => removeFromCart(item.productId)}
                                    className="text-[16px] font-bold text-[#212121] hover:text-[#2874f0] uppercase"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white p-4 shadow-[0_-2px_10px_0_rgba(0,0,0,.1)] sticky bottom-0 z-10 flex justify-end px-6">
                <Link 
                    href="/checkout"
                    className="bg-[#fb641b] text-white px-16 py-4 font-bold rounded-sm shadow-md"
                >
                    PLACE ORDER
                </Link>
            </div>
        </div>

        {/* Right Column - Price Details */}
        <div className="w-[380px] shrink-0">
            <div className="bg-white shadow-sm rounded-sm sticky top-[80px]">
                <div className="p-4 border-b border-[#f0f0f0] uppercase font-bold text-[#878787] text-[15px]">
                    Price Details
                </div>
                <div className="p-6 flex flex-col gap-4 text-[16px]">
                    <div className="flex justify-between items-center text-[#212121]">
                        <span>Price ({cartCount} items)</span>
                        <span>₹{(cartTotal + 1500).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between items-center text-[#212121]">
                        <span>Discount</span>
                        <span className="text-[#388e3c]">- ₹1,500</span>
                    </div>
                    <div className="flex justify-between items-center text-[#212121]">
                        <span>Delivery Charges</span>
                        <span className="text-[#388e3c]">FREE</span>
                    </div>
                    <div className="flex justify-between items-center text-[18px] font-bold py-4 border-y border-dashed border-[#e0e0e0] mt-2">
                        <span>Total Amount</span>
                        <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="text-[#388e3c] font-bold text-[14px] mt-2">
                        You will save ₹1,500 on this order
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 p-4 mt-4 opacity-70">
                <div className="w-7 h-7 flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="#878787" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 14.41l-3.7-3.71 1.41-1.41 2.29 2.29 4.29-4.3 1.41 1.41-5.7 5.72z"/>
                    </svg>
                </div>
                <span className="text-[14px] font-bold text-[#878787]">Safe and Secure Payments. Easy returns. 100% Authentic products.</span>
            </div>
        </div>
      </div>
    </div>
  );
}
