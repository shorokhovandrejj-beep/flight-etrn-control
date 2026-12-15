export type FieldType = 'text' | 'number' | 'date' | 'select';

/** Описание поля рейса (встроенного или пользовательского) */
export interface FieldDef {
  id: string;
  label: string;
  type: FieldType;
  enabled: boolean;
  required: boolean;
  /** Встроенное поле хранится в корне Flight, его нельзя удалить */
  builtin: boolean;
  /** Системное поле: всегда включено и обязательно (нужно карточке рейса) */
  locked?: boolean;
  /** Варианты для типа select */
  options?: string[];
  placeholder?: string;
}

export const FIELD_TYPE_LABELS: Record<FieldType, string> = {
  text: 'Текст',
  number: 'Число',
  date: 'Дата',
  select: 'Список',
};
