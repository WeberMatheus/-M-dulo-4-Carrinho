// 🔒 NÚCLEO. Autenticação por JWT.
//
// Uso nas rotas do seu módulo:
//   router.get('/cart', requireAuth, (req, res) => { ... req.user.id ... });
//   router.post('/seller/products', ...requireRole('lojista'), (req, res) => { ... });
//
// Depois do middleware, `req.user` tem: { id, name, role }
import jwt from 'jsonwebtoken';
import { fail } from '../http.js';

const secret = () => process.env.JWT_SECRET || 'segredo-de-desenvolvimento';

export function signToken(user) {
  return jwt.sign({ id: user.id, name: user.name, role: user.role }, secret(), { expiresIn: '7d' });
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [type, token] = header.split(' ');
  if (type !== 'Bearer' || !token) return fail(res, 401, 'Faça login para continuar.');
  try {
    const { id, name, role } = jwt.verify(token, secret());
    req.user = { id, name, role };
    next();
  } catch {
    fail(res, 401, 'Sua sessão expirou. Entre novamente.');
  }
}

// Retorna uma lista de middlewares: use com spread (...requireRole('lojista'))
export function requireRole(role) {
  return [
    requireAuth,
    (req, res, next) =>
      req.user.role === role ? next() : fail(res, 403, 'Você não tem permissão para isso.'),
  ];
}
