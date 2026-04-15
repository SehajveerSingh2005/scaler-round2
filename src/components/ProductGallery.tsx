"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images }: { images: string[] }) {
  const [activeImg, setActiveImg] = useState(images[0]);

  return (
    <div className="flex flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex flex-col gap-2">
        {images.map((img, i) => (
          <div 
            key={i} 
            className={`w-[64px] h-[64px] border ${activeImg === img ? 'border-[#2874f0]' : 'border-gray-200'} cursor-pointer flex items-center justify-center p-1`}
            onMouseEnter={() => setActiveImg(img)}
          >
            <div className="relative w-full h-full">
              <Image 
                src={img} 
                alt="Thumbnail" 
                fill 
                sizes="64px"
                className="object-contain" 
              />
            </div>
          </div>
        ))}
      </div>
      
      {/* Main Image */}
      <div className="w-[416px] h-[416px] border border-[#f0f0f0] p-4 flex items-center justify-center relative">
        <Image 
          src={activeImg} 
          alt="Main" 
          fill 
          sizes="(max-width: 768px) 100vw, 416px"
          className="object-contain p-4" 
          priority
        />
      </div>
    </div>
  );
}
