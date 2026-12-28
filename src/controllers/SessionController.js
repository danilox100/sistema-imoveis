import { PrismaClient } from '@prisma/client';
import { compare } from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export default {
  async createSession(req, res) {
    try {
      const { email, password } = req.body;

      const user = await prisma.user.findUnique({
        where: {
          email,
        },
      });

      if (!user) {
        return res.status(401).json({
          error: 'Usuário ou senha incorretos',
        });
      }

      const checkPassword = await compare(password, user.password);

      if (!checkPassword) {
        return res.status(401).json({
          error: 'Usuário ou senha incorretos',
        });
      }

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
        expiresIn: '1d',
      });

      const { password: _, ...userWithoutPassword } = user;

      return res.json({
        user: userWithoutPassword,
        token,
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Erro interno do servidor',
      });
    }
  },
};
