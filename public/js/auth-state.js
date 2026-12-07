// 🔒 NÚCLEO. Guarda o token e o usuário logado no navegador.
//
//   import { isLogged, getUser, hasRole } from '/js/auth-state.js';
//   if (!isLogged()) location.href = '/auth/login.html';
//
// O Módulo 1 chama setSession(token, user) depois do login.
const TOKEN_KEY = 'mb_token';
const USER_KEY = 'mb_user';

export function getToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export function getUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
}

export function isLogged() {
  return Boolean(getToken() && getUser());
}

export function hasRole(role) {
  return getUser()?.role === role;
}

export function setSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event('auth:changed'));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event('auth:changed'));
}
