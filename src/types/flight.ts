// Номер титула ЭТрН: 1 — грузоотправитель, 2 — перевозчик, 3 — грузополучатель, 4 — приёмка/выгрузка
export type EtrnTitle = 1 | 2 | 3 | 4;

export interface EtrnTitleInfo {
  title: EtrnTitle;
  label: string;
  role: string;
  color: string;
}

export const ETRN_TITLES: EtrnTitleInfo[] = [
  { title: 1, label: 'Титул 1', role: 'Грузоотправитель', color: '#f59e0b' },
  { title: 2, label: 'Титул 2', role: 'Перевозчик', color: '#3b82f6' },
  { title: 3, label: 'Титул 3', role: 'Грузополучатель', color: '#8b5cf6' },
  { title: 4, label: 'Титул 4', role: 'Приёмка / выгрузка', color: '#22c55e' },
];

/** Рейс. Встроенные поля лежат в корне объекта, пользовательские — в `custom`. */
export interface Flight {
  id: string;
  number: string;
  from: string;
  to: string;
  /** Дата рейса в формате YYYY-MM-DD */
  date: string;
  driver: string;
  vehicle: string;
  weight?: number;
  volume?: number;
  cost?: number;
  comment: string;
  /** Значения кастомных полей: id поля → значение */
  custom: Record<string, string>;
  /** Колонка на доске «Диспетчерская» и порядок внутри неё */
  columnId: string;
  order: number;
  /** Текущий титул ЭТрН и порядок внутри колонки титула */
  etrnTitle: EtrnTitle;
  etrnOrder: number;
  etrnUpdatedAt: string;
  etrnResponsible: string;
  createdAt: string;
  updatedAt: string;
  /** Момент выгрузки (ставится при переносе в колонку типа «доставлено») */
  deliveredAt?: string;
}

export type FlightInput = Partial<Omit<Flight, 'id' | 'createdAt' | 'updatedAt'>> & { columnId: string };

/** Запись в истории действий по рейсам */
export interface HistoryEntry {
  id: string;
  flightId: string;
  flightNumber: string;
  action: string;
  user: string;
  at: string;
}
