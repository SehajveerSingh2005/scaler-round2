"use client";
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const categories = [
  { name: "For You", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/all.svg", slug: "" },
  { name: "Fashion", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/fashion.svg", slug: "fashion" },
  { name: "Mobiles", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/mobiles.svg", slug: "mobiles" },
  { name: "Beauty", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/beauty.svg", slug: "beauty" },
  { name: "Electronics", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/electronics.svg", slug: "electronics" },
  { name: "Home", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/home-final.svg", slug: "home" },
  { name: "Appliances", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/tv.svg", slug: "appliances" },
  { name: "Food & More", icon: "https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/food.svg", slug: "food-and-more" },
];

export default function CategoryBar() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-white flex justify-center pt-3 pb-0 overflow-x-auto no-scrollbar border-b border-[#f0f0f0]">
      <div className="flex w-full max-w-[1248px] justify-between px-10">
        {categories.map((cat) => {
          const isActive = (cat.slug === "" && pathname === "/") || (cat.slug !== "" && pathname.startsWith(`/category/${cat.slug}`));
          
          return (
            <Link 
              key={cat.name} 
              href={cat.slug ? `/category/${cat.slug}` : '/'}
              className={`flex flex-col items-center gap-2 cursor-pointer group shrink-0 min-w-max pb-2 ${isActive ? 'border-b-[3px] border-[#2874f0]' : 'border-b-[3px] border-transparent'}`}
            >
              <div className={`w-[42px] h-[42px] flex items-center justify-center transition-transform group-hover:scale-105`}>
                <Image src={cat.icon} alt={cat.name} width={34} height={34} className="object-contain" priority />
              </div>
              <span className={`text-[14px] ${isActive ? 'font-bold' : 'font-medium'} text-[#212121] group-hover:text-[#2874f0] transition-colors`}>{cat.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
