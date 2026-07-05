export type District = 'antakya' | 'arsuz' | 'iskenderun' | 'dortyol';
export type Badge = 'yeni' | 'vip' | 'premium' | 'uni';
export type CardTint = 'purple' | 'pink' | 'red';

export interface Company {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  image: string;
  gallery?: string[];
  services: string[];
  serviceAreas: string[];
  established?: number;
  featured?: boolean;
  district: District;
  badge?: Badge;
  tint: CardTint;
}
