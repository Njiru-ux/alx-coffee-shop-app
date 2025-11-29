// App.tsx

import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import OrderScreen from './src/screens/OrderScreen';
import DeliveryTrackingScreen from './src/screens/DeliveryTrackingScreen';
import { Coffee, Order, Screen } from './src/types';
import { mockCourier, defaultDeliveryAddress } from './src/data/mockData';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Onboarding');
  const [selectedCoffee, setSelectedCoffee] = useState<Coffee | null>(null);
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L'>('M');
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  const handleGetStarted = () => {
    setCurrentScreen('Home');
  };

  const handleCoffeePress = (coffee: Coffee) => {
    setSelectedCoffee(coffee);
    setCurrentScreen('Detail');
  };

  const handleBuyNow = (coffee: Coffee, size: 'S' | 'M' | 'L') => {
    setSelectedCoffee(coffee);
    setSelectedSize(size);
    setCurrentScreen('Order');
  };

  const handleOrder = () => {
    if (selectedCoffee) {
      const order: Order = {
        id: Date.now().toString(),
        items: [{
          ...selectedCoffee,
          quantity: 1,
          selectedSize: selectedSize
        }],
        deliveryAddress: defaultDeliveryAddress,
        deliveryFee: 1.0,
        discount: 1,
        total: selectedCoffee.price + 1.0,
        status: 'delivering',
        estimatedTime: 10,
        courier: mockCourier
      };
      
      setCurrentOrder(order);
      setCurrentScreen('DeliveryTracking');
    }
  };

  const handleBack = () => {
    if (currentScreen === 'Detail') {
      setCurrentScreen('Home');
    } else if (currentScreen === 'Order') {
      setCurrentScreen('Detail');
    } else if (currentScreen === 'DeliveryTracking') {
      setCurrentScreen('Home');
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" />
      
      {currentScreen === 'Onboarding' && (
        <OnboardingScreen onGetStarted={handleGetStarted} />
      )}
      
      {currentScreen === 'Home' && (
        <HomeScreen onCoffeePress={handleCoffeePress} />
      )}
      
      {currentScreen === 'Detail' && selectedCoffee && (
        <DetailScreen
          coffee={selectedCoffee}
          onBack={handleBack}
          onBuyNow={handleBuyNow}
        />
      )}
      
      {currentScreen === 'Order' && selectedCoffee && (
        <OrderScreen
          coffee={selectedCoffee}
          selectedSize={selectedSize}
          onBack={handleBack}
          onOrder={handleOrder}
        />
      )}
      
      {currentScreen === 'DeliveryTracking' && currentOrder && (
        <DeliveryTrackingScreen
          order={currentOrder}
          onBack={handleBack}
        />
      )}
    </>
  );
}