// MÓDULO DE EXEMPLO: copie este padrão para o seu módulo.
// Este módulo existe só para mostrar o caminho completo (banco -> API -> tela).
// O instrutor remove a pasta `exemplo` quando os módulos reais estiverem prontos.
import { Router } from 'express';
import db from '../../db.js';
import { ok, fail } from '../../http.js';
import { requireAuth } from '../../middleware/auth.js';

const router = Router();

// GET /api/exemplo/produtos?limit=8  (rota pública)
router.get('/exemplo/produtos', (req, res) => {
  const limit = Number(req.query.limit) || 8;
  if (limit < 1 || limit > 50) return fail(res, 400, 'limit deve estar entre 1 e 50.');

  const rows = db
    .prepare(
      `SELECT p.id, p.name, p.price_cents, p.image_url, p.category, p.stock,
              u.name AS seller_name
         FROM products p
         JOIN users u ON u.id = p.seller_id
        ORDER BY p.id
        LIMIT ?`
    )
    .all(limit);

  ok(res, rows);
});

// GET /api/exemplo/eu  (rota protegida: precisa de login)
router.get('/exemplo/eu', requireAuth, (req, res) => {
  ok(res, req.user);
});

export default router;
