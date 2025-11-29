// src/screens/DeliveryTrackingScreen.tsx

import React from 'react';
import { 
  View, 
  Text, 
  Image,
  TouchableOpacity,
  StyleSheet 
} from 'react-native';
import { ChevronLeft, MapPin, Phone, Package } from 'lucide-react-native';
import { Order } from '../types';

interface DeliveryTrackingScreenProps {
  order: Order;
  onBack: () => void;
}

export default function DeliveryTrackingScreen({ order, onBack }: DeliveryTrackingScreenProps) {
  const progressSteps = [
    { completed: true },
    { completed: true },
    { completed: true },
    { completed: false },
  ];

  return (
    <View style={styles.container}>
      {/* Map Area */}
      <View style={styles.mapContainer}>
        {/* Mock Map with Route */}
        <View style={styles.map}>
          <Text style={styles.mapText}>Map View</Text>
          <Text style={styles.mapSubtext}>Street Names Visible</Text>
          
          {/* Route Indicator */}
          <View style={styles.routeLine} />
          
          {/* Origin Marker */}
          <View style={[styles.marker, styles.originMarker]}>
            <MapPin size={24} color="#C67C4E" />
          </View>
          
          {/* Destination Marker */}
          <View style={[styles.marker, styles.destinationMarker]}>
            <View style={styles.deliveryIcon}>
              <Text style={styles.deliveryIconText}>🛵</Text>
            </View>
          </View>
          
          {/* Recenter Button */}
          <TouchableOpacity style={styles.recenterButton}>
            <MapPin size={20} color="#2F2D2C" />
          </TouchableOpacity>
        </View>
        
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={onBack}
        >
          <ChevronLeft size={24} color="#2F2D2C" />
        </TouchableOpacity>
      </View>

      {/* Delivery Info Card */}
      <View style={styles.infoCard}>
        {/* Time Remaining */}
        <View style={styles.timeSection}>
          <Text style={styles.timeLabel}>{order.estimatedTime} minutes left</Text>
          <Text style={styles.deliveryTo}>
            Delivery to <Text style={styles.addressName}>{order.deliveryAddress.name}</Text>
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          {progressSteps.map((step, index) => (
            <View key={index} style={styles.progressStep}>
              <View 
                style={[
                  styles.progressDot,
                  step.completed && styles.progressDotCompleted
                ]} 
              />
              {index < progressSteps.length - 1 && (
                <View 
                  style={[
                    styles.progressLine,
                    step.completed && styles.progressLineCompleted
                  ]} 
                />
              )}
            </View>
          ))}
        </View>

        {/* Delivery Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusIcon}>
            <Package size={20} color="#C67C4E" />
          </View>
          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>Delivered your order</Text>
            <Text style={styles.statusDescription}>
              We will deliver your goods to you in{'\n'}the shortes possible time.
            </Text>
          </View>
        </View>

        {/* Courier Info */}
        {order.courier && (
          <View style={styles.courierCard}>
            <Image
              source={{ uri: order.courier.avatar }}
              style={styles.courierAvatar}
            />
            
            <View style={styles.courierInfo}>
              <Text style={styles.courierName}>{order.courier.name}</Text>
              <Text style={styles.courierTitle}>{order.courier.title}</Text>
            </View>
            
            <TouchableOpacity style={styles.callButton}>
              <Phone size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  mapSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  routeLine: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    width: 200,
    height: 150,
    borderLeftWidth: 3,
    borderTopWidth: 3,
    borderColor: '#C67C4E',
    borderTopLeftRadius: 20,
  },
  marker: {
    position: 'absolute',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  originMarker: {
    top: '25%',
    left: '15%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  destinationMarker: {
    bottom: '35%',
    right: '25%',
  },
  deliveryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  deliveryIconText: {
    fontSize: 24,
  },
  recenterButton: {
    position: 'absolute',
    top: 100,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 30,
  },
  timeSection: {
    marginBottom: 20,
  },
  timeLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 8,
  },
  deliveryTo: {
    fontSize: 14,
    color: '#9B9B9B',
  },
  addressName: {
    fontWeight: '600',
    color: '#2F2D2C',
  },
  progressContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  progressStep: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E3E3E3',
  },
  progressDotCompleted: {
    backgroundColor: '#4CAF50',
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E3E3E3',
    marginHorizontal: 4,
  },
  progressLineCompleted: {
    backgroundColor: '#4CAF50',
  },
  statusCard: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#F9F9F9',
    borderRadius: 14,
    marginBottom: 16,
    gap: 12,
  },
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF5EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusContent: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 6,
  },
  statusDescription: {
    fontSize: 12,
    color: '#9B9B9B',
    lineHeight: 18,
  },
  courierCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9F9F9',
    borderRadius: 14,
    gap: 12,
  },
  courierAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  courierInfo: {
    flex: 1,
  },
  courierName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F2D2C',
    marginBottom: 4,
  },
  courierTitle: {
    fontSize: 12,
    color: '#9B9B9B',
  },
  callButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#C67C4E',
    justifyContent: 'center',
    alignItems: 'center',
  },
});