import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

type SeedProduct = {
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  stock: number;
  category: string;
  images: string[];
  ratings: number;
  reviews: number;
  highlights: string[];
};

const products: SeedProduct[] = [
  {
    title: 'Apple iPhone 15 (Blue, 128 GB)',
    category: 'Mobiles',
    price: 58999,
    originalPrice: 79900,
    discount: 26,
    stock: 42,
    ratings: 4.6,
    reviews: 148932,
    images: [
      'https://rukminim1.flixcart.com/image/832/832/xif0q/mobile/k/l/l/-original-imagtc5fz9spysyk.jpeg?q=70&crop=false',
      'https://rukminim1.flixcart.com/image/832/832/xif0q/mobile/u/m/3/-original-imagtc5ffhbausfy.jpeg?q=70&crop=false',
      'https://rukminim1.flixcart.com/image/832/832/xif0q/mobile/a/v/k/-original-imagtc5fx9jzazdy.jpeg?q=70&crop=false',
    ],
    highlights: [
      '128 GB ROM',
      '15.49 cm (6.1 inch) Super Retina XDR Display',
      '48MP + 12MP | 12MP Front Camera',
      'A16 Bionic Chip, 6 Core Processor',
    ],
    description:
      'A dependable flagship iPhone with Dynamic Island, an advanced dual-camera system, USB-C, and all-day battery life.',
  },
  {
    title: 'Samsung Galaxy S24 Exynos 5G (Amber Yellow, 128 GB)',
    category: 'Mobiles',
    price: 49999,
    originalPrice: 74999,
    discount: 33,
    stock: 36,
    ratings: 4.5,
    reviews: 32584,
    images: [
      '/images/samsung.png',
      'https://rukminim1.flixcart.com/image/480/640/xif0q/mobile/a/9/f/-original-imahfvuazkfadhr4.jpeg?q=90',
      'https://rukminim1.flixcart.com/image/480/640/xif0q/mobile/t/f/q/-original-imahfvuahbmttxgu.jpeg?q=90',
    ],
    highlights: [
      '8 GB RAM | 128 GB ROM',
      '15.75 cm (6.2 inch) Dynamic AMOLED 2X Display',
      '50MP + 10MP + 12MP | 12MP Front Camera',
      'Exynos 2400 Processor',
    ],
    description:
      'Compact premium Android phone with Galaxy AI features, a bright AMOLED display, strong cameras, and long software support.',
  },
  {
    title: 'vivo T4 Lite 5G (Titanium Gold, 256 GB)',
    category: 'Mobiles',
    price: 13499,
    originalPrice: 18999,
    discount: 28,
    stock: 71,
    ratings: 4.3,
    reviews: 18421,
    images: [
      'https://rukminim1.flixcart.com/image/704/844/xif0q/mobile/t/1/v/-original-imahfmzgs7uhduwe.jpeg?q=90&crop=false',
      'https://rukminim1.flixcart.com/image/704/844/xif0q/mobile/k/t/u/-original-imahfmzfb2qw2pab.jpeg?q=90&crop=false',
      'https://rukminim1.flixcart.com/image/704/844/xif0q/mobile/w/g/4/-original-imahfmzfwabshtvr.jpeg?q=90&crop=false',
    ],
    highlights: [
      '8 GB RAM | 256 GB ROM',
      '17.07 cm (6.72 inch) Full HD+ Display',
      '50MP Rear Camera | 8MP Front Camera',
      '5000 mAh Battery with charger in the box',
    ],
    description:
      'A value 5G phone tuned for storage, battery life, everyday photography, and smooth day-to-day app use.',
  },
  {
    title: 'Apple iPhone 15 Pro Max (Black Titanium, 256 GB)',
    category: 'Mobiles',
    price: 139900,
    originalPrice: 159900,
    discount: 12,
    stock: 18,
    ratings: 4.8,
    reviews: 23148,
    images: [
      '/images/iphone.png',
      'https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/k/l/l/-original-imagtc5fz9spysyk.jpeg',
    ],
    highlights: [
      '256 GB ROM',
      '17.02 cm (6.7 inch) Super Retina XDR Display',
      '48MP + 12MP + 12MP | 12MP Front Camera',
      'A17 Pro Chip with 6 Core Processor',
    ],
    description:
      'A titanium iPhone built for flagship performance, pro-grade video, high-end gaming, and excellent battery life.',
  },
  {
    title: 'Samsung Galaxy Book4 Metal Intel Core i3 13th Gen',
    category: 'Electronics',
    price: 38990,
    originalPrice: 57990,
    discount: 32,
    stock: 24,
    ratings: 4.2,
    reviews: 5267,
    images: [
      'https://rukminim1.flixcart.com/image/480/640/xif0q/computer/o/z/v/-original-imahg53xrjdghd5b.jpeg?q=90',
      'https://rukminim1.flixcart.com/image/480/640/xif0q/computer/e/6/o/-original-imahg53xug6bygn6.jpeg?q=90',
    ],
    highlights: [
      'Intel Core i3 13th Gen 1315U',
      '8 GB LPDDR4x RAM | 512 GB SSD',
      'Windows 11 Home',
      '39.62 cm (15.6 inch) Full HD Display',
    ],
    description:
      'A slim everyday laptop for students, office work, browsing, documents, and streaming with fast SSD storage.',
  },
  {
    title: 'ASUS ROG Strix G15 Ryzen 7 Gaming Laptop',
    category: 'Electronics',
    price: 99016,
    originalPrice: 121999,
    discount: 18,
    stock: 12,
    ratings: 4.4,
    reviews: 2189,
    images: ['/images/asus.png'],
    highlights: [
      'AMD Ryzen 7 Octa Core Processor',
      '16 GB DDR5 RAM | 512 GB SSD',
      'Windows 11 Home',
      'Dedicated graphics for gaming and creator workloads',
    ],
    description:
      'A performance laptop for gaming, coding, editing, and multitasking with plenty of memory and SSD storage.',
  },
  {
    title: 'SONY WH-1000XM5 Bluetooth Headset',
    category: 'Electronics',
    price: 26990,
    originalPrice: 34990,
    discount: 22,
    stock: 33,
    ratings: 4.5,
    reviews: 42009,
    images: [
      '/images/sony.png',
      'https://rukminim1.flixcart.com/image/612/612/xif0q/headphone/v/6/6/wh-1000xm5-sony-original-imaghf3yghzydgbn.jpeg',
    ],
    highlights: [
      'With Mic: Yes',
      'Bluetooth version: 5.2',
      'Up to 30 hours battery life',
      'Active Noise Cancellation',
    ],
    description:
      'Premium over-ear headphones with class-leading noise cancellation, clean sound, quick charging, and long-wear comfort.',
  },
  {
    title: 'boAt Airdopes 161 TWS Earbuds (Thunder Blue)',
    category: 'Electronics',
    price: 1099,
    originalPrice: 2490,
    discount: 55,
    stock: 108,
    ratings: 4.1,
    reviews: 186442,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/headphone/p/v/s/-original-imagz6vgnjgzkhhy.jpeg?q=70',
    ],
    highlights: [
      'True Wireless Earbuds',
      'Up to 40 hours total playback',
      'ENx technology for clearer calls',
      'ASAP Charge support',
    ],
    description:
      'Budget-friendly TWS earbuds for commuting, calls, music, and video streaming with fast charging support.',
  },
  {
    title: 'HIGHLANDER Men Straight Fit Mid Rise Light Blue Jeans',
    category: 'Fashion',
    price: 468,
    originalPrice: 1499,
    discount: 68,
    stock: 92,
    ratings: 4.0,
    reviews: 31976,
    images: [
      'https://rukminim1.flixcart.com/image/1200/1200/xif0q/jean/v/3/3/38-phjn000319-highlander-original-imah4z9rbyf7qgaw.jpeg',
      'https://rukminim1.flixcart.com/image/1200/1200/xif0q/jean/0/u/z/38-phjn000319-highlander-original-imah4z9rzy6btgbj.jpeg',
      'https://rukminim1.flixcart.com/image/1200/1200/xif0q/jean/p/s/p/38-phjn000319-highlander-original-imah4z9r4p2mhfvb.jpeg',
    ],
    highlights: [
      'Fit: Straight',
      'Fabric: Cotton Blend',
      'Mid Rise Jeans',
      'Clean light blue wash',
    ],
    description:
      'A versatile pair of straight-fit jeans that works with casual shirts, sneakers, and everyday weekend wear.',
  },
  {
    title: 'PUMA Future Rider Trainers For Men',
    category: 'Fashion',
    price: 3499,
    originalPrice: 6999,
    discount: 50,
    stock: 57,
    ratings: 4.2,
    reviews: 8734,
    images: ['/images/puma.png'],
    highlights: [
      'Casual sneakers',
      'Textile and synthetic upper',
      'Cushioned footbed',
      'Rubber outsole for grip',
    ],
    description:
      'Retro-inspired sneakers with a lightweight feel, comfortable cushioning, and easy styling for daily wear.',
  },
  {
    title: 'Roadster Men Solid Round Neck Cotton T-Shirt',
    category: 'Fashion',
    price: 399,
    originalPrice: 999,
    discount: 60,
    stock: 140,
    ratings: 4.1,
    reviews: 48216,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/t-shirt/x/d/j/m-askporgfj72689-new-allen-solly-original-imahfw7gveq9grmq.jpeg?q=70',
    ],
    highlights: [
      'Pure cotton fabric',
      'Regular fit',
      'Round neck',
      'Machine washable',
    ],
    description:
      'A comfortable cotton T-shirt for everyday casual outfits, layering, college, travel, and relaxed weekends.',
  },
  {
    title: 'Libas Women Printed Kurta Pant Dupatta Set',
    category: 'Fashion',
    price: 1299,
    originalPrice: 3999,
    discount: 67,
    stock: 64,
    ratings: 4.3,
    reviews: 27912,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/ethnic-set/r/q/u/m-33435o-blue-libas-original-imagp6fhfg9huxzh.jpeg?q=70',
    ],
    highlights: [
      'Kurta, pant and dupatta set',
      'Viscose rayon fabric',
      'Printed pattern',
      'Regular fit',
    ],
    description:
      'A coordinated ethnic set that works for office days, small functions, festivals, and easy semi-formal dressing.',
  },
  {
    title: "L'Oreal Paris Hyaluron Moisture Shampoo, Conditioner and Serum Combo",
    category: 'Beauty',
    price: 801,
    originalPrice: 959,
    discount: 16,
    stock: 88,
    ratings: 4.1,
    reviews: 1324,
    images: [
      'https://rukminim1.flixcart.com/image/1200/1200/xif0q/combo-kit/i/h/m/-original-imahezbhbktggwzz.jpeg',
      'https://rukminim1.flixcart.com/image/1200/1200/xif0q/combo-kit/t/l/q/-original-imahdgygmfmmhhxs.jpeg',
      'https://rukminim1.flixcart.com/image/1200/1200/xif0q/combo-kit/p/f/k/-original-imahdgygpspfmr7n.jpeg',
    ],
    highlights: [
      'Shampoo, conditioner and serum combo',
      'For men and women',
      'Suitable for all hair types',
      'Hydrating hyaluron moisture care',
    ],
    description:
      'A complete haircare routine built around hydration, smoother lengths, easier detangling, and a fresh scent.',
  },
  {
    title: 'Lakme Eyeconic Kajal Twin Pack',
    category: 'Beauty',
    price: 299,
    originalPrice: 420,
    discount: 28,
    stock: 156,
    ratings: 4.4,
    reviews: 62109,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/kajal/v/a/h/0-7-eyeconic-kajal-twin-pack-lakme-original-imahf2rvz8vhmxwa.jpeg?q=70',
    ],
    highlights: [
      'Smudge-proof kajal',
      'Deep black finish',
      'Twin pack',
      'Suitable for daily use',
    ],
    description:
      'An everyday kajal twin pack with intense colour payoff, smooth application, and long-wear convenience.',
  },
  {
    title: 'Maybelline New York Sensational Liquid Matte Lipstick',
    category: 'Beauty',
    price: 249,
    originalPrice: 399,
    discount: 37,
    stock: 133,
    ratings: 4.2,
    reviews: 48201,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/lipstick/u/n/x/7-sensational-liquid-matte-maybelline-new-york-original-imagz3zjbfbb7nme.jpeg?q=70',
    ],
    highlights: [
      'Liquid matte lipstick',
      'Lightweight feel',
      'Highly pigmented colour',
      'Travel-friendly tube',
    ],
    description:
      'A smooth liquid lipstick for daily wear, party looks, quick touch-ups, and a soft matte finish.',
  },
  {
    title: 'Wakefit Dual Comfort Reversible Foam Mattress',
    category: 'Home',
    price: 7598,
    originalPrice: 13799,
    discount: 44,
    stock: 21,
    ratings: 4.3,
    reviews: 15487,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/bed-mattress/6/i/n/normal-top-king-4-78-72-dual-comfort-mattress-wakefit-original-imahf7fyqpzqzjh7.jpeg?q=70',
    ],
    highlights: [
      'King size foam mattress',
      'Reversible hard and soft sides',
      'High Resilience foam',
      'Removable outer cover',
    ],
    description:
      'A reversible mattress for users who want the option of firmer support on one side and softer comfort on the other.',
  },
  {
    title: 'Rabhnoor Velvet 3 Seater Sofa Cover (Maroon)',
    category: 'Home',
    price: 426,
    originalPrice: 999,
    discount: 57,
    stock: 73,
    ratings: 3.9,
    reviews: 2116,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/slipcover/n/s/x/3-seater-sofa-cover-rabhnoor-original-imahf6r4qfgdzfdg.jpeg?q=70',
    ],
    highlights: [
      'Velvet and silk finish',
      'Plain maroon cover',
      'Designed for 3 seater sofas',
      'Easy living room refresh',
    ],
    description:
      'A simple sofa cover for protecting upholstery and refreshing the look of a living room without buying new furniture.',
  },
  {
    title: 'Philips HL7756/00 750 W Mixer Grinder',
    category: 'Home',
    price: 3399,
    originalPrice: 5495,
    discount: 38,
    stock: 47,
    ratings: 4.3,
    reviews: 91286,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/mixer-grinder-juicer/7/v/a/-original-imahf6h5zk5wfgyr.jpeg?q=70',
    ],
    highlights: [
      '750 W motor',
      '3 stainless steel jars',
      'Suitable for wet and dry grinding',
      'Advanced air ventilation',
    ],
    description:
      'A powerful mixer grinder for Indian kitchens, built for chutneys, masalas, batter prep, and daily grinding tasks.',
  },
  {
    title: 'Whirlpool 8.5 kg 5 Star Semi Automatic Top Load Washing Machine',
    category: 'Appliances',
    price: 11990,
    originalPrice: 16950,
    discount: 29,
    stock: 19,
    ratings: 4.2,
    reviews: 7041,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/washing-machine-new/y/o/8/-original-imahf3zjy2n3rfzu.jpeg?q=70',
    ],
    highlights: [
      'Semi automatic top load',
      '8.5 kg capacity',
      '5 Star energy rating',
      'Auto restart and lint filter',
    ],
    description:
      'A family-sized semi-automatic washing machine with useful daily features, lower water use, and solid wash capacity.',
  },
  {
    title: 'Samsung 236 L 3 Star Convertible Double Door Refrigerator',
    category: 'Appliances',
    price: 25990,
    originalPrice: 37990,
    discount: 31,
    stock: 14,
    ratings: 4.4,
    reviews: 12841,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/refrigerator-new/i/m/h/-original-imahf8gzchjshpzc.jpeg?q=70',
    ],
    highlights: [
      '236 L capacity',
      'Double door refrigerator',
      'Digital inverter compressor',
      'Convertible freezer modes',
    ],
    description:
      'A practical double-door refrigerator for small families with convertible storage and inverter cooling efficiency.',
  },
  {
    title: 'LG 1.5 Ton 5 Star Dual Inverter Split AC',
    category: 'Appliances',
    price: 41990,
    originalPrice: 68990,
    discount: 39,
    stock: 11,
    ratings: 4.3,
    reviews: 17809,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/air-conditioner-new/e/p/h/-original-imagz6vghhwgmfpy.jpeg?q=70',
    ],
    highlights: [
      '1.5 Ton capacity',
      '5 Star BEE rating',
      'Dual inverter compressor',
      'Copper condenser coil',
    ],
    description:
      'An efficient split AC for bedrooms and medium rooms, with inverter cooling, low noise, and copper condenser durability.',
  },
  {
    title: 'Fortune Sunlite Refined Sunflower Oil Pouch (800 g)',
    category: 'Food & More',
    price: 195,
    originalPrice: 240,
    discount: 18,
    stock: 220,
    ratings: 4.1,
    reviews: 1270,
    images: [
      'https://rukminim1.flixcart.com/image/480/640/xif0q/edible-oil/c/w/n/-original-imahbwhr6gwhenju.jpeg?q=90',
    ],
    highlights: [
      'Refined sunflower oil',
      'Light and neutral taste',
      'Suitable for daily cooking',
      'Pouch pack',
    ],
    description:
      'A pantry staple for everyday Indian cooking, frying, sauteing, and recipes where a neutral cooking oil works best.',
  },
  {
    title: 'Aashirvaad Superior MP Atta (10 kg)',
    category: 'Food & More',
    price: 449,
    originalPrice: 560,
    discount: 19,
    stock: 180,
    ratings: 4.4,
    reviews: 112483,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/flour/d/b/r/-original-imahf6zhz5vws6bg.jpeg?q=70',
    ],
    highlights: [
      'Whole wheat atta',
      '10 kg family pack',
      'Suitable for soft rotis',
      'No added maida',
    ],
    description:
      'A family-size atta pack for rotis, parathas, pooris, and regular home cooking with consistent texture.',
  },
  {
    title: 'NESCAFE Classic Instant Coffee (200 g)',
    category: 'Food & More',
    price: 589,
    originalPrice: 690,
    discount: 14,
    stock: 95,
    ratings: 4.5,
    reviews: 78342,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/coffee/x/u/w/-original-imahfdvgtnrqzyzt.jpeg?q=70',
    ],
    highlights: [
      'Instant coffee powder',
      'Rich aroma',
      '200 g glass jar',
      'Makes hot or cold coffee',
    ],
    description:
      'A familiar instant coffee jar for quick morning cups, cold coffee, desserts, and office pantry refills.',
  },
  {
    title: 'Tata Tea Premium Desh Ki Chai (1 kg)',
    category: 'Food & More',
    price: 499,
    originalPrice: 620,
    discount: 19,
    stock: 130,
    ratings: 4.4,
    reviews: 64290,
    images: [
      'https://rukminim1.flixcart.com/image/612/612/xif0q/tea/z/n/r/-original-imahf8q3z4ftgqup.jpeg?q=70',
    ],
    highlights: [
      'Assam tea blend',
      '1 kg pack',
      'Strong taste and aroma',
      'Ideal for milk tea',
    ],
    description:
      'A daily tea blend for strong Indian chai with milk, spices, and consistent flavour across the pack.',
  },
];

async function main() {
  console.log('Clearing existing catalog...');
  await prisma.wishlistItem.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.user.deleteMany();
  await prisma.product.deleteMany();

  console.log(`Seeding ${products.length} products...`);
  await prisma.product.createMany({
    data: products,
  });

  const defaultUser = await prisma.user.create({
    data: {
      name: 'Sehajveer',
      email: 'sehaj@example.com',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      address: '110, Connaught Place',
      phone: '9876543210',
      isDefault: true,
    },
  });

  const seededProducts = await prisma.product.findMany({
    orderBy: { id: 'asc' },
    take: 6,
  });

  if (seededProducts.length >= 4) {
    await prisma.order.create({
      data: {
        orderCode: 'OD240100001',
        userId: defaultUser.id,
        total: seededProducts[0].price + seededProducts[1].price,
        status: 'DELIVERED',
        paymentMethod: 'UPI',
        paymentStatus: 'PAID',
        transactionId: 'TXN-DEMO-10001',
        name: defaultUser.name,
        address: defaultUser.address || '110, Connaught Place',
        city: defaultUser.city || 'Delhi',
        zip: defaultUser.pincode || '110001',
        deliveryBy: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        items: {
          create: [
            { productId: seededProducts[0].id, quantity: 1, price: seededProducts[0].price },
            { productId: seededProducts[1].id, quantity: 1, price: seededProducts[1].price },
          ],
        },
      },
    });

    await prisma.wishlistItem.createMany({
      data: [
        { userId: defaultUser.id, productId: seededProducts[2].id },
        { userId: defaultUser.id, productId: seededProducts[3].id },
      ],
      skipDuplicates: true,
    });
  }

  console.log('Product catalog and demo user data seeded.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
