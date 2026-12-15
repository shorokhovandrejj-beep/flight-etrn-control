// Общие параметры анимаций Framer Motion
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Появление карточки: fade + slide, ~220 мс */
export const cardAppear = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.22, ease: EASE },
};

/** Переход между экранами: fade, 150 мс */
export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.15 },
};
