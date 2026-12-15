/**
 * Тип колонки нужен для статистики в личном кабинете:
 * 'transit' — рейсы «в пути», 'done' — доставленные.
 */
export type ColumnKind = 'default' | 'transit' | 'done';

export interface BoardColumn {
  id: string;
  title: string;
  color: string;
  kind: ColumnKind;
}

export const COLUMN_KIND_LABELS: Record<ColumnKind, string> = {
  default: 'Обычная',
  transit: 'В пути',
  done: 'Доставлено',
};

export const COLUMN_COLORS = [
  '#a1a1aa',
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#111111',
];
