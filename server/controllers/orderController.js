import prisma from '../config/db.js';

const buildOrderCode = () => `OD${Date.now()}`;
const buildTransactionId = () => `TXN${Date.now()}`;

export const getOrdersByUser = async (req, res) => {
  const userId = Number(req.query.userId);
  if (Number.isNaN(userId)) {
    return res.status(400).json({ error: 'userId is required' });
  }

  try {
    const orders = await prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    const response = orders.map((order) => ({
      id: order.id,
      orderCode: order.orderCode,
      total: order.total,
      status: order.status,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      transactionId: order.transactionId,
      createdAt: order.createdAt,
      deliveryBy: order.deliveryBy,
      items: order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        title: item.product.title,
        image: item.product.images[0],
        quantity: item.quantity,
        price: item.price,
      })),
    }));

    return res.json(response);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const getOrderByCode = async (req, res) => {
  const { code } = req.params;

  try {
    const order = await prisma.order.findUnique({
      where: { orderCode: code },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    return res.json({
      id: order.id,
      orderCode: order.orderCode,
      total: order.total,
      status: order.status,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      transactionId: order.transactionId,
      createdAt: order.createdAt,
      deliveryBy: order.deliveryBy,
      name: order.name,
      address: order.address,
      city: order.city,
      zip: order.zip,
      items: order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        title: item.product.title,
        image: item.product.images[0],
        quantity: item.quantity,
        price: item.price,
      })),
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch order details' });
  }
};

export const checkoutOrder = async (req, res) => {
  const { userId, items, address, paymentMethod, paymentDetails } = req.body;
  const parsedUserId = Number(userId);

  if (Number.isNaN(parsedUserId)) {
    return res.status(400).json({ error: 'Valid userId is required' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'At least one cart item is required' });
  }

  if (!address?.name || !address?.address || !address?.city || !address?.pincode) {
    return res.status(400).json({ error: 'Incomplete shipping address' });
  }

  const allowedMethods = ['COD', 'UPI', 'CARD'];
  if (!allowedMethods.includes(paymentMethod)) {
    return res.status(400).json({ error: 'Invalid payment method' });
  }

  if (paymentMethod === 'UPI' && !paymentDetails?.upiId) {
    return res.status(400).json({ error: 'UPI id is required' });
  }

  if (paymentMethod === 'CARD' && (!paymentDetails?.cardNumber || !paymentDetails?.expiry || !paymentDetails?.cvv)) {
    return res.status(400).json({ error: 'Card details are required' });
  }

  try {
    let user = await prisma.user.findUnique({
      where: { id: parsedUserId },
    });

    // If user not found (stale session/localstorage), fallback to default user
    if (!user) {
      user = await prisma.user.findFirst({
        where: { isDefault: true },
      });
    }

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const finalUserId = user.id;

    const productIds = items.map((item) => Number(item.productId));
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    const productMap = new Map(products.map((product) => [product.id, product]));
    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const productId = Number(item.productId);
      const quantity = Number(item.quantity || 1);
      if (Number.isNaN(productId) || Number.isNaN(quantity) || quantity < 1) {
        return res.status(400).json({ error: 'Invalid cart item' });
      }

      const product = productMap.get(productId);
      if (!product) {
        return res.status(404).json({ error: `Product ${productId} not found` });
      }

      total += product.price * quantity;
      orderItems.push({
        productId,
        quantity,
        price: product.price,
      });
    }

    const order = await prisma.order.create({
      data: {
        orderCode: buildOrderCode(),
        userId: finalUserId,
        total,
        status: 'CONFIRMED',
        paymentMethod,
        paymentStatus: 'PAID',
        transactionId: buildTransactionId(),
        name: address.name,
        address: address.address,
        city: address.city,
        zip: address.pincode,
        deliveryBy: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        items: {
          create: orderItems,
        },
      },
      include: { items: true },
    });

    return res.status(201).json({
      orderCode: order.orderCode,
      transactionId: order.transactionId,
      total: order.total,
      status: order.status,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Checkout failed' });
  }
};
