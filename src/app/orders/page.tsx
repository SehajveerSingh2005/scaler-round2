"use client";

import { API_BASE } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type OrderItem = {
  id: number;
  productId: number;
  title: string;
  image: string;
  quantity: number;
  price: number;
};

type Order = {
  id: number;
  orderCode: string;
  total: number;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  transactionId?: string | null;
  createdAt: string;
  deliveryBy?: string | null;
  items: OrderItem[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default function OrdersPage() {
  const { user, isLoading: userLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) {
        setOrders([]);
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/orders?userId=${user.id}`, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to load orders");
        const data = (await res.json()) as Order[];
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    void loadOrders();
  }, [user?.id]);

  if (userLoading) {
    return <div className="w-full max-w-[1248px] mx-auto py-8 px-4 text-[16px] font-medium">Loading account...</div>;
  }

  if (!user) {
    return (
      <div className="w-full min-h-[calc(100vh-130px)] bg-[#f1f3f6] flex justify-center py-8 px-4">
        <div className="w-full max-w-[900px] bg-white rounded-lg border border-[#f0f0f0] p-10 text-center">
          <h1 className="text-[28px] font-extrabold text-[#212121]">Login to view orders</h1>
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
        <section className="bg-white rounded-lg border border-[#f0f0f0] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[13px] text-[#2874f0] font-extrabold uppercase tracking-wide">My Orders</p>
            <h1 className="text-[30px] font-extrabold text-[#212121] mt-2">Track purchases and returns</h1>
            <p className="text-[15px] text-[#717478] font-medium mt-3">Every checkout appears here from your DB-backed account history.</p>
          </div>
          <Link href="/" className="bg-[#2874f0] text-white px-6 py-3 rounded-lg font-bold text-[14px] w-max">
            Continue shopping
          </Link>
        </section>

        {isLoading ? (
          <div className="bg-white rounded-lg border border-[#f0f0f0] p-8 text-[16px] font-medium">Loading orders...</div>
        ) : null}

        {!isLoading && orders.length === 0 ? (
          <div className="bg-white rounded-lg border border-[#f0f0f0] p-10 text-center">
            <h2 className="text-[22px] font-extrabold text-[#212121]">No orders yet</h2>
            <p className="text-[#717478] mt-2">Place your first order and it will show up here.</p>
          </div>
        ) : null}

        {orders.map((order) => (
          <article key={order.id} className="bg-white rounded-lg border border-[#f0f0f0] overflow-hidden">
            <div className="p-5 bg-[#f9fbff] border-b border-[#f0f0f0] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <p className="text-[12px] text-[#878787] font-bold uppercase">Order ID</p>
                <h2 className="text-[18px] font-extrabold text-[#212121] mt-1">#{order.orderCode}</h2>
              </div>
              <div className="flex flex-wrap gap-3 text-[13px] font-bold">
                <span className="px-3 py-2 rounded-lg bg-white border border-[#f0f0f0] text-[#212121]">Placed {formatDate(order.createdAt)}</span>
                <span className="px-3 py-2 rounded-lg bg-[#e8f5e9] text-[#388e3c]">{order.status}</span>
                <span className="px-3 py-2 rounded-lg bg-white border border-[#f0f0f0] text-[#212121]">Rs {order.total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="divide-y divide-[#f0f0f0]">
              {order.items.map((item) => (
                <Link href={`/product/${item.productId}`} key={item.id} className="p-5 flex gap-5 hover:bg-[#fdfdfd]">
                  <div className="relative w-[92px] h-[92px] shrink-0">
                    <Image src={item.image} alt={item.title} fill className="object-contain" sizes="92px" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[16px] font-bold text-[#212121]">{item.title}</h3>
                    <p className="text-[13px] text-[#878787] mt-1">Qty: {item.quantity}</p>
                    <p className="text-[14px] font-bold text-[#212121] mt-3">Rs {(item.price * item.quantity).toLocaleString("en-IN")}</p>
                  </div>
                  <div className="hidden md:flex flex-col items-end justify-center">
                    <p className="text-[13px] text-[#878787] font-bold">Expected by</p>
                    <p className="text-[15px] font-extrabold text-[#212121] mt-1">
                      {order.deliveryBy ? formatDate(order.deliveryBy) : "TBD"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
