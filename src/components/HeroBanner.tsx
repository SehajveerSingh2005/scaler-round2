"use client";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const DEFAULT_BANNERS = [
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/df3c0cc56d9fae71.jpg?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/5cb1302dd22f5443.png?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/5a8ad0623cf46cf1.png?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/3f799f64ec9059f6.png?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/b1f6fd9cac4b2d91.png?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/125076aaf37e22ed.png?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/9168b97b16b87f76.png?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/bb0ce756519035a1.jpg?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/0cba33c922876852.png?q=60"
];

export default function HeroBanner({ banners = DEFAULT_BANNERS }: { banners?: string[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      
      if (direction === 'right') {
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      } else {
        if (scrollLeft <= 0) {
          scrollRef.current.scrollTo({ left: scrollWidth, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      scroll('right');
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const newIndex = Math.round(scrollLeft / clientWidth) * 3; 
      // Approximate the active dot index, assuming 3 banners visible at a time
      const index = Math.min(Math.floor(scrollLeft / (clientWidth / 3)), banners.length - 1);
      setActiveIndex(index);
    }
  };

  return (
    <div className="w-full flex justify-center pt-4 pb-2 bg-[#f1f3f6]">
      <div className="w-full max-w-[1248px] relative group px-2 flex flex-col items-center">
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {banners.map((src, i) => (
            <div 
              key={i} 
              className="relative min-w-[100%] md:min-w-[calc(33.333%-11px)] aspect-[3200/1560] rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer snap-start shrink-0"
            >
              <Image 
                src={src} 
                alt={`Banner ${i}`} 
                fill 
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
                priority={i < 3}
              />
            </div>
          ))}
        </div>

        {/* Carousel Dots */}
        <div className="flex gap-2 mt-4">
          {banners.map((_, i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-4 bg-[#878787]' : 'w-2 bg-[#d7d7d7]'}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 p-2 py-4 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10 rounded-r-md"
        >
          <svg width="12" height="20" viewBox="0 0 16 27" xmlns="http://www.w3.org/2000/svg">
             <path d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z" fill="#000"></path>
          </svg>
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/90 p-2 py-4 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10 rounded-l-md"
        >
           <svg width="12" height="20" viewBox="0 0 16 27" xmlns="http://www.w3.org/2000/svg" className="rotate-180">
              <path d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z" fill="#000"></path>
           </svg>
        </button>
      </div>
    </div>
  );
}
