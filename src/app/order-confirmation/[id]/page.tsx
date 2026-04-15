"use client";

import { API_BASE } from "@/lib/constants";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type OrderDetails = {
  orderCode: string;
  total: number;
  paymentMethod: string;
  transactionId?: string | null;
  deliveryBy?: string | null;
};

function formatDate(value?: string | null) {
  if (!value) return "3-4 business days";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<OrderDetails | null>(null);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const res = await fetch(`${API_BASE}/orders/code/${id}`, { cache: "no-store" });
        if (!res.ok) return;
        setOrder((await res.json()) as OrderDetails);
      } catch (error) {
        console.error(error);
      }
    };

    void loadOrder();
  }, [id]);

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#f1f3f6] flex justify-center py-8">
      <div className="w-full max-w-[1248px] px-4 flex justify-center">
        <div className="w-full max-w-[600px] bg-white p-12 flex flex-col items-center text-center rounded-sm shadow-sm gap-6">
          <div className="w-20 h-20 bg-[#388e3c] rounded-full flex items-center justify-center shadow-lg">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-[24px] font-bold text-[#212121]">Order Placed Successfully!</h1>
            <p className="text-[#878787] font-medium">
              Your order ID is <span className="text-[#212121] font-bold">#{order?.orderCode || id}</span>
            </p>
          </div>

          <div className="w-full p-6 bg-[#f9fbff] rounded-md border border-[#e0e0e0] flex flex-col gap-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#388e3c]"></div>
              <p className="text-[14px] text-[#212121]">Payment mode: <span className="font-bold">{order?.paymentMethod || "Payment confirmed"}</span></p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#388e3c]"></div>
              <p className="text-[14px] text-[#212121]">Transaction ID: <span className="font-bold">{order?.transactionId || "Pending sync"}</span></p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#388e3c]"></div>
              <p className="text-[14px] text-[#212121]">Expected delivery by <span className="font-bold">{formatDate(order?.deliveryBy)}</span>.</p>
            </div>
          </div>

          <div className="flex flex-col w-full gap-3 mt-4">
            <Link href="/" className="bg-[#2874f0] text-white py-3 font-bold rounded-sm shadow-md">
              CONTINUE SHOPPING
            </Link>
            <Link href="/orders" className="text-[#2874f0] font-bold py-2">
              VIEW ORDER DETAILS
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
