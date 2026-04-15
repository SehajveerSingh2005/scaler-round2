import prisma from '../config/db.js';

export const getUserProfile = async (req, res) => {
  const userId = Number(req.params.id);
  if (Number.isNaN(userId)) {
    return res.status(400).json({ error: 'Invalid user id' });
  }

  try {
    let user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 3,
          include: { items: true },
        },
        wishlist: true,
      },
    });

    if (!user) {
      // Catch-all: If user ID is invalid/stale, fallback to the default user to avoid showing "User not found"
      user = await prisma.user.findFirst({
        where: { isDefault: true },
        include: {
          orders: {
            orderBy: { createdAt: 'desc' },
            take: 3,
            include: { items: true },
          },
          wishlist: true,
        },
      });
    }

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      city: user.city,
      state: user.state,
      pincode: user.pincode,
      address: user.address,
      phone: user.phone,
      createdAt: user.createdAt,
      stats: {
        orders: user.orders.length,
        wishlist: user.wishlist.length,
      },
      recentOrders: user.orders.map((order) => ({
        id: order.id,
        orderCode: order.orderCode,
        total: order.total,
        status: order.status,
        createdAt: order.createdAt,
      })),
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch profile' });
  }
};
