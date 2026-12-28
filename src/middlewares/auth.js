import jwt from 'jsonwebtoken';

export default function auth(req, res, next) {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }

  const token = authorization.replace('Bearer ', '').trim();

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    const { id } = data;

    req.userId = id;
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
}
