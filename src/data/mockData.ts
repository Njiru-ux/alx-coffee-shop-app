// src/data/mockData.ts

import { Coffee, DeliveryAddress, Courier } from '../types';

export const coffeeProducts: Coffee[] = [
  {
    id: 1,
    name: 'Caffe Mocha',
    type: 'Deep Foam',
    price: 4.53,
    rating: 4.8,
    reviews: 230,
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop',
    description: 'A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the fo.. Read More',
    sizes: ['S', 'M', 'L'],
    category: 'All'
  },
  {
    id: 2,
    name: 'Flat White',
    type: 'Espresso',
    price: 3.53,
    rating: 4.8,
    reviews: 180,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop',
    description: 'A flat white is a coffee drink consisting of espresso with microfoam (steamed milk with small, fine bubbles and a velvety consistency)',
    sizes: ['S', 'M', 'L'],
    category: 'All'
  },
  {
    id: 3,
    name: 'Caramel Macchiato',
    type: 'Iced Coffee',
    price: 5.20,
    rating: 4.8,
    reviews: 320,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop',
    description: 'A delicious blend of espresso, steamed milk, and caramel syrup, topped with caramel drizzle',
    sizes: ['S', 'M', 'L'],
    category: 'Machiato'
  },
  {
    id: 4,
    name: 'Vanilla Latte',
    type: 'Creamy',
    price: 4.80,
    rating: 4.8,
    reviews: 275,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop',
    description: 'Smooth espresso combined with steamed milk and sweet vanilla syrup',
    sizes: ['S', 'M', 'L'],
    category: 'Latte'
  },
  {
    id: 5,
    name: 'Americano',
    type: 'Black Coffee',
    price: 3.20,
    rating: 4.8,
    reviews: 150,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop',
    description: 'Rich espresso diluted with hot water for a bold, classic coffee experience',
    sizes: ['S', 'M', 'L'],
    category: 'Americano'
  },
  {
    id: 6,
    name: 'Hazelnut Latte',
    type: 'Sweet',
    price: 4.90,
    rating: 4.8,
    reviews: 290,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop',
    description: 'A perfect blend of espresso, steamed milk, and hazelnut syrup',
    sizes: ['S', 'M', 'L'],
    category: 'Latte'
  }
];

export const defaultDeliveryAddress: DeliveryAddress = {
  name: 'Jl. Kpg Sutoyo',
  fullAddress: 'Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.',
  coordinates: {
    latitude: -6.2088,
    longitude: 106.8456
  }
};

export const mockCourier: Courier = {
  name: 'Brooklyn Simmons',
  title: 'Personal Courier',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  phone: '+1234567890'
};