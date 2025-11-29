// src/screens/OrderScreen.tsx

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Image,
  ScrollView,
  StyleSheet 
} from 'react-native';
import { ChevronLeft, Edit3, FileText, Plus, Minus, ChevronDown, ChevronRight, Wallet } from 'lucide-react-native';
import { Coffee } from '../types';
import { defaultDeliveryAddress } from '../data/mockData';

interface OrderScreenProps {
  coffee: Coffee;
  selectedSize: 'S' | 'M' | 'L';
  onBack: () => void;
  onOrder: () => void;
}

export default function OrderScreen({ coffee, selectedSize, onBack, onOrder }: OrderScreenProps) {
  const [deliveryType, setDeliveryType] = useState<'deliver' | 'pickup'>('deliver');
  const [quantity, setQuantity] = useState(1);
  
  const deliveryFee = 1.0;
  const originalDeliveryFee = 2.0;
  const discount = 1;
  const subtotal = coffee.price * quantity;
  const total = subtotal + deliveryFee;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ChevronLeft size={24} color="#2F2D2C" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Delivery Type Toggle */}
        <View style={styles.deliveryToggle}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              deliveryType === 'deliver' && styles.toggleButtonActive
            ]}
            onPress={() => setDeliveryType('deliver')}
          >
            <Text
              style={[
                styles.toggleText,
                deliveryType === 'deliver' && styles.toggleTextActive
              ]}
            >
              Deliver
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.toggleButton,
              deliveryType === 'pickup' && styles.toggleButtonActive
            ]}
            onPress={() => setDeliveryType('pickup')}
          >
            <Text
              style={[
                styles.toggleText,
                deliveryType === 'pickup' && styles.toggleTextActive
              ]}
            >
              Pick Up
            </Text>
          </TouchableOpacity>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          
          <View style={styles.addressCard}>
            <Text style={styles.addressName}>{defaultDeliveryAddress.name}</Text>
            <Text style={styles.addressDetail}>{defaultDeliveryAddress.fullAddress}</Text>
            
            <View style={styles.addressActions}>
              <TouchableOpacity style={styles.addressButton}>
                <Edit3 size={14} color="#2F2D2C" />
                <Text style={styles.addressButtonText}>Edit Address</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.addressButton}>
                <FileText size={14} color="#2F2D2C" />
                <Text style={styles.addressButtonText}>Add Note</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Order Item */}
        <View style={styles.orderItem}>
          <Image
            source={{ uri: coffee.image }}
            style={styles.itemImage}
          />
          
          <View style={styles.itemDetails}>
            <Text style={styles.itemName}>{coffee.name}</Text>
            <Text style={styles.itemType}>{coffee.type}</Text>
            
            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={16} color="#2F2D2C" />
              </TouchableOpacity>
              
              <Text style={styles.quantity}>{quantity}</Text>
              
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Plus size={16} color="#2F2D2C" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Discount */}
        <TouchableOpacity style={styles.discountCard}>
          <View style={styles.discountIcon}>
            <Text style={styles.discountPercent}>%</Text>
          </View>
          <Text style={styles.discountText}>{discount} Discount is Applies</Text>
          <ChevronRight size={20} color="#2F2D2C" />
        </TouchableOpacity>

        {/* Payment Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Price</Text>
            <Text style={styles.summaryValue}>$ {subtotal.toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <View style={styles.feeContainer}>
              <Text style={styles.originalFee}>$ {originalDeliveryFee.toFixed(1)}</Text>
              <Text style={styles.summaryValue}>$ {deliveryFee.toFixed(1)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.paymentMethod}>
          <View style={styles.paymentIcon}>
            <Wallet size={20} color="#C67C4E" />
          </View>
          
          <View style={styles.paymentInfo}>
            <Text style={styles.paymentLabel}>Cash/Wallet</Text>
            <Text style={styles.paymentAmount}>$ {total.toFixed(2)}</Text>
          </View>
          
          <ChevronDown size={20} color="#2F2D2C" />
        </View>
      </ScrollView>

      {/* Order Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.orderButton}
          onPress={onOrder}
        >
          <Text style={styles.orderButtonText}>Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  content: {
    flex: 1,
  },
  deliveryToggle: {
    flexDirection: 'row',
    margin: 20,
    backgroundColor: '#F2F2F2',
    borderRadius: 14,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  toggleButtonActive: {
    backgroundColor: '#C67C4E',
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 12,
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
  },
  addressName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 8,
  },
  addressDetail: {
    fontSize: 14,
    color: '#9B9B9B',
    lineHeight: 20,
    marginBottom: 16,
  },
  addressActions: {
    flexDirection: 'row',
    gap: 12,
  },
  addressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    backgroundColor: '#FFFFFF',
  },
  addressButtonText: {
    fontSize: 12,
    color: '#2F2D2C',
    fontWeight: '500',
  },
  orderItem: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  itemType: {
    fontSize: 12,
    color: '#9B9B9B',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  quantity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  discountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    gap: 12,
  },
  discountIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#C67C4E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountPercent: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  discountText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#2F2D2C',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2F2D2C',
  },
  feeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  originalFee: {
    fontSize: 14,
    color: '#9B9B9B',
    textDecorationLine: 'line-through',
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    gap: 12,
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF5EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentInfo: {
    flex: 1,
  },
  paymentLabel: {
    fontSize: 14,
    color: '#2F2D2C',
    fontWeight: '600',
    marginBottom: 4,
  },
  paymentAmount: {
    fontSize: 14,
    color: '#C67C4E',
    fontWeight: '600',
  },
  bottomBar: {
    padding: 20,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E3E3E3',
  },
  orderButton: {
    backgroundColor: '#C67C4E',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  orderButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});