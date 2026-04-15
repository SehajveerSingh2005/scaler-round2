import Image from "next/image";
import Link from "next/link";

type ProductRowProps = {
  title: string;
  products: any[];
  bgColor?: string;
};

export default function ProductRow({ title, products, bgColor = "bg-white" }: ProductRowProps) {
  return (
    <div className={`w-full flex justify-center py-4 px-4`}>
      <div className={`w-full max-w-[1248px] rounded-xl overflow-hidden shadow-sm border border-[#e0e0e0] flex flex-col ${bgColor}`}>
        <div className="px-6 py-5 flex items-center justify-between">
          <h2 className="text-[20px] font-bold text-[#212121] tracking-tight">{title}</h2>
          <button className="w-6 h-6 flex items-center justify-center bg-[#2874f0] text-white rounded-full">
            <svg width="14" height="14" viewBox="0 0 16 27" xmlns="http://www.w3.org/2000/svg"><path d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z" fill="#fff"></path></svg>
          </button>
        </div>
        
        <div className="flex px-6 pb-6 overflow-x-auto no-scrollbar gap-4">
          {products.map((product) => (
            <Link 
              href={`/product/${product.id}`} 
              key={product.id}
              className="flex flex-col items-center w-[200px] shrink-0 p-4 rounded-xl hover:shadow-md transition-shadow cursor-pointer group bg-white border border-[#f0f0f0] justify-between h-[280px]"
            >
              <div className="w-[150px] h-[150px] relative overflow-hidden flex items-center justify-center">
                <Image 
                  src={product.images[0]} 
                  alt={product.title} 
                  fill 
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                  sizes="150px"
                />
              </div>
              <div className="flex flex-col items-center justify-start text-center mt-3 w-full px-1 flex-1">
                <span className="text-[14px] font-medium text-[#212121] leading-tight group-hover:text-[#2874f0] line-clamp-2 min-h-[40px] flex items-center justify-center">{product.title}</span>
                <span className="text-[16px] font-extrabold text-[#212121] mt-2">₹{product.price.toLocaleString('en-IN')}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
