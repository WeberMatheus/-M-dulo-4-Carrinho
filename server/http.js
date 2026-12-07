// 🔒 NÚCLEO. Padrão de resposta da API (ver ARCHITECTURE.md, seção 4).
// Sucesso: { data: ... }   |   Erro: { error: { message: "..." } }

export const ok = (res, data, status = 200) => res.status(status).json({ data });

export const fail = (res, status, message) =>
  res.status(status).json({ error: { message } });
