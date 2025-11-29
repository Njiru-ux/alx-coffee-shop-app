// src/screens/HomeScreen.tsx

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  StyleSheet 
} from 'react-native';
import { MapPin, Search, Plus, Star, Home, Heart, ShoppingBag, Bell } from 'lucide-react-native';
import { Coffee } from '../types';
import { coffeeProducts } from '../data/mockData';

interface HomeScreenProps {
  onCoffeePress: (coffee: Coffee) => void;
}

export default function HomeScreen({ onCoffeePress }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Coffee');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All Coffee', 'Machiato', 'Latte', 'Americano'];

  const filteredCoffees = coffeeProducts.filter(coffee => {
    const matchesCategory = selectedCategory === 'All Coffee' || coffee.category === selectedCategory.replace(' Coffee', '');
    const matchesSearch = coffee.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.locationLabel}>Location</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationText}>Bilzen, Tanjungbalai</Text>
            <MapPin size={16} color="#FFFFFF" style={styles.locationIcon} />
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color="#9B9B9B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search coffee"
              placeholderTextColor="#9B9B9B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <View style={styles.filterIcon} />
            <View style={styles.filterIcon} />
          </TouchableOpacity>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBanner}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=300&fit=crop' }}
            style={styles.promoImage}
          />
          <View style={styles.promoOverlay}>
            <View style={styles.promoTag}>
              <Text style={styles.promoTagText}>Promo</Text>
            </View>
            <View style={styles.promoContent}>
              <View style={styles.heartIcon}>
                <Heart size={16} color="#C67C4E" fill="#C67C4E" />
              </View>
            </View>
          </View>
        </View>

        {/* Categories */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Coffee Grid */}
        <View style={styles.coffeeGrid}>
          {filteredCoffees.map((coffee) => (
            <TouchableOpacity
              key={coffee.id}
              style={styles.coffeeCard}
              onPress={() => onCoffeePress(coffee)}
            >
              <Image
                source={{ uri: coffee.image }}
                style={styles.coffeeImage}
              />
              <View style={styles.ratingBadge}>
                <Star size={12} color="#FBBE21" fill="#FBBE21" />
                <Text style={styles.ratingText}>{coffee.rating}</Text>
              </View>
              
              <View style={styles.coffeeInfo}>
                <Text style={styles.coffeeName}>{coffee.name}</Text>
                <Text style={styles.coffeeType}>{coffee.type}</Text>
                
                <View style={styles.coffeeFooter}>
                  <Text style={styles.coffeePrice}>$ {coffee.price.toFixed(2)}</Text>
                  <TouchableOpacity style={styles.addButton}>
                    <Plus size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Home size={24} color="#C67C4E" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Heart size={24} color="#9B9B9B" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <ShoppingBag size={24} color="#9B9B9B" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Bell size={24} color="#9B9B9B" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1C',
  },
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#2F2D2C',
  },
  locationLabel: {
    fontSize: 12,
    color: '#B7B7B7',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginRight: 4,
  },
  locationIcon: {
    marginTop: 2,
  },
  content: {
    flex: 1,
    backgroundColor: '#1C1C1C',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2F2F2F',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  filterButton: {
    backgroundColor: '#C67C4E',
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  filterIcon: {
    width: 16,
    height: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
  },
  promoBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
    height: 140,
  },
  promoImage: {
    width: '100%',
    height: '100%',
  },
  promoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 16,
  },
  promoTag: {
    backgroundColor: '#ED5151',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  promoTagText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  promoContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  heartIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  categoryButtonActive: {
    backgroundColor: '#C67C4E',
  },
  categoryText: {
    fontSize: 14,
    color: '#9B9B9B',
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  coffeeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 16,
    paddingBottom: 100,
  },
  coffeeCard: {
    width: '47%',
    backgroundColor: '#2F2F2F',
    borderRadius: 16,
    overflow: 'hidden',
  },
  coffeeImage: {
    width: '100%',
    height: 130,
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  coffeeInfo: {
    padding: 12,
  },
  coffeeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  coffeeType: {
    fontSize: 12,
    color: '#9B9B9B',
    marginBottom: 12,
  },
  coffeeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coffeePrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#C67C4E',
  },
  addButton: {
    backgroundColor: '#C67C4E',
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingBottom: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  navItem: {
    padding: 8,
  },
});