import { createJSONStorage, type StateStorage } from 'zustand/middleware';

/**
 * Слой хранения данных.
 * Сейчас всё лежит в localStorage браузера в разрезе пользователя:
 *   fec:<userId>:<storeName>
 * TODO(backend): заменить на API-клиент (REST/GraphQL). Сторы обращаются к хранилищу
 * только через userStorage(), поэтому замена затронет в основном этот файл.
 */
const PREFIX = 'fec';
export const CURRENT_USER_KEY = `${PREFIX}:current-user`;
export const DEFAULT_USER_ID = 'demo-user';

/** TODO(auth): брать id из сессии после авторизации */
export function getCurrentUserId(): string {
  try {
    return localStorage.getItem(CURRENT_USER_KEY) ?? DEFAULT_USER_ID;
  } catch {
    return DEFAULT_USER_ID;
  }
}

const scopedKey = (name: string) => `${PREFIX}:${getCurrentUserId()}:${name}`;

const userScopedStorage: StateStorage = {
  getItem: (name) => localStorage.getItem(scopedKey(name)),
  setItem: (name, value) => localStorage.setItem(scopedKey(name), value),
  removeItem: (name) => localStorage.removeItem(scopedKey(name)),
};

/** JSON-хранилище для zustand/persist, привязанное к текущему пользователю */
export function userStorage<S>() {
  return createJSONStorage<S>(() => userScopedStorage);
}

export const uid = (prefix = 'id') =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

export const nowIso = () => new Date().toISOString();
