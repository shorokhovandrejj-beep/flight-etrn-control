import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';

const parse = (value?: string) => {
  if (!value) return null;
  const d = parseISO(value);
  return isValid(d) ? d : null;
};

export const formatDate = (value?: string) => {
  const d = parse(value);
  return d ? format(d, 'd MMM yyyy', { locale: ru }) : '—';
};

export const formatDateTime = (value?: string) => {
  const d = parse(value);
  return d ? format(d, 'd MMM yyyy, HH:mm', { locale: ru }) : '—';
};

export const formatRelative = (value?: string) => {
  const d = parse(value);
  return d ? formatDistanceToNow(d, { addSuffix: true, locale: ru }) : '—';
};

/** 30 → «1 д 6 ч», 5 → «5 ч» */
export const formatHours = (hours: number) => {
  if (!Number.isFinite(hours) || hours <= 0) return '—';
  const h = Math.round(hours);
  const days = Math.floor(h / 24);
  return days ? `${days} д ${h % 24} ч` : `${h} ч`;
};

export const todayStr = () => format(new Date(), 'yyyy-MM-dd');

/** plural(5, ['рейс', 'рейса', 'рейсов']) → «рейсов» */
export function plural(n: number, forms: [string, string, string]) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}
