import prisma from '../config/db.js';

export const getProducts = async (req, res) => {
  const { q, category, minPrice, maxPrice, fassured } = req.query;
  
  // Synonym mapping
  let searchQuery = String(q || "");
  const synonyms = {
    'shoes': 'sneakers',
    'shoe': 'sneaker',
    'footwear': 'sneakers',
    'mobile': 'smartphone',
    'phone': 'smartphone',
  };

  // If a synonym exists for the exact word, we can search for both
  const searchTerms = [searchQuery];
  if (synonyms[searchQuery.toLowerCase()]) {
    searchTerms.push(synonyms[searchQuery.toLowerCase()]);
  }

  try {
    const products = await prisma.product.findMany({
      where: {
        AND: [
          category ? { category: { equals: String(category), mode: 'insensitive' } } : {},
          minPrice ? { price: { gte: parseInt(String(minPrice)) } } : {},
          maxPrice ? { price: { lte: parseInt(String(maxPrice)) } } : {},
          fassured === 'true' ? { ratings: { gte: 4.0 } } : {},
          q ? {
            OR: searchTerms.map(term => ([
              { title: { contains: term, mode: 'insensitive' } },
              { category: { contains: term, mode: 'insensitive' } },
              { description: { contains: term, mode: 'insensitive' } },
            ])).flat()
          } : {}
        ]
      }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) }
    });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};
