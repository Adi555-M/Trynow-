export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string; // kg, pc, box
  category: string;
  inStock: boolean;
}

export interface ShopDetails {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string; // The number for orders
  currency: string;
  logoUrl: string;
}

export interface DesignConfig {
  primaryColor: string; // H S L
  secondaryColor: string;
  fontFamily: 'system' | 'serif' | 'mono';
  borderRadius: 'small' | 'medium' | 'large';
  showShadows: boolean;
  buttonStyle: 'rounded' | 'pill' | 'sharp';
}

export type TemplateId = 'fresh' | 'urban' | 'daily' | 'pure' | 'minimal' | 'classic';

export interface ShopConfig {
  details: ShopDetails;
  products: Product[];
  design: DesignConfig;
  template: TemplateId;
}

export const initialConfig: ShopConfig = {
  details: {
    name: "My Local Shop",
    tagline: "Fresh groceries delivered to your door",
    address: "123 Market Street, City",
    phone: "",
    whatsapp: "1234567890",
    currency: "₹",
    logoUrl: ""
  },
  products: [
    { id: '1', name: 'Fresh Tomato', price: 40, unit: 'kg', category: 'Vegetables', inStock: true },
    { id: '2', name: 'Potato', price: 30, unit: 'kg', category: 'Vegetables', inStock: true },
    { id: '3', name: 'Red Onion', price: 60, unit: 'kg', category: 'Vegetables', inStock: true },
    { id: '4', name: 'Fresh Milk', price: 35, unit: 'L', category: 'Dairy', inStock: true },
    { id: '5', name: 'Farm Eggs', price: 12, unit: 'pc', category: 'Dairy', inStock: true },
    { id: '6', name: 'Basmati Rice', price: 120, unit: 'kg', category: 'Grains', inStock: true },
  ],
  design: {
    primaryColor: '#16a34a', // green-600
    secondaryColor: '#f0fdf4', // green-50
    fontFamily: 'system',
    borderRadius: 'medium',
    showShadows: true,
    buttonStyle: 'rounded'
  },
  template: 'fresh'
};
