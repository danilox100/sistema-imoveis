import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default {
  async createImobi(req, res) {
    try {
      const { id, tipo, endereco, cidade, uf, valor, descricao } = req.body;

      const thumb = req.file.filename;

      const userId = Number(id);

      if (!Number.isInteger(userId) || userId <= 0 || !valor) {
        return res.status(400).json({
          error: 'ID do usuário ou valor inválido',
        });
      }

      const user = await prisma.user.findUnique({
        where: {
          id: userId,
        },
      });

      if (!user) {
        return res.status(404).json({
          error: 'Usuário não encontrado',
        });
      }

      const imobi = await prisma.imobi.create({
        data: {
          tipo,
          endereco,
          cidade,
          uf,
          valor: String(valor),
          descricao,
          thumb: thumb?.filename,
          userId: user.id,
        },
      });

      return res.status(201).json(imobi);
    } catch (error) {
      console.error('Erro ao cadastrar imóvel:', error);

      return res.status(500).json({
        error: 'Erro interno do servidor',
        details: error.message,
      });
    }
  },

  async findAllImobi(req, res) {
    try {
      const imobi = await prisma.imobi.findMany();

      return res.status(200).json(imobi);
    } catch (error) {
      console.error('Erro ao listar imóveis:', error);

      return res.status(500).json({
        error: 'Erro interno do servidor',
      });
    }
  },

  async findImobi(req, res) {
    try {
      const { id } = req.params;

      const imobi = await prisma.imobi.findUnique({
        where: {
          id: Number(id),
        },
      });

      if (!imobi) {
        return res.status(404).json({
          error: 'Imóvel não encontrado',
        });
      }

      return res.status(200).json(imobi);
    } catch (error) {
      console.error('Erro ao buscar imóvel:', error);

      return res.status(500).json({
        error: 'Erro interno do servidor',
      });
    }
  },
};
