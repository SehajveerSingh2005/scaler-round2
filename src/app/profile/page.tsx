"use client";

import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { API_BASE } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type ProfilePayload = {
  id: number;
  name: string;
  email: string;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  address?: string | null;
  phone?: string | null;
  stats: {
    orders: number;
    wishlist: number;
  };
};

export default function ProfilePage() {
  const { user, isLoading: userLoading } = useAuth();
  const { cartCount, cartTotal } = useCart();
  const { wishlistCount } = useWishlist();
  const [profile, setProfile] = useState<ProfilePayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) {
        setProfile(null);
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/users/${user.id}`, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to load profile");
        setProfile((await res.json()) as ProfilePayload);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    void loadProfile();
  }, [user?.id]);

  if (userLoading || isLoading) {
    return <div className="w-full max-w-[1248px] mx-auto py-8 px-4 text-[16px] font-medium">Loading profile...</div>;
  }

  if (!user || !profile) {
    return (
      <div className="w-full min-h-[calc(100vh-130px)] bg-[#f1f3f6] flex justify-center py-8 px-4">
        <div className="w-full max-w-[900px] bg-white rounded-lg border border-[#f0f0f0] p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-[220px] h-[170px]">
            <Image src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Login" fill className="object-contain" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-[28px] font-extrabold text-[#212121]">Log in to view your profile</h1>
            <p className="text-[#717478] font-medium mt-3">Your orders, addresses, and wishlist are loaded from your account data.</p>
            <Link href="/login" className="inline-flex mt-6 bg-[#2874f0] text-white px-8 py-3 rounded-lg font-bold">
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f1f3f6] min-h-screen py-6 px-4 flex justify-center">
      <div className="w-full max-w-[1248px] grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-4">
        <aside className="flex flex-col gap-4">
          <div className="bg-white rounded-lg border border-[#f0f0f0] p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#2874f0] text-white flex items-center justify-center text-[28px] font-extrabold">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-[13px] text-[#878787] font-bold">Hello,</p>
                <h1 className="text-[20px] font-extrabold text-[#212121]">{profile.name}</h1>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#f0f0f0] overflow-hidden">
            <Link href="/orders" className="flex items-center justify-between px-5 py-4 border-b border-[#f0f0f0] hover:bg-[#f5faff]">
              <div>
                <p className="text-[15px] font-bold text-[#212121]">Orders</p>
                <p className="text-[12px] text-[#878787] mt-1">{profile.stats.orders} total orders</p>
              </div>
              <span className="text-[#2874f0] font-bold">{'>'}</span>
            </Link>
            <Link href="/wishlist" className="flex items-center justify-between px-5 py-4 hover:bg-[#f5faff]">
              <div>
                <p className="text-[15px] font-bold text-[#212121]">Wishlist</p>
                <p className="text-[12px] text-[#878787] mt-1">{profile.stats.wishlist} saved items</p>
              </div>
              <span className="text-[#2874f0] font-bold">{'>'}</span>
            </Link>
          </div>
        </aside>

        <main className="flex flex-col gap-4">
          <section className="bg-white rounded-lg border border-[#f0f0f0] p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-[13px] text-[#2874f0] font-extrabold uppercase tracking-wide">My Profile</p>
                <h2 className="text-[28px] font-extrabold text-[#212121] mt-2">Personal information</h2>
              </div>
              <Link href="/orders" className="bg-[#2874f0] text-white px-6 py-3 rounded-lg font-bold text-[14px] w-max">
                View orders
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="border border-[#f0f0f0] rounded-lg p-4">
                <p className="text-[12px] text-[#878787] font-bold uppercase">Full name</p>
                <p className="text-[17px] font-bold text-[#212121] mt-2">{profile.name}</p>
              </div>
              <div className="border border-[#f0f0f0] rounded-lg p-4">
                <p className="text-[12px] text-[#878787] font-bold uppercase">Email</p>
                <p className="text-[17px] font-bold text-[#212121] mt-2">{profile.email}</p>
              </div>
              <div className="border border-[#f0f0f0] rounded-lg p-4">
                <p className="text-[12px] text-[#878787] font-bold uppercase">Default delivery</p>
                <p className="text-[17px] font-bold text-[#212121] mt-2">
                  {[profile.city, profile.state, profile.pincode].filter(Boolean).join(" ") || "Add delivery address"}
                </p>
              </div>
              <div className="border border-[#f0f0f0] rounded-lg p-4">
                <p className="text-[12px] text-[#878787] font-bold uppercase">Phone</p>
                <p className="text-[17px] font-bold text-[#212121] mt-2">{profile.phone || "Not added"}</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg border border-[#f0f0f0] p-5">
              <p className="text-[13px] text-[#878787] font-bold">Cart value</p>
              <h3 className="text-[26px] font-extrabold text-[#212121] mt-2">Rs {cartTotal.toLocaleString("en-IN")}</h3>
              <p className="text-[13px] text-[#717478] mt-2">{cartCount} items waiting</p>
            </div>
            <div className="bg-white rounded-lg border border-[#f0f0f0] p-5">
              <p className="text-[13px] text-[#878787] font-bold">Wishlist</p>
              <h3 className="text-[26px] font-extrabold text-[#212121] mt-2">{wishlistCount}</h3>
              <p className="text-[13px] text-[#717478] mt-2">Saved products</p>
            </div>
            <div className="bg-white rounded-lg border border-[#f0f0f0] p-5">
              <p className="text-[13px] text-[#878787] font-bold">Orders</p>
              <h3 className="text-[26px] font-extrabold text-[#212121] mt-2">{profile.stats.orders}</h3>
              <p className="text-[13px] text-[#717478] mt-2">Completed + active</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
