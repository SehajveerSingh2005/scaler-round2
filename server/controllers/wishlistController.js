import prisma from '../config/db.js';

const toWishlistResponse = (items) =>
  items.map((item) => ({
    id: item.id,
    productId: item.productId,
    createdAt: item.createdAt,
    product: item.product,
  }));

export const getWishlistByUser = async (req, res) => {
  const userId = Number(req.params.userId);
  if (Number.isNaN(userId)) {
    return res.status(400).json({ error: 'Invalid user id' });
  }

  try {
    const wishlist = await prisma.wishlistItem.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { product: true },
    });

    return res.json(toWishlistResponse(wishlist));
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
};

export const toggleWishlistItem = async (req, res) => {
  const userId = Number(req.body.userId);
  const productId = Number(req.body.productId);

  if (Number.isNaN(userId) || Number.isNaN(productId)) {
    return res.status(400).json({ error: 'Invalid user or product id' });
  }

  try {
    const existing = await prisma.wishlistItem.findUnique({
      where: { userId_productId: { userId, productId } },
    });

    if (existing) {
      await prisma.wishlistItem.delete({
        where: { id: existing.id },
      });

      return res.json({ status: 'removed', productId });
    }

    await prisma.wishlistItem.create({
      data: { userId, productId },
    });

    return res.status(201).json({ status: 'added', productId });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update wishlist' });
  }
};

export const removeWishlistItem = async (req, res) => {
  const userId = Number(req.params.userId);
  const productId = Number(req.params.productId);

  if (Number.isNaN(userId) || Number.isNaN(productId)) {
    return res.status(400).json({ error: 'Invalid user or product id' });
  }

  try {
    await prisma.wishlistItem.delete({
      where: { userId_productId: { userId, productId } },
    });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Failed to remove wishlist item' });
  }
};
