import { addDays, addHours, format, startOfDay, subHours } from 'date-fns';
import type { EtrnTitle, Flight, HistoryEntry } from '../types/flight';
import { uid } from './storage';

export const DEMO_USER_NAME = 'Анна Соколова';

/** Демо-рейсы, чтобы доска не была пустой. Даты считаются от текущего дня (offset в днях). */
interface Seed {
  number: string;
  from: string;
  to: string;
  offset: number;
  driver: string;
  vehicle: string;
  columnId: string;
  etrn: EtrnTitle;
  weight: number;
  volume: number;
  cost: number;
  responsible: string;
  /** Длительность рейса в часах — только для выгруженных */
  tripHours?: number;
  bodyType?: string;
  comment?: string;
}

const SEEDS: Seed[] = [
  { number: 'РС-2401', from: 'Москва', to: 'Санкт-Петербург', offset: -6, driver: 'Иванов А. П.', vehicle: 'А123ВС 77 · Volvo FH', columnId: 'unloaded', etrn: 4, weight: 18.5, volume: 82, cost: 95000, responsible: 'Петрова Е. (склад СПб)', tripHours: 14, bodyType: 'Тент' },
  { number: 'РС-2402', from: 'Казань', to: 'Нижний Новгород', offset: -4, driver: 'Сидоров К. М.', vehicle: 'В456ОР 116 · КамАЗ 5490', columnId: 'unloaded', etrn: 3, weight: 12, volume: 60, cost: 48000, responsible: 'ООО «ВолгаТорг»', tripHours: 9, bodyType: 'Изотерм' },
  { number: 'РС-2403', from: 'Екатеринбург', to: 'Челябинск', offset: -2, driver: 'Кузнецов Д. В.', vehicle: 'Е789КХ 66 · MAN TGX', columnId: 'in_transit', etrn: 2, weight: 20, volume: 86, cost: 41000, responsible: 'ТК «Урал-Логистик»', bodyType: 'Тент' },
  { number: 'РС-2404', from: 'Новосибирск', to: 'Омск', offset: -1, driver: 'Смирнов И. С.', vehicle: 'К321МН 54 · Scania R450', columnId: 'in_transit', etrn: 2, weight: 16, volume: 70, cost: 63000, responsible: 'ТК «Сибтранс»', bodyType: 'Рефрижератор', comment: 'Температурный режим +2…+4 °C' },
  { number: 'РС-2405', from: 'Ростов-на-Дону', to: 'Краснодар', offset: 0, driver: 'Попов Р. А.', vehicle: 'М654ТТ 61 · DAF XF', columnId: 'in_transit', etrn: 3, weight: 9.8, volume: 45, cost: 32000, responsible: 'ООО «ЮгАгро»' },
  { number: 'РС-2406', from: 'Самара', to: 'Уфа', offset: 1, driver: 'Волков С. Н.', vehicle: 'Н987АА 63 · Mercedes Actros', columnId: 'draft', etrn: 1, weight: 14, volume: 66, cost: 44000, responsible: 'ООО «Самара-Опт»' },
  { number: 'РС-2407', from: 'Воронеж', to: 'Москва', offset: 2, driver: 'Морозов П. Е.', vehicle: 'О147УК 36 · Volvo FM', columnId: 'draft', etrn: 1, weight: 19.5, volume: 82, cost: 52000, responsible: 'АО «ЧерноземПродукт»', bodyType: 'Тент' },
  { number: 'РС-2408', from: 'Пермь', to: 'Екатеринбург', offset: 3, driver: 'Новиков А. А.', vehicle: 'Р258СЕ 59 · КамАЗ 54901', columnId: 'draft', etrn: 1, weight: 11, volume: 50, cost: 38000, responsible: 'ООО «ПермьМеталл»', comment: 'Нужен коник' },
  { number: 'РС-2409', from: 'Тверь', to: 'Москва', offset: -9, driver: 'Фёдоров В. И.', vehicle: 'С369ХМ 69 · Iveco S-Way', columnId: 'unloaded', etrn: 4, weight: 7.5, volume: 36, cost: 21000, responsible: 'РЦ «Москва-Север»', tripHours: 5, bodyType: 'Борт' },
];

export function createMockFlights(): Flight[] {
  const colOrder: Record<string, number> = {};
  const etrnOrder: Record<number, number> = {};
  const now = new Date();
  return SEEDS.map((s, i) => {
    const start = startOfDay(addDays(now, s.offset));
    colOrder[s.columnId] = (colOrder[s.columnId] ?? -1) + 1;
    etrnOrder[s.etrn] = (etrnOrder[s.etrn] ?? -1) + 1;
    return {
      id: `f_demo_${i + 1}`,
      number: s.number,
      from: s.from,
      to: s.to,
      date: format(start, 'yyyy-MM-dd'),
      driver: s.driver,
      vehicle: s.vehicle,
      weight: s.weight,
      volume: s.volume,
      cost: s.cost,
      comment: s.comment ?? '',
      custom: s.bodyType ? { body_type: s.bodyType } : {},
      columnId: s.columnId,
      order: colOrder[s.columnId],
      etrnTitle: s.etrn,
      etrnOrder: etrnOrder[s.etrn],
      etrnUpdatedAt: subHours(now, 2 + i * 5).toISOString(),
      etrnResponsible: s.responsible,
      createdAt: subHours(now, 30 + i * 6).toISOString(),
      updatedAt: subHours(now, 1 + i * 4).toISOString(),
      deliveredAt: s.tripHours ? addHours(start, s.tripHours).toISOString() : undefined,
    };
  });
}

const COLUMN_ACTION: Record<string, string> = {
  draft: 'Рейс создан',
  in_transit: 'Перемещён в «В пути»',
  unloaded: 'Перемещён в «Выгружен»',
};

/** Стартовая история действий, построенная из демо-рейсов */
export function createMockHistory(flights: Flight[]): HistoryEntry[] {
  const now = new Date();
  return flights
    .flatMap((f, i) => [
      { id: uid('h'), flightId: f.id, flightNumber: f.number, action: `ЭТрН: переведён в «Титул ${f.etrnTitle}»`, user: f.etrnResponsible, at: f.etrnUpdatedAt },
      { id: uid('h'), flightId: f.id, flightNumber: f.number, action: COLUMN_ACTION[f.columnId] ?? 'Данные рейса изменены', user: DEMO_USER_NAME, at: subHours(now, 3 + i * 5).toISOString() },
    ])
    .sort((a, b) => b.at.localeCompare(a.at));
}
