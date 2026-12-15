import type { Flight } from '../types/flight';
import type { FieldDef } from '../types/field';

/** Встроенные поля хранятся прямо в объекте Flight, остальные — в flight.custom */
export const BUILTIN_FIELD_KEYS = [
  'number',
  'from',
  'to',
  'date',
  'driver',
  'vehicle',
  'weight',
  'volume',
  'cost',
  'comment',
] as const;
export type BuiltinFieldKey = (typeof BUILTIN_FIELD_KEYS)[number];

const NUMERIC_KEYS: readonly BuiltinFieldKey[] = ['weight', 'volume', 'cost'];

export const isBuiltinKey = (id: string): id is BuiltinFieldKey =>
  (BUILTIN_FIELD_KEYS as readonly string[]).includes(id);

/** Значение поля рейса в виде строки (для формы) */
export function readField(flight: Flight, fieldId: string): string {
  if (isBuiltinKey(fieldId)) {
    const value = flight[fieldId];
    return value === undefined ? '' : String(value);
  }
  return flight.custom[fieldId] ?? '';
}

/** Превращает значения формы в patch для рейса. Значения скрытых кастомных полей сохраняются. */
export function buildFlightPatch(
  values: Record<string, string>,
  fields: FieldDef[],
  prevCustom: Record<string, string> = {},
): Partial<Flight> {
  const patch: Record<string, unknown> = {};
  const custom = { ...prevCustom };
  for (const field of fields) {
    const raw = (values[field.id] ?? '').trim();
    if (isBuiltinKey(field.id)) {
      if (NUMERIC_KEYS.includes(field.id)) {
        const n = Number(raw.replace(',', '.'));
        patch[field.id] = raw === '' || Number.isNaN(n) ? undefined : n;
      } else {
        patch[field.id] = raw;
      }
    } else {
      custom[field.id] = raw;
    }
  }
  patch.custom = custom;
  return patch as Partial<Flight>;
}
