export type UserRole = 'dispatcher' | 'logist' | 'admin';
export type Theme = 'light' | 'dark';
export type Plan = 'free' | 'pro';

export interface User {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: UserRole;
  avatarColor: string;
  /** TODO(backend): ссылка на загруженное фото */
  avatarUrl?: string;
  theme: Theme;
  plan: Plan;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  dispatcher: 'Диспетчер',
  logist: 'Логист',
  admin: 'Администратор',
};
