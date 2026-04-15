import prisma from '../config/db.js';

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  city: user.city,
  state: user.state,
  pincode: user.pincode,
  address: user.address,
  phone: user.phone,
  isDefault: user.isDefault,
});

export const getDefaultUser = async (_req, res) => {
  try {
    let user = await prisma.user.findFirst({
      where: { isDefault: true },
    });

    if (!user) {
      user = await prisma.user.create({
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
    }

    return res.json(sanitizeUser(user));
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch default user' });
  }
};

export const login = async (req, res) => {
  const { email, name } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: name || email.split('@')[0],
          email,
        },
      });
    }

    return res.json(sanitizeUser(user));
  } catch (error) {
    return res.status(500).json({ error: 'Login failed' });
  }
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(409).json({ error: 'Email already exists' });
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: password || null,
      },
    });

    return res.status(201).json(sanitizeUser(user));
  } catch (error) {
    return res.status(500).json({ error: 'Registration failed' });
  }
};
