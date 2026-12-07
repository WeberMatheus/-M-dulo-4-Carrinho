// 🔒 NÚCLEO. Helper de fetch: já envia o token e trata erros no padrão da API.
//
//   import { api } from '/js/api.js';
//
//   const { data } = await api.get('/products?category=padaria');
//   await api.post('/cart', { product_id: 3, quantity: 1 });
//   await api.put('/cart/3', { quantity: 2 });
//   await api.delete('/cart/3');
//
// Em caso de erro, lança ApiError com `message` legível e `status` HTTP.
import { getToken, clearSession } from './auth-state.js';

const BASE = '/api';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(method, path, body) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Não foi possível conectar ao servidor.', 0);
  }

  let json = null;
  try { json = await res.json(); } catch { /* resposta sem corpo */ }

  if (!res.ok) {
    if (res.status === 401 && token) clearSession(); // token expirado ou inválido
    throw new ApiError(json?.error?.message || `Erro ${res.status}`, res.status);
  }
  return json;
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body = {}) => request('POST', path, body),
  put: (path, body = {}) => request('PUT', path, body),
  delete: (path) => request('DELETE', path),
};
