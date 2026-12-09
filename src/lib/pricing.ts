export interface CarClass {
  id: string;
  label: string;
  hint: string;
  icon: CarIcon;
}

type CarIcon = 'sedan' | 'business' | 'crossover' | 'suv' | 'sport';

export const CAR_CLASSES: CarClass[] = [
  { id: 'sedan', label: 'Седан', hint: 'Camry, Octavia, Optima', icon: 'sedan' },
  { id: 'business', label: 'Бизнес-класс', hint: 'Mercedes E, BMW 5, Audi A6', icon: 'business' },
  { id: 'crossover', label: 'Кроссовер', hint: 'RAV4, Tiguan, CX-5', icon: 'crossover' },
  { id: 'suv', label: 'Внедорожник', hint: 'Land Cruiser, GLE, Cayenne', icon: 'suv' },
  { id: 'sport', label: 'Спорткар', hint: '911, AMG GT, R8', icon: 'sport' },
];

export interface Service {
  id: string;
  label: string;
  desc: string;
  price: Record<ClassId, number>;
  days: number;
}

type ClassId = string;

export const SERVICES: Service[] = [
  {
    id: 'ppf-risk',
    label: 'Оклейка зон риска пленкой',
    desc: 'Капот, бампер, крылья, зеркала, ручки',
    price: { sedan: 45000, business: 55000, crossover: 55000, suv: 68000, sport: 75000 },
    days: 2,
  },
  {
    id: 'ppf-full',
    label: 'Полная оклейка PPF',
    desc: 'Весь кузов полиуретановой пленкой XPEL',
    price: { sedan: 180000, business: 210000, crossover: 215000, suv: 260000, sport: 295000 },
    days: 5,
  },
  {
    id: 'polish-ceramic',
    label: 'Полировка + керамика 3 слоя',
    desc: 'Восстановление ЛКП и защитное покрытие',
    price: { sedan: 60000, business: 70000, crossover: 72000, suv: 85000, sport: 95000 },
    days: 3,
  },
  {
    id: 'interior',
    label: 'Химчистка салона',
    desc: 'Глубокая чистка кожи, ткани и пластика',
    price: { sedan: 22000, business: 26000, crossover: 28000, suv: 33000, sport: 28000 },
    days: 2,
  },
  {
    id: 'rain-repel',
    label: 'Антидождь',
    desc: 'Гидрофобное покрытие стекол',
    price: { sedan: 6000, business: 7000, crossover: 7000, suv: 8000, sport: 8000 },
    days: 1,
  },
];

export const CAR_CLASS_LABELS: Record<string, string> = Object.fromEntries(
  CAR_CLASSES.map((c) => [c.id, c.label]),
);
