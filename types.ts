import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price?: string;
  image: string;
  features?: string[];
}

export interface ValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface AdvantageItem {
  title: string;
  icon: LucideIcon;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
}