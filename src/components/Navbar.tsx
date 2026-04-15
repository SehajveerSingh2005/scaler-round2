"use client";
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const [search, setSearch] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      // Update recent searches
      const updated = [search, ...recentSearches.filter(s => s !== search)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));

      router.push(`/?q=${search}`);
      setIsSearchFocused(false);
    }
  };

  return (
    <nav className="bg-white text-[#212121] w-full flex flex-col items-center sticky top-0 z-50 border-b border-[#f0f0f0] pb-3">
      {/* Top Row: Quick Links & Location */}
      <div className="flex w-full max-w-[1248px] px-4 justify-between items-center py-2 h-[52px]">
        {/* Left Pills */}
        <div className="flex items-center gap-3">
          {/* Flipkart Logo Pill */}
          <Link href="/" className="bg-[#ffe51f] hover:bg-[#ebd31a] flex items-center gap-1 px-4 py-1.5 rounded-full cursor-pointer transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM10.5 17l-4.5-4.5 1.41-1.41L10.5 14.17l6.59-6.59L18.5 9l-8 8z" fill="#2874f0"/>
            </svg>
            <span className="font-extrabold italic text-[#2874f0] text-[16px] pr-1 tracking-tight">Flipkart</span>
          </Link>

          {/* 7 Minutes Pill */}
          <div className="bg-[#f1f3f6] hover:bg-[#e6e8eb] flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-colors">
            <div className="bg-[#b31252] text-white font-extrabold italic text-[12px] px-1.5 rounded-sm">7</div>
            <span className="font-bold text-[14px] italic">Minutes</span>
          </div>

          {/* Travel Pill */}
          <div className="bg-[#f1f3f6] hover:bg-[#e6e8eb] flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#fc6111"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
            <span className="font-bold text-[14px] italic">Travel</span>
          </div>

          {/* Grocery Pill */}
          <div className="bg-[#f1f3f6] hover:bg-[#e6e8eb] flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer transition-colors">
            <div className="text-[#388e3c] font-black italic text-[14px] leading-none tracking-tighter">Xtra<br/><span className="text-[10px]">Saver</span></div>
            <span className="font-bold text-[14px] italic ml-1">Grocery</span>
          </div>
        </div>

        {/* Right Location & Coins */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer group">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#212121"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
            <span className="font-extrabold text-[14px]">HOME</span>
            <span className="text-[14px] text-[#212121] truncate max-w-[200px] group-hover:text-[#2874f0]">Deliver to Delhi 110001</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
          </div>
          <div className="bg-[#f1f3f6] flex items-center gap-1 px-3 py-1 rounded-full text-[14px] font-bold">
            <span className="text-[#f3b600] text-[16px]">🪙</span>
            0
          </div>
        </div>
      </div>

      {/* Bottom Row: Search & Account */}
      <div className="flex w-full max-w-[1248px] px-4 items-center justify-between gap-8 h-[50px]">
        {/* Search Bar */}
        <div ref={searchRef} className="flex-1 max-w-[800px] relative">
          <form onSubmit={handleSearch} className="w-full">
            <div className={`relative flex items-center w-full rounded-lg transition-all overflow-hidden h-[42px] ${isSearchFocused ? 'bg-white shadow-lg border-[#2874f0] ring-1 ring-[#2874f0]' : 'bg-[#f0f5ff] border-transparent border'}`}>
              <div className="pl-4 pr-2">
                <svg width="20" height="20" viewBox="0 0 17 17" className="text-[#717478]">
                  <path fill="currentColor" d="M11.608 10.043l3.29 3.29-.9.9-3.29-3.29V10.43l-.33-.33a6.5 6.5 0 11.9-.9l.33.33h.512zM6.5 11a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" />
                </svg>
              </div>
              <input 
                type="text" 
                placeholder="Search for Products, Brands and More"
                className="w-full h-full bg-transparent outline-none text-[15px] placeholder:text-[#717478]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
              />
            </div>
          </form>

          {/* Search Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-[48px] left-0 w-full bg-white shadow-2xl rounded-xl border border-[#f0f0f0] z-[100] overflow-hidden py-3">
              <div className="flex flex-col">
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="mb-2">
                    <div className="px-4 py-2">
                      <span className="text-[12px] font-bold text-[#878787] uppercase tracking-wider">Recent Searches</span>
                    </div>
                    {recentSearches.map((item) => (
                      <div 
                        key={item}
                        onClick={() => { router.push(`/?q=${item}`); setIsSearchFocused(false); }}
                        className="px-4 py-1.5 flex items-center gap-4 hover:bg-[#f5faff] cursor-pointer group"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#878787" strokeWidth="2"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <span className="text-[14px] text-[#212121]">{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="px-4 py-2">
                  <span className="text-[12px] font-bold text-[#878787] uppercase tracking-wider">Trending</span>
                </div>

                {['shoes', 't shirts', 'laptops', 'watches', 'tv', 'sarees', 'headphones'].map((item) => (
                  <div 
                    key={item} 
                    onClick={() => { 
                      const updated = [item, ...recentSearches.filter(s => s !== item)].slice(0, 5);
                      setRecentSearches(updated);
                      localStorage.setItem('recentSearches', JSON.stringify(updated));
                      router.push(`/?q=${item}`); 
                      setIsSearchFocused(false); 
                    }}
                    className="px-4 py-1.5 flex items-center gap-4 hover:bg-[#f5faff] cursor-pointer group"
                  >
                    <svg width="16" height="16" viewBox="0 0 17 17" className="text-[#878787]"><path fill="currentColor" d="M11.608 10.043l3.29 3.29-.9.9-3.29-3.29V10.43l-.33-.33a6.5 6.5 0 11.9-.9l.33.33h.512zM6.5 11a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" /></svg>
                    <span className="text-[14px] text-[#212121]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          {user ? (
            <div className="relative" onMouseEnter={() => setShowAccountMenu(true)} onMouseLeave={() => setShowAccountMenu(false)}>
              <div className="flex items-center gap-2 cursor-pointer group hover:text-[#2874f0] transition-colors py-2">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                 <span className="text-[16px] font-medium">{user.name}</span>
                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-300 ${showAccountMenu ? 'rotate-180' : ''}`}><path d="M6 9l6 6 6-6" /></svg>
              </div>
              {showAccountMenu && (
                <div className="absolute top-[40px] left-[-20px] w-[200px] bg-white shadow-xl rounded-lg border border-[#f0f0f0] z-50 py-2">
                   <Link href="/profile" className="flex items-center gap-3 px-4 py-3 hover:bg-[#f5faff] transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                      <span className="text-[14px]">My Profile</span>
                   </Link>
                   <Link href="/orders" className="flex items-center gap-3 px-4 py-3 hover:bg-[#f5faff] transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="1.5"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                      <span className="text-[14px]">Orders</span>
                   </Link>
                   <Link href="/wishlist" className="flex items-center gap-3 px-4 py-3 hover:bg-[#f5faff] transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                      <span className="text-[14px]">Wishlist</span>
                   </Link>
                   <div onClick={logout} className="flex items-center gap-3 px-4 py-3 hover:bg-[#f5faff] transition-colors cursor-pointer border-t border-[#f0f0f0] mt-1">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff6161" strokeWidth="1.5"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                      <span className="text-[14px] text-[#ff6161]">Logout</span>
                   </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-2 cursor-pointer group hover:text-[#2874f0] transition-colors bg-white border border-[#dbdbdb] px-4 py-1.5 rounded-lg hover:border-[#2874f0]">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
               <span className="text-[16px] font-medium">Login</span>
            </Link>
          )}

          <div 
            className="relative" 
            onMouseEnter={() => setShowMoreMenu(true)} 
            onMouseLeave={() => setShowMoreMenu(false)}
          >
            <div className="flex items-center gap-1 cursor-pointer group hover:text-[#2874f0] transition-colors py-2">
               <span className="text-[16px] font-medium">More</span>
               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-300 ${showMoreMenu ? 'rotate-180' : ''}`}>
                 <path d="M6 9l6 6 6-6" />
               </svg>
            </div>
            {showMoreMenu && (
              <div className="absolute top-[40px] left-[-70px] w-[240px] bg-white shadow-xl rounded-lg border border-[#f0f0f0] z-50 py-2">
                 <div className="px-4 py-3 font-bold text-[16px] text-[#212121]">More</div>
                 
                 <div className="flex items-center gap-4 px-4 py-3 hover:bg-[#f5faff] transition-colors cursor-pointer group">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="1.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><path d="M9 22V12h6v10"/>
                    </svg>
                    <span className="text-[14px]">Become a Seller</span>
                 </div>
                 
                 <div className="flex items-center gap-4 px-4 py-3 hover:bg-[#f5faff] transition-colors cursor-pointer group">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="1.5">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                      <circle cx="18" cy="18" r="3" fill="white"/><path d="M18 16.5v3M16.5 18h3" stroke="#2874f0"/>
                    </svg>
                    <span className="text-[14px]">Notification Settings</span>
                 </div>
                 
                 <div className="flex items-center gap-4 px-4 py-3 hover:bg-[#f5faff] transition-colors cursor-pointer group">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="1.5">
                      <path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
                    </svg>
                    <span className="text-[14px]">24x7 Customer Care</span>
                 </div>
                 
                 <div className="flex items-center gap-4 px-4 py-3 hover:bg-[#f5faff] transition-colors cursor-pointer group">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="1.5">
                      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M7 8l2 2 4-4"/>
                    </svg>
                    <span className="text-[14px]">Advertise on Flipkart</span>
                 </div>
              </div>
            )}
          </div>

          <Link href="/wishlist" className="relative flex items-center gap-2 cursor-pointer font-medium text-[16px] group hover:text-[#2874f0] transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
            Wishlist
            {wishlistCount > 0 && (
              <span className="absolute top-[-5px] left-[12px] bg-[#ff6161] text-white text-[10px] font-bold px-[5px] py-[1px] rounded-full border border-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/cart" className="relative flex items-center gap-2 cursor-pointer font-medium text-[16px] group hover:text-[#2874f0] transition-colors pl-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3h2l.4 2M5.4 5h15.4l-1.5 9H6.4L3 3z" /><circle cx="9" cy="20" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="20" r="1" fill="currentColor" stroke="none"/></svg>
            Cart
            {cartCount > 0 && (
              <span className="absolute top-[-5px] left-[12px] bg-[#ff6161] text-white text-[10px] font-bold px-[5px] py-[1px] rounded-full border border-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
