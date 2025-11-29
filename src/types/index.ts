// src/types/index.ts

export interface Coffee {
  id: number;
  name: string;
  type: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  sizes?: ('S' | 'M' | 'L')[];
  category: 'Machiato' | 'Latte' | 'Americano' | 'All';
}

export interface CartItem extends Coffee {
  quantity: number;
  selectedSize: 'S' | 'M' | 'L';
}

export interface DeliveryAddress {
  name: string;
  fullAddress: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface Courier {
  name: string;
  title: string;
  avatar: string;
  phone: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  deliveryAddress: DeliveryAddress;
  deliveryFee: number;
  discount: number;
  total: number;
  status: 'pending' | 'preparing' | 'delivering' | 'delivered';
  estimatedTime: number; // in minutes
  courier?: Courier;
}

export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  Detail: { coffee: Coffee };
  Order: { coffee: Coffee };
  DeliveryTracking: { order: Order };
};

export type Screen = 
  | 'Onboarding' 
  | 'Home' 
  | 'Detail' 
  | 'Order' 
  | 'DeliveryTracking';