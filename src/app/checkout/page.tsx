"use client";

import { API_BASE } from "@/lib/constants";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";

type PaymentMethod = "COD" | "UPI" | "CARD";

export default function CheckoutPage() {
  const { cart, cartTotal, cartCount, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");

  const [paymentDetails, setPaymentDetails] = useState({
    upiId: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [address, setAddress] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    pincode: user?.pincode || "",
    locality: "",
    address: user?.address || "",
    city: user?.city || "",
    state: user?.state || "",
  });

  const isAddressValid =
    address.name.trim() &&
    address.phone.trim().length >= 10 &&
    address.pincode.trim().length >= 6 &&
    address.address.trim() &&
    address.city.trim() &&
    address.state.trim();

  const isPaymentValid =
    paymentMethod === "COD" ||
    (paymentMethod === "UPI" && paymentDetails.upiId.includes("@")) ||
    (paymentMethod === "CARD" &&
      paymentDetails.cardNumber.replace(/\s/g, "").length >= 12 &&
      paymentDetails.expiry.length >= 4 &&
      paymentDetails.cvv.length >= 3);

  const handlePlaceOrder = async () => {
    if (!user) {
      setErrorMsg("Please login to continue checkout.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const payload = {
        userId: user.id,
        items: cart.map((item) => ({ productId: item.productId, quantity: item.quantity })),
        address,
        paymentMethod,
        paymentDetails,
      };

      const res = await fetch(`${API_BASE}/orders/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Checkout failed");
      }

      const data = (await res.json()) as { orderCode: string };
      clearCart();
      router.push(`/order-confirmation/${data.orderCode}`);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : "Checkout failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="w-full min-h-[calc(100vh-130px)] bg-[#f1f3f6] flex justify-center py-8 px-4">
        <div className="w-full max-w-[900px] bg-white rounded-lg border border-[#f0f0f0] p-10 text-center">
          <h1 className="text-[28px] font-extrabold text-[#212121]">Login to continue checkout</h1>
          <Link href="/login" className="inline-flex mt-6 bg-[#2874f0] text-white px-8 py-3 rounded-lg font-bold">
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="w-full min-h-[calc(100vh-130px)] bg-[#f1f3f6] flex justify-center py-8 px-4">
        <div className="w-full max-w-[900px] bg-white rounded-lg border border-[#f0f0f0] p-10 text-center">
          <h1 className="text-[28px] font-extrabold text-[#212121]">Your cart is empty</h1>
          <Link href="/" className="inline-flex mt-6 bg-[#2874f0] text-white px-8 py-3 rounded-lg font-bold">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f1f3f6] min-h-screen py-4 flex justify-center">
      <div className="w-full max-w-[1248px] flex gap-4 px-4">
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-white shadow-sm rounded-sm">
            <div className={`p-4 flex items-center gap-4 ${step > 1 ? "bg-[#f5faff]" : "bg-[#2874f0]"}`}>
              <span className={`w-5 h-5 flex items-center justify-center text-[12px] font-bold rounded-sm ${step > 1 ? "text-[#2874f0] bg-white" : "bg-white text-[#2874f0]"}`}>1</span>
              <span className={`font-bold text-[16px] uppercase ${step > 1 ? "text-[#878787]" : "text-white"}`}>Login</span>
            </div>
            {step === 1 ? (
              <div className="p-6 flex flex-col gap-2">
                <p className="text-[14px] font-bold">{user.name} ({user.email})</p>
                <button onClick={() => setStep(2)} className="bg-[#fb641b] text-white px-10 py-3 font-bold rounded-sm w-max mt-4 shadow-md">
                  CONTINUE CHECKOUT
                </button>
              </div>
            ) : null}
          </div>

          <div className="bg-white shadow-sm rounded-sm">
            <div className={`p-4 flex items-center gap-4 ${step === 2 ? "bg-[#2874f0]" : "bg-white"}`}>
              <span className={`w-5 h-5 flex items-center justify-center text-[12px] font-bold rounded-sm ${step === 2 ? "bg-white text-[#2874f0]" : "bg-[#f0f0f0] text-[#2874f0]"}`}>2</span>
              <span className={`font-bold text-[16px] uppercase ${step === 2 ? "text-white" : "text-[#878787]"}`}>Delivery Address</span>
            </div>
            {step === 2 ? (
              <div className="p-6 bg-[#f5faff]">
                <div className="grid grid-cols-2 gap-4 max-w-[600px]">
                  <input type="text" placeholder="Name" className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} />
                  <input type="text" placeholder="10-digit mobile number" className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
                  <input type="text" placeholder="Pincode" className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} />
                  <input type="text" placeholder="Locality" className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]" value={address.locality} onChange={(e) => setAddress({ ...address, locality: e.target.value })} />
                  <textarea placeholder="Address (Area and Street)" className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0] col-span-2 h-24 resize-none" value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} />
                  <input type="text" placeholder="City/District/Town" className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
                  <input type="text" placeholder="State" className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
                </div>
                <button
                  onClick={() => setStep(3)}
                  disabled={!isAddressValid}
                  className="bg-[#fb641b] text-white px-10 py-3 font-bold rounded-sm w-max mt-6 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  DELIVER HERE
                </button>
              </div>
            ) : null}
          </div>

          <div className="bg-white shadow-sm rounded-sm">
            <div className={`p-4 flex items-center gap-4 ${step === 3 ? "bg-[#2874f0]" : "bg-white"}`}>
              <span className={`w-5 h-5 flex items-center justify-center text-[12px] font-bold rounded-sm ${step === 3 ? "bg-white text-[#2874f0]" : "bg-[#f0f0f0] text-[#2874f0]"}`}>3</span>
              <span className={`font-bold text-[16px] uppercase ${step === 3 ? "text-white" : "text-[#878787]"}`}>Order Summary</span>
            </div>
            {step === 3 ? (
              <div className="p-6 flex flex-col gap-6">
                <div className="divide-y divide-[#f0f0f0]">
                  {cart.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4">
                      <div className="w-[80px] h-[80px] relative">
                        <Image src={item.image} alt={item.title} fill className="object-contain" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-[14px] text-[#212121] leading-tight font-medium">{item.title}</h4>
                        <p className="text-[12px] text-[#878787] mt-1">Qty: {item.quantity}</p>
                        <p className="text-[16px] font-bold text-[#212121] mt-2">Rs {(item.price * item.quantity).toLocaleString("en-IN")}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-[#f0f0f0] pt-4">
                  <p className="text-[12px] font-medium">Order confirmation email will be sent to <span className="font-bold">{user.email}</span></p>
                  <button onClick={() => setStep(4)} className="bg-[#fb641b] text-white px-10 py-3 font-bold rounded-sm w-max shadow-md">
                    CONTINUE
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className="bg-white shadow-sm rounded-sm">
            <div className={`p-4 flex items-center gap-4 ${step === 4 ? "bg-[#2874f0]" : "bg-white"}`}>
              <span className={`w-5 h-5 flex items-center justify-center text-[12px] font-bold rounded-sm ${step === 4 ? "bg-white text-[#2874f0]" : "bg-[#f0f0f0] text-[#2874f0]"}`}>4</span>
              <span className={`font-bold text-[16px] uppercase ${step === 4 ? "text-white" : "text-[#878787]"}`}>Payment Gateway</span>
            </div>

            {step === 4 ? (
              <div className="p-6 flex flex-col gap-4">
                <label className="border border-[#e0e0e0] p-4 flex items-center gap-4 rounded-sm cursor-pointer">
                  <input type="radio" checked={paymentMethod === "COD"} onChange={() => setPaymentMethod("COD")} />
                  <span className="font-bold text-[14px]">Cash on Delivery</span>
                </label>

                <label className="border border-[#e0e0e0] p-4 flex items-center gap-4 rounded-sm cursor-pointer">
                  <input type="radio" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} />
                  <span className="font-bold text-[14px]">UPI</span>
                </label>
                {paymentMethod === "UPI" ? (
                  <input
                    type="text"
                    placeholder="Enter UPI ID (example@upi)"
                    className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]"
                    value={paymentDetails.upiId}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })}
                  />
                ) : null}

                <label className="border border-[#e0e0e0] p-4 flex items-center gap-4 rounded-sm cursor-pointer">
                  <input type="radio" checked={paymentMethod === "CARD"} onChange={() => setPaymentMethod("CARD")} />
                  <span className="font-bold text-[14px]">Credit / Debit Card</span>
                </label>
                {paymentMethod === "CARD" ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Card number"
                      className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0] md:col-span-2"
                      value={paymentDetails.cardNumber}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]"
                      value={paymentDetails.expiry}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, expiry: e.target.value })}
                    />
                    <input
                      type="password"
                      placeholder="CVV"
                      className="p-3 border border-[#e0e0e0] rounded-sm bg-white outline-none focus:border-[#2874f0]"
                      value={paymentDetails.cvv}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, cvv: e.target.value })}
                    />
                  </div>
                ) : null}

                {errorMsg ? <p className="text-[#ff6161] text-[13px] font-medium">{errorMsg}</p> : null}

                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting || !isPaymentValid}
                  className="bg-[#fb641b] text-white px-12 py-4 font-bold rounded-sm w-max mt-2 shadow-md uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Processing..." : `Pay Rs ${cartTotal.toLocaleString("en-IN")}`}
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <div className="w-[380px] shrink-0">
          <div className="bg-white shadow-sm rounded-sm sticky top-[80px]">
            <div className="p-4 border-b border-[#f0f0f0] uppercase font-bold text-[#878787] text-[15px]">Price Details</div>
            <div className="p-6 flex flex-col gap-4 text-[16px]">
              <div className="flex justify-between items-center text-[#212121]">
                <span>Price ({cartCount} items)</span>
                <span>Rs {(cartTotal + 1500).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between items-center text-[#212121]">
                <span>Discount</span>
                <span className="text-[#388e3c]">- Rs 1,500</span>
              </div>
              <div className="flex justify-between items-center text-[#212121]">
                <span>Delivery Charges</span>
                <span className="text-[#388e3c]">FREE</span>
              </div>
              <div className="flex justify-between items-center text-[18px] font-bold py-4 border-y border-dashed border-[#e0e0e0] mt-2">
                <span>Total Payable</span>
                <span>Rs {cartTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
