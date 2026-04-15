import { API_BASE } from '@/lib/constants';
import prisma from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import CategoryBar from '@/components/CategoryBar';
import HeroBanner from '@/components/HeroBanner';
import ProductRow from '@/components/ProductRow';
import SearchSidebar from '@/components/SearchSidebar';
import Image from "next/image";
import Link from 'next/link';

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; minPrice?: string; maxPrice?: string }> }) {
  const params = await searchParams;
  const query = params.q || "";
  const category = params.category || "";
  const minPrice = params.minPrice || "";
  const maxPrice = params.maxPrice || "";
  
  // Fetch from Express Backend
  let products: any[] = [];
  try {
    const searchUrl = new URL(`${API_BASE}/products`);
    if (query) searchUrl.searchParams.set('q', query);
    if (category) searchUrl.searchParams.set('category', category);
    if (minPrice) searchUrl.searchParams.set('minPrice', minPrice);
    if (maxPrice) searchUrl.searchParams.set('maxPrice', maxPrice);

    const res = await fetch(searchUrl.toString(), {
      cache: 'no-store'
    });
    if (res.ok) {
      products = await res.json();
    }
  } catch (error) {
    console.warn("Backend Fetch failed, falling back to empty list", error);
  }

  // Search Results View
  if (query || category || minPrice || maxPrice) {
    return (
      <div className="w-full flex justify-center py-4 bg-[#f1f3f6]">
        <div className="w-full max-w-[1248px] flex gap-4 px-4">
          <SearchSidebar />

          {/* Product Grid */}
          <div className="flex-1 bg-white shadow-sm flex flex-col rounded-xl overflow-hidden border border-[#f0f0f0]">
            <div className="px-6 py-4 border-b border-[#f0f0f0] flex items-center justify-between bg-[#fdfdfd]">
              <p className="text-[15px] text-[#212121]">
                Showing {products.length} results {query && <>for <span className="font-bold">"{query}"</span></>}
              </p>
              <div className="flex text-[14px] gap-6 font-semibold text-[#212121]">
                <span className="text-[#878787] font-normal">Sort By</span>
                <button className="text-[#2874f0] border-b-2 border-[#2874f0] pb-1">Relevance</button>
                <button className="hover:text-[#2874f0]">Popularity</button>
                <button className="hover:text-[#2874f0]">Price</button>
                <button className="hover:text-[#2874f0]">Newest</button>
              </div>
            </div>

            <div className="flex flex-col divide-y divide-[#f0f0f0]">
              {products.length > 0 ? (
                products.map((product) => (
                  <ProductCard 
                    key={product.id}
                    id={product.id}
                    title={product.title}
                    image={product.images[0]}
                    price={product.price}
                    originalPrice={product.originalPrice}
                    discount={product.discount}
                    ratings={product.ratings}
                    reviews={product.reviews}
                    highlights={product.highlights}
                  />
                ))
              ) : (
                <div className="p-20 flex flex-col items-center justify-center text-center">
                  <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/error-no-search-results-7fe031.svg" alt="No results" className="w-[200px] mb-6" />
                  <h3 className="text-[20px] font-bold mb-2">Sorry, no results found!</h3>
                  <p className="text-[#878787] font-medium">Check your spelling or try different keywords</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Home Page View
  const electronics = products.filter(p => p.category === 'Electronics' || p.category === 'Laptops');
  const fashion = products.filter(p => p.category === 'Fashion');
  const mobiles = products.filter(p => p.category === 'Mobiles');

  return (
    <div className="w-full bg-[#f1f3f6] min-h-screen pb-12">
      <CategoryBar />
      <HeroBanner />
      
      {mobiles.length > 0 && (
        <ProductRow title="Mobiles - All about your love!" products={mobiles} bgColor="bg-[#e3f2fd]" />
      )}

      {products.length > 0 && (
        <ProductRow title="Beauty, Food, Toys & more" products={products.slice(0, 4)} bgColor="bg-[#e8f5e9]" />
      )}

      {electronics.length > 0 && (
        <ProductRow title="Best of Electronics" products={electronics} bgColor="bg-white" />
      )}

      {fashion.length > 0 && (
        <ProductRow title="Top Deals on Fashion" products={fashion} bgColor="bg-[#fff3e0]" />
      )}

      {/* Footer Info Section */}
      <div className="w-full flex justify-center py-8 px-4">
        <div className="w-full max-w-[1248px] bg-white rounded-3xl p-12 shadow-sm border border-[#f0f0f0]">
             <div className="flex flex-col max-w-[900px]">
                <h4 className="text-[24px] font-extrabold text-[#212121] mb-6">Explore Modern Shopping with Flipkart</h4>
                <p className="text-[15px] text-[#717478] leading-relaxed font-medium">
                   Discover the new era of e-commerce. From hyper-local delivery to premium global brands, we bring everything to your doorstep. Whether you're looking for the latest iPhone 15 Pro, noise-canceling Sony headphones, or high-performance ROG laptops, our curated selections ensure quality and authenticity.
                </p>
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                   <div>
                      <h5 className="font-bold text-[#212121] mb-4 uppercase text-[12px] tracking-[2px] opacity-60">Tech Leaders</h5>
                      <p className="text-[14px] text-[#717478] font-medium leading-relaxed">Top-tier Mobiles, Laptops, and smart wearables from trusted manufacturers worldwide.</p>
                   </div>
                   <div>
                      <h5 className="font-bold text-[#212121] mb-4 uppercase text-[12px] tracking-[2px] opacity-60">Lifestyle</h5>
                      <p className="text-[14px] text-[#717478] font-medium leading-relaxed">Elevate your fashion game with trending sneakers, apparel and modern home furniture.</p>
                   </div>
                   <div>
                      <h5 className="font-bold text-[#212121] mb-4 uppercase text-[12px] tracking-[2px] opacity-60">Trust & Safety</h5>
                      <p className="text-[14px] text-[#717478] font-medium leading-relaxed">Secure payments, 7-day easy returns, and Flipkart Assured quality checks on every item.</p>
                   </div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
}
