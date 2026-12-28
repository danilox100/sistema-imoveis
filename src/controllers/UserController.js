import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export default {
  async createUser(req, res) {
    const { name, email, password } = req.body;

    try {
      const existingUser = await prisma.user.findUnique({
        where: {
          email,
        },
      });

      if (existingUser) {
        return res.status(409).json({
          error: 'Usuário já existe',
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

      const { password: _, ...userWithoutPassword } = user;

      return res.status(201).json(userWithoutPassword);
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Erro interno do servidor',
      });
    }
  },

  async findAllUsers(req, res) {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
        },
      });

      return res.json(users);
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Erro interno do servidor',
      });
    }
  },
};
