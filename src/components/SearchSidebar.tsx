"use client";
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function SearchSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || "");
  const currentCategory = searchParams.get('category') || "";

  const updateFilters = (params: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams.toString());
    Object.entries(params).forEach(([key, value]) => {
      if (value) newParams.set(key, value);
      else newParams.delete(key);
    });
    router.push(`/?${newParams.toString()}`);
  };

  const handlePriceChange = (min: string, max: string) => {
    setMinPrice(min);
    setMaxPrice(max);
    updateFilters({ minPrice: min, maxPrice: max });
  };

  return (
    <div className="w-[280px] bg-white shadow-sm shrink-0 h-max sticky top-[80px] rounded-xl overflow-hidden border border-[#f0f0f0]">
      <div className="p-4 border-b border-[#f0f0f0] bg-[#fdfdfd]">
        <h2 className="text-[18px] font-bold text-[#212121]">Filters</h2>
      </div>
      
      <div className="p-4 border-b border-[#f0f0f0]">
        <h3 className="text-[12px] font-bold text-[#212121] uppercase mb-4 tracking-wide opacity-70">Categories</h3>
        <ul className="text-[14px] text-[#212121] space-y-3 font-medium">
          {['Mobiles', 'Electronics', 'Fashion', 'Home', 'Beauty'].map((cat) => (
            <li 
              key={cat}
              className={`cursor-pointer hover:text-[#2874f0] ${currentCategory === cat ? 'text-[#2874f0] font-bold' : ''}`}
              onClick={() => updateFilters({ category: currentCategory === cat ? "" : cat })}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 border-b border-[#f0f0f0]">
        <h3 className="text-[12px] font-bold text-[#212121] uppercase mb-4 tracking-wide opacity-70">Price</h3>
        <div className="flex items-center gap-2">
          <select 
            className="flex-1 border border-[#e0e0e0] text-[14px] p-2 outline-none rounded-lg bg-white font-medium cursor-pointer"
            value={minPrice}
            onChange={(e) => handlePriceChange(e.target.value, maxPrice)}
          >
            <option value="">Min</option>
            <option value="500">₹500</option>
            <option value="1000">₹1000</option>
            <option value="5000">₹5000</option>
            <option value="10000">₹10000</option>
          </select>
          <div className="text-[#878787] text-[14px]">to</div>
          <select 
            className="flex-1 border border-[#e0e0e0] text-[14px] p-2 outline-none rounded-lg font-bold bg-white cursor-pointer"
            value={maxPrice}
            onChange={(e) => handlePriceChange(minPrice, e.target.value)}
          >
            <option value="">Max</option>
            <option value="5000">₹5000</option>
            <option value="10000">₹10000</option>
            <option value="20000">₹20000</option>
            <option value="50000">₹50000+</option>
          </select>
        </div>
      </div>

      <div 
        className="p-4 flex items-center gap-4 bg-[#f9fbff] cursor-pointer hover:bg-[#f0f5ff]"
        onClick={() => updateFilters({ fassured: searchParams.get('fassured') === 'true' ? "" : "true" })}
      >
        <input 
          type="checkbox" 
          readOnly
          checked={searchParams.get('fassured') === 'true'}
          className="w-4 h-4 rounded-md accent-[#2874f0] cursor-pointer" 
        />
        <span className="text-[14px] text-[#212121] font-semibold">Flipkart Assured</span>
      </div>

      {(currentCategory || minPrice || maxPrice || searchParams.get('fassured')) && (
        <div className="p-4 bg-white">
          <button 
            onClick={() => router.push(`/?q=${searchParams.get('q') || ""}`)}
            className="w-full py-2 text-[14px] font-bold text-[#2874f0] border border-[#2874f0] rounded-lg hover:bg-[#f5faff]"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
