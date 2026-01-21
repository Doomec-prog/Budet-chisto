import { ShieldCheck, HeartHandshake, Clock, Sparkles, Droplets, Users, ThumbsUp, Medal, Star } from 'lucide-react';
import { ServiceItem, ValueItem, AdvantageItem, ContactInfo } from './types';

export const CONTACT_INFO: ContactInfo = {
  phone: "+7-777-027-1135",
  email: "budetchistokz@gmail.com",
  address: "г. Алматы, Жарокова 39",
  whatsapp: "77770271135" // Format for API link
};

export const VALUES: ValueItem[] = [
  {
    title: "ЧЕСТНОСТЬ И ОТКРЫТОСТЬ",
    description: "Один из наших принципов: честное ведение дел и открытость к предложениям и пожеланиям от наших заказчиков.",
    icon: HeartHandshake
  },
  {
    title: "НАДЕЖНОСТЬ",
    description: "Мы являемся надежным партнером в делах на которого можно положиться.",
    icon: ShieldCheck
  },
  {
    title: "УДОБСТВО И ПРОСТОТА",
    description: "Удобство сотрудничества с нашим сервисом. Мы ценим ваше время.",
    icon: Clock
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "entrance",
    title: "Уборка входной группы",
    description: "Чистая входная группа - лицо вашего бизнеса.",
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "office",
    title: "Уборка офисов",
    description: "Обученный персонал со 100% посещаемостью. Проводим уборку в удобное для вас время.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wet-cleaning",
    title: "Влажная уборка",
    price: "от 12 990 тг",
    description: "Комплексная влажная уборка всего дома.",
    features: [
      "моем открытые поверхности",
      "моем ванну, раковину и унитаз",
      "моем зеркала",
      "моем открытые кухонные поверхности",
      "моем пол во всем доме",
      "пропылесосим ковры вашим пылесосом"
    ],
    image: "https://images.unsplash.com/photo-1581578731117-104f2a41272c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "renovation",
    title: "Уборка после ремонта",
    price: "от 30 000 тг",
    description: "Профессиональное устранение последствий ремонта.",
    features: [
      "Пустая квартира: от 1000 тг/м²",
      "Квартира с мебелью: от 1300 тг/м²"
    ],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "dry-cleaning",
    title: "Химчистка мягкой мебели",
    description: "Химчистка диванов, кресел, стульев, пуфиков, ковров, ковролина, штор, тюлей.",
    image: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "general",
    title: "Генеральная уборка",
    description: "Полная очистка вашего пространства от пола до потолка.",
    image: "https://images.unsplash.com/photo-1527513060488-19fbf038c6fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export const ADVANTAGES: AdvantageItem[] = [
  { title: "Профессиональная техника", icon: Sparkles },
  { title: "Проверенные средства", icon: Droplets },
  { title: "Богини чистоты и порядка", icon: Users },
  { title: "94% положительных отзывов", icon: ThumbsUp },
  { title: "Гарантия результата", icon: Medal },
];

export const REVIEWS = [
  {
    name: "Айгерим С.",
    role: "Владелец квартиры",
    text: "Заказывала генеральную уборку после квартирантов. Результат превзошел ожидания! Кухня сияет, ванная как новая. Девочки работали очень аккуратно.",
    rating: 5,
    date: "12 окт 2023"
  },
  {
    name: "Тимур К.",
    role: "Директор офиса",
    text: "Работаем с 'Будет Чисто' уже полгода по уборке офиса. Всегда вовремя, персонал вежливый, химия без запаха. Рекомендую для бизнеса.",
    rating: 5,
    date: "05 ноя 2023"
  },
  {
    name: "Елена В.",
    role: "Частный дом",
    text: "Уборка после ремонта — это ад, но ваша команда справилась за один день! Отмыли окна, вывезли мусор. Огромное спасибо за сэкономленные нервы.",
    rating: 5,
    date: "28 сен 2023"
  }
];