import AddToCartBtn from '@/components/AddToCartBtn';
import ProductGallery from '@/components/ProductGallery';
import WishlistToggleBtn from '@/components/WishlistToggleBtn';
import { notFound } from 'next/navigation';

import { API_BASE } from '@/lib/constants';

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  discount?: number | null;
  stock: number;
  category: string;
  images: string[];
  ratings: number;
  reviews: number;
  highlights: string[];
};

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let product: Product | null = null;

  try {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      product = (await res.json()) as Product;
    }
  } catch (error) {
    console.warn('Backend fetch failed', error);
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="w-full flex justify-center py-4">
      <div className="w-full max-w-[1248px] flex gap-4 bg-[#f1f3f6]">
        <div className="w-[41.66%] flex flex-col pt-4 pb-16 bg-white shrink-0 p-4 sticky top-[64px] h-max border border-[#f0f0f0]">
          <ProductGallery images={product.images} />
          <AddToCartBtn
            product={{
              id: product.id,
              title: product.title,
              price: product.price,
              originalPrice: product.originalPrice,
              image: product.images[0],
              stock: product.stock,
            }}
          />
        </div>

        <div className="flex-1 bg-white p-6 border border-[#f0f0f0]">
          <div className="text-[14px] text-[#878787] mb-2 cursor-pointer flex gap-2">
            <span>Home</span>&gt;<span>{product.category}</span>&gt;<span>{product.title.substring(0, 20)}...</span>
          </div>

          <h1 className="text-[18px] text-[#212121] leading-relaxed">{product.title}</h1>

          <div className="flex items-center gap-2 mt-2">
            <div className="bg-[#388e3c] text-white text-[12px] font-bold px-[6px] py-[2px] rounded-[3px] flex items-center gap-1">
              {product.ratings}
              <svg width="10" height="10" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 12.5L3.056 15.688l1.637-5.59-4.321-3.666 5.619-.344L8 1.052l2.009 5.036 5.619.344-4.321 3.665 1.637 5.59z" fill="#fff"></path>
              </svg>
            </div>
            <span className="text-[#878787] text-[14px] font-medium">{product.reviews.toLocaleString()} Ratings & Reviews</span>
          </div>

          <div className="mt-4 flex items-end gap-3">
            <div className="text-[#212121] text-[28px] font-medium leading-none">Rs {product.price.toLocaleString('en-IN')}</div>
            {product.originalPrice && product.originalPrice > product.price ? (
              <div className="text-[#878787] text-[16px] line-through leading-none pb-[2px]">Rs {product.originalPrice.toLocaleString('en-IN')}</div>
            ) : null}
            {product.discount && product.discount > 0 ? (
              <div className="text-[#388e3c] text-[16px] font-medium leading-none pb-[2px]">{product.discount}% off</div>
            ) : null}
          </div>

          <div className="mt-4">
            <WishlistToggleBtn productId={product.id} />
          </div>

          {product.stock > 0 ? (
            <div className="mt-4 text-[#388e3c] font-medium text-[14px]">In stock</div>
          ) : (
            <div className="mt-4 text-[#ff6161] font-medium text-[14px]">Out of stock</div>
          )}

          <div className="mt-8 flex gap-8">
            <div className="text-[#878787] font-medium text-[14px] w-[110px]">Highlights</div>
            <ul className="list-disc text-[#212121] text-[14px] flex flex-col gap-2 pl-4">
              {product.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex gap-8">
            <div className="text-[#878787] font-medium text-[14px] w-[110px]">Description</div>
            <div className="text-[#212121] text-[14px] leading-relaxed max-w-[600px]">{product.description}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
