import { API_BASE } from '@/lib/constants';
import CategoryBar from '@/components/CategoryBar';
import HeroBanner from '@/components/HeroBanner';
import ProductRow from '@/components/ProductRow';
import Image from "next/image";
import Link from 'next/link';

type Product = {
  id: number;
  title: string;
  price: number;
  images: string[];
  category: string;
};

type CategoryConfig = {
  dbCategory: string;
  title: string;
  kicker: string;
  description: string;
  banners: string[];
  heroProducts: Array<{ name: string; image: string; href: string }>;
  dealTiles: Array<{ title: string; subtitle: string; image: string; href: string }>;
  rows: Array<{ title: string; filter?: (product: Product) => boolean; bgColor: string }>;
};

const categoryConfigs: Record<string, CategoryConfig> = {
  fashion: {
    dbCategory: "Fashion",
    title: "Fashion Store",
    kicker: "Fresh fits, sharp prices",
    description: "Sneakers, shirts, watches, and daily style picks with new-deal energy.",
    banners: [
      "https://rukminim2.flixcart.com/fk-p-flap/3200/2000/image/86727ed6ba4ccd11.jpg?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/2000/image/60b0e0bd6e0f91ca.jpg?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/2000/image/a10fbe842e20b358.jpg?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/2000/image/04739e419e259e70.jpg?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/2000/image/1c825cdca6a2add7.jpg?q=60",
    ],
    heroProducts: [
      { name: "Sneakers", image: "https://rukminim1.flixcart.com/flap/128/128/image/22f22a41d15f9ee4.png?q=100", href: "/?q=sneakers" },
      { name: "Shirts", image: "https://rukminim1.flixcart.com/flap/128/128/image/82b3ca5fb2301045.png?q=100", href: "/?q=shirts" },
      { name: "Watches", image: "https://rukminim1.flixcart.com/flap/128/128/image/69cff4610255c2d2.png?q=100", href: "/?q=watches" },
      { name: "Streetwear", image: "https://rukminim1.flixcart.com/flap/128/128/image/eeabeb4550502633.png?q=100", href: "/?q=t shirts" },
    ],
    dealTiles: [
      { title: "Sneaker drops", subtitle: "From Rs 1,999", image: "https://rukminim1.flixcart.com/image/612/612/xif0q/shoe/s/i/l/10-rsl019-redtape-black-original-imah4hhyatfh7hhu.jpeg?q=70", href: "/?q=shoes" },
      { title: "Office refresh", subtitle: "Shirts under Rs 2,999", image: "https://rukminim1.flixcart.com/image/612/612/xif0q/shirt/z/r/v/m-r-white-stoneberg-original-imah63x4y7zzhzq2.jpeg?q=70", href: "/?q=shirts" },
      { title: "Watch edit", subtitle: "Premium picks", image: "https://rukminim1.flixcart.com/image/612/612/xif0q/watch/g/w/4/-original-imagp7vghzxz6hgm.jpeg?q=70", href: "/?q=watches" },
    ],
    rows: [{ title: "Top Deals on Fashion", bgColor: "bg-white" }],
  },
  mobiles: {
    dbCategory: "Mobiles",
    title: "Mobiles Store",
    kicker: "Phones, audio, accessories",
    description: "Flagship cameras, everyday phones, and wireless add-ons ready for fast delivery.",
    banners: [
      "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/b1f6fd9cac4b2d91.png?q=60",
      "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/125076aaf37e22ed.png?q=60",
      "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/9168b97b16b87f76.png?q=60",
    ],
    heroProducts: [
      { name: "iPhone", image: "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp", href: "/?q=iphone" },
      { name: "Samsung", image: "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/1.webp", href: "/?q=samsung" },
      { name: "Oppo", image: "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/1.webp", href: "/?q=oppo" },
      { name: "Audio", image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp", href: "/?q=headphones" },
    ],
    dealTiles: [
      { title: "Camera phones", subtitle: "Exchange offers live", image: "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/1.webp", href: "/?q=mobiles" },
      { title: "Wireless audio", subtitle: "Up to 40% off", image: "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp", href: "/?q=airpods" },
      { title: "5G-ready picks", subtitle: "Bank offers added", image: "https://cdn.dummyjson.com/product-images/smartphones/realme-x/1.webp", href: "/?q=5g phone" },
    ],
    rows: [{ title: "Mobiles - All about your love", bgColor: "bg-[#e3f2fd]" }],
  },
  electronics: {
    dbCategory: "Electronics",
    title: "Electronics Store",
    kicker: "Work, play, create",
    description: "Performance laptops, screens, and smart accessories for the desk that does more.",
    banners: [
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/bb0ce756519035a1.jpg?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/0cba33c922876852.png?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/125076aaf37e22ed.png?q=60",
    ],
    heroProducts: [
      { name: "MacBook", image: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp", href: "/?q=macbook" },
      { name: "Dual screen", image: "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/1.webp", href: "/?q=asus" },
      { name: "Ultrabooks", image: "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/1.webp", href: "/?q=laptops" },
      { name: "Work laptops", image: "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/1.webp", href: "/?q=dell" },
    ],
    dealTiles: [
      { title: "Creator laptops", subtitle: "OLED and pro screens", image: "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/1.webp", href: "/?q=laptops" },
      { title: "Premium workstations", subtitle: "No-cost EMI", image: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp", href: "/?q=macbook" },
      { title: "Slim machines", subtitle: "Lightweight picks", image: "https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/1.webp", href: "/?q=lenovo" },
    ],
    rows: [{ title: "Best of Electronics", bgColor: "bg-white" }],
  },
  appliances: {
    dbCategory: "Electronics",
    title: "Appliances Store",
    kicker: "Smart help for every room",
    description: "Kitchen tools and home electronics for quicker mornings and calmer evenings.",
    banners: [
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/0cba33c922876852.png?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/bb0ce756519035a1.jpg?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/9168b97b16b87f76.png?q=60",
    ],
    heroProducts: [
      { name: "Blenders", image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp", href: "/?q=blender" },
      { name: "Stoves", image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/1.webp", href: "/?q=stove" },
      { name: "Microwave", image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp", href: "/?q=microwave" },
      { name: "Smart audio", image: "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp", href: "/?q=smart speaker" },
    ],
    dealTiles: [
      { title: "Kitchen upgrades", subtitle: "From Rs 999", image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/hand-blender/1.webp", href: "/?q=kitchen" },
      { title: "Daily appliances", subtitle: "Fresh deals", image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp", href: "/?q=appliances" },
      { title: "Smart corners", subtitle: "Voice-ready devices", image: "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp", href: "/?q=echo" },
    ],
    rows: [{ title: "Appliances and Smart Essentials", bgColor: "bg-[#e8f5e9]" }],
  },
  beauty: {
    dbCategory: "Beauty",
    title: "Beauty Store",
    kicker: "Makeup, fragrance, glow",
    description: "Daily essentials and premium fragrances with polished gifting picks.",
    banners: [
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/5cb1302dd22f5443.png?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/5a8ad0623cf46cf1.png?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/3f799f64ec9059f6.png?q=60",
    ],
    heroProducts: [
      { name: "Mascara", image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp", href: "/?q=mascara" },
      { name: "Fragrance", image: "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp", href: "/?q=perfume" },
      { name: "Lipstick", image: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp", href: "/?q=lipstick" },
      { name: "Palette", image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp", href: "/?q=eyeshadow" },
    ],
    dealTiles: [
      { title: "Glam kit", subtitle: "Under Rs 999", image: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp", href: "/?q=beauty" },
      { title: "Perfume shelf", subtitle: "Premium fragrances", image: "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp", href: "/?q=fragrance" },
      { title: "Eye essentials", subtitle: "Buy more, save more", image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp", href: "/?q=makeup" },
    ],
    rows: [{ title: "Beauty, Fragrance and Grooming", bgColor: "bg-white" }],
  },
  home: {
    dbCategory: "Home",
    title: "Home Store",
    kicker: "Rooms with a point of view",
    description: "Furniture, decor, and kitchen helpers for a home that feels finished.",
    banners: [
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/3f799f64ec9059f6.png?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/bb0ce756519035a1.jpg?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/0cba33c922876852.png?q=60",
    ],
    heroProducts: [
      { name: "Sofas", image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp", href: "/?q=sofa" },
      { name: "Lighting", image: "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp", href: "/?q=lamp" },
      { name: "Kitchen", image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp", href: "/?q=kitchen" },
      { name: "Decor", image: "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/1.webp", href: "/?q=decor" },
    ],
    dealTiles: [
      { title: "Living room", subtitle: "Statement seating", image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp", href: "/?q=furniture" },
      { title: "Warm corners", subtitle: "Lamps and decor", image: "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp", href: "/?q=home decor" },
      { title: "Kitchen bench", subtitle: "Tools from Rs 299", image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/spice-rack/1.webp", href: "/?q=kitchen" },
    ],
    rows: [{ title: "Furniture, Decor and Kitchen", bgColor: "bg-white" }],
  },
  "food-and-more": {
    dbCategory: "Food & More",
    title: "Food & More",
    kicker: "Pantry, snacks, daily refills",
    description: "Coffee, honey, fruit, protein, and home staples without the grocery run.",
    banners: [
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/9168b97b16b87f76.png?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/125076aaf37e22ed.png?q=60",
      "https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/df3c0cc56d9fae71.jpg?q=60",
    ],
    heroProducts: [
      { name: "Coffee", image: "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/1.webp", href: "/?q=coffee" },
      { name: "Honey", image: "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp", href: "/?q=honey" },
      { name: "Protein", image: "https://cdn.dummyjson.com/product-images/groceries/protein-powder/1.webp", href: "/?q=protein" },
      { name: "Fruit", image: "https://cdn.dummyjson.com/product-images/groceries/strawberry/1.webp", href: "/?q=fruit" },
    ],
    dealTiles: [
      { title: "Morning shelf", subtitle: "Coffee and spreads", image: "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/1.webp", href: "/?q=coffee" },
      { title: "Fitness pantry", subtitle: "Protein picks", image: "https://cdn.dummyjson.com/product-images/groceries/protein-powder/1.webp", href: "/?q=protein" },
      { title: "Fresh basket", subtitle: "Daily essentials", image: "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp", href: "/?q=groceries" },
    ],
    rows: [{ title: "Grocery Deals and Daily Picks", bgColor: "bg-[#e8f5e9]" }],
  },
};

async function getProducts(category: string) {
  try {
    const res = await fetch(`${API_BASE}/products?category=${encodeURIComponent(category)}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      return await res.json() as Product[];
    }
  } catch (error) {
    console.warn("Backend Fetch failed", error);
  }

  return [];
}

function CategoryShortcuts({ items }: { items: CategoryConfig["heroProducts"] }) {
  return (
    <div className="w-full flex justify-center py-4 px-4">
      <div className="w-full max-w-[1248px] grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <Link key={item.name} href={item.href} className="bg-white border border-[#f0f0f0] rounded-lg p-5 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-[14px] font-bold text-[#212121]">{item.name}</p>
              <span className="text-[12px] text-[#2874f0] font-bold mt-1 inline-block">SHOP NOW</span>
            </div>
            <div className="relative w-[60px] h-[60px] shrink-0">
              <Image src={item.image} alt={item.name} fill className="object-contain" sizes="60px" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function DealTiles({ items }: { items: CategoryConfig["dealTiles"] }) {
  return (
    <div className="w-full flex justify-center py-4 px-4">
      <div className="w-full max-w-[1248px] grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item) => (
          <Link key={item.title} href={item.href} className="bg-white border border-[#f0f0f0] rounded-lg p-5 min-h-[170px] flex items-center justify-between overflow-hidden hover:shadow-md transition-shadow">
            <div className="max-w-[58%]">
              <p className="text-[13px] text-[#388e3c] font-bold mb-2">{item.subtitle}</p>
              <h3 className="text-[22px] leading-tight font-extrabold text-[#212121]">{item.title}</h3>
              <span className="inline-flex mt-5 text-[13px] font-bold text-[#2874f0]">Explore deals</span>
            </div>
            <div className="relative w-[120px] h-[120px] shrink-0">
              <Image src={item.image} alt={item.title} fill className="object-contain" sizes="120px" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const config = categoryConfigs[slug] || categoryConfigs.fashion;
  const fetchedProducts = await getProducts(config.dbCategory);

  return (
    <div className="w-full bg-[#f1f3f6] min-h-screen pb-12">
      <CategoryBar />

      <div className="w-full flex justify-center px-4 pt-5">
        <div className="w-full max-w-[1248px] bg-white rounded-lg border border-[#f0f0f0] p-6 md:p-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-[13px] font-extrabold text-[#2874f0] uppercase tracking-wide mb-2">{config.kicker}</p>
            <h1 className="text-[30px] md:text-[38px] font-extrabold text-[#212121] leading-tight">{config.title}</h1>
            <p className="text-[15px] text-[#717478] font-medium mt-3 max-w-[640px]">{config.description}</p>
          </div>
          <Link href={`/?q=${encodeURIComponent(config.dbCategory)}`} className="bg-[#2874f0] text-white px-6 py-3 rounded-lg font-bold text-[14px] w-max">
            View all products
          </Link>
        </div>
      </div>

      <HeroBanner banners={config.banners} />
      <CategoryShortcuts items={config.heroProducts} />
      <DealTiles items={config.dealTiles} />

      {config.rows.map((row) => {
        const products = row.filter ? fetchedProducts.filter(row.filter) : fetchedProducts;

        if (products.length === 0) return null;

        return (
          <ProductRow
            key={row.title}
            title={row.title}
            products={products}
            bgColor={row.bgColor}
          />
        );
      })}
    </div>
  );
}
