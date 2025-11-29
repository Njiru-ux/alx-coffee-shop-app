// src/screens/OnboardingScreen.tsx

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

interface OnboardingScreenProps {
  onGetStarted: () => void;
}

export default function OnboardingScreen({ onGetStarted }: OnboardingScreenProps) {
  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=1200&fit=crop' }}
        style={styles.backgroundImage}
      />
      
      {/* Overlay Gradient */}
      <View style={styles.overlay} />
      
      {/* Content */}
      <View style={styles.content}>
        {/* Coffee beans falling effect - represented by text */}
        <View style={styles.beansContainer}>
          <Text style={styles.beanIcon}>☕</Text>
          <Text style={styles.beanIcon}>☕</Text>
          <Text style={styles.beanIcon}>☕</Text>
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>Fall in Love with{'\n'}Coffee in Blissful{'\n'}Delight!</Text>
          
          <Text style={styles.subtitle}>
            Welcome to our cozy coffee corner, where{'\n'}every cup is a delightful for you.
          </Text>
          
          <TouchableOpacity 
            style={styles.button}
            onPress={onGetStarted}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
  },
  beansContainer: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 40,
  },
  beanIcon: {
    fontSize: 32,
    opacity: 0.3,
  },
  textContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
    lineHeight: 46,
  },
  subtitle: {
    fontSize: 16,
    color: '#A9A9A9',
    marginBottom: 32,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#C67C4E',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});