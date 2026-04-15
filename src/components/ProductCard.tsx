import Image from 'next/image';
import Link from 'next/link';

type ProductProps = {
  id: number;
  title: string;
  price: number;
  originalPrice?: number | null;
  discount?: number | null;
  image: string;
  ratings: number;
  reviews: number;
  highlights: string[];
};

export default function ProductCard({
  id, title, price, originalPrice, discount, image, ratings, reviews, highlights
}: ProductProps) {
  return (
    <Link href={`/product/${id}`} className="group flex flex-row bg-white border-b border-[#f0f0f0] hover:shadow-[0_3px_16px_0_rgba(0,0,0,0.11)] transition-shadow p-6 cursor-pointer">
      <div className="w-[200px] h-[200px] flex-shrink-0 relative mr-6">
        <Image 
          src={image} 
          alt={title} 
          fill 
          sizes="(max-width: 768px) 100vw, 200px"
          className="object-contain" 
          priority
        />
      </div>
      <div className="flex flex-col flex-1">
        <h2 className="text-[18px] font-medium text-[#212121] group-hover:text-[#2874f0]">{title}</h2>
        
        <div className="flex items-center gap-2 mt-2">
          <div className="bg-[#388e3c] text-white text-[12px] font-bold px-[6px] py-[2px] rounded-[3px] flex items-center gap-1">
            {ratings} <svg width="10" height="10" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path className="_1_s5v0" d="M8 12.5L3.056 15.688l1.637-5.59-4.321-3.666 5.619-.344L8 1.052l2.009 5.036 5.619.344-4.321 3.665 1.637 5.59z" fill="#fff"></path></svg>
          </div>
          <span className="text-[#878787] text-[14px] font-medium">
            {reviews.toLocaleString()} Ratings & Reviews
          </span>
        </div>

        <ul className="mt-4 list-disc list-inside text-[#212121] text-[14px] flex flex-col gap-1">
          {highlights.map((h, i) => (
             <li key={i}>{h}</li>
          ))}
        </ul>
      </div>

      <div className="w-[250px] flex flex-col pl-4">
        <div className="text-[24px] font-medium text-[#212121]">₹{price.toLocaleString('en-IN')}</div>
        {originalPrice && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[#878787] text-[14px] line-through">₹{originalPrice.toLocaleString('en-IN')}</span>
            {discount && <span className="text-[#388e3c] text-[13px] font-medium">{discount}% off</span>}
          </div>
        )}
        <div className="text-[12px] text-[#000000] mt-1">Free delivery</div>
        <div className="text-[#388e3c] font-bold text-[14px] mt-4">Bank Offer</div>
      </div>
    </Link>
  );
}
