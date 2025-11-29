// src/screens/DetailScreen.tsx

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  ScrollView,
  StyleSheet 
} from 'react-native';
import { ChevronLeft, Heart, Star } from 'lucide-react-native';
import { Coffee } from '../types';

interface DetailScreenProps {
  coffee: Coffee;
  onBack: () => void;
  onBuyNow: (coffee: Coffee, size: 'S' | 'M' | 'L') => void;
}

export default function DetailScreen({ coffee, onBack, onBuyNow }: DetailScreenProps) {
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L'>('M');
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: coffee.image }}
            style={styles.image}
          />
          
          {/* Header Buttons */}
          <View style={styles.headerButtons}>
            <TouchableOpacity 
              style={styles.headerButton}
              onPress={onBack}
            >
              <ChevronLeft size={24} color="#2F2D2C" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.headerButton}
              onPress={() => setIsFavorite(!isFavorite)}
            >
              <Heart 
                size={24} 
                color={isFavorite ? "#C67C4E" : "#2F2D2C"}
                fill={isFavorite ? "#C67C4E" : "none"}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Rating */}
          <View style={styles.titleSection}>
            <View style={styles.titleRow}>
              <View style={styles.titleInfo}>
                <Text style={styles.title}>{coffee.name}</Text>
                <Text style={styles.subtitle}>{coffee.type}</Text>
              </View>
              
              {/* Feature Icons */}
              <View style={styles.featureIcons}>
                <View style={styles.iconContainer}>
                  <View style={styles.icon}>
                    <Text style={styles.iconText}>🚚</Text>
                  </View>
                </View>
                <View style={styles.iconContainer}>
                  <View style={styles.icon}>
                    <Text style={styles.iconText}>☕</Text>
                  </View>
                </View>
                <View style={styles.iconContainer}>
                  <View style={styles.icon}>
                    <Text style={styles.iconText}>🥛</Text>
                  </View>
                </View>
              </View>
            </View>
            
            {/* Rating */}
            <View style={styles.ratingContainer}>
              <Star size={20} color="#FBBE21" fill="#FBBE21" />
              <Text style={styles.rating}>{coffee.rating}</Text>
              <Text style={styles.reviews}>({coffee.reviews})</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
              {coffee.description}
            </Text>
          </View>

          {/* Size Selection */}
          <View style={styles.sizeSection}>
            <Text style={styles.sectionTitle}>Size</Text>
            <View style={styles.sizeButtons}>
              {['S', 'M', 'L'].map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeButton,
                    selectedSize === size && styles.sizeButtonActive
                  ]}
                  onPress={() => setSelectedSize(size as 'S' | 'M' | 'L')}
                >
                  <Text
                    style={[
                      styles.sizeText,
                      selectedSize === size && styles.sizeTextActive
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>$ {coffee.price.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.buyButton}
          onPress={() => onBuyNow(coffee, selectedSize)}
        >
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  imageContainer: {
    width: '100%',
    height: 450,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerButtons: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
  },
  titleSection: {
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleInfo: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#9B9B9B',
  },
  featureIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F9F2ED',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  reviews: {
    fontSize: 14,
    color: '#9B9B9B',
  },
  divider: {
    height: 1,
    backgroundColor: '#E3E3E3',
    marginVertical: 16,
  },
  descriptionSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#9B9B9B',
    lineHeight: 22,
  },
  sizeSection: {
    marginBottom: 20,
  },
  sizeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  sizeButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DEDEDE',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  sizeButtonActive: {
    borderColor: '#C67C4E',
    backgroundColor: '#FFF5EE',
  },
  sizeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  sizeTextActive: {
    color: '#C67C4E',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E3E3E3',
    gap: 20,
  },
  priceSection: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 14,
    color: '#9B9B9B',
    marginBottom: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: '600',
    color: '#C67C4E',
  },
  buyButton: {
    flex: 1.5,
    backgroundColor: '#C67C4E',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});