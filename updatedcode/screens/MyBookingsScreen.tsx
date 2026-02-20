import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';

const mockBookings = [
  {
    _id: '1',
    totalPrice: 300,
    status: 'confirmed',
    seatsBooked: 2,
    ride: {
      startLocation: { address: 'Central Station, Mumbai' },
      endLocation: { address: 'Airport, Mumbai' },
      departureTime: Date.now() + 3600000,
    },
    driver: { name: 'Raj Kumar', rating: 4.8 },
  },
];

const mockRides = [
  {
    _id: '1',
    startLocation: { address: 'Central Station, Mumbai' },
    endLocation: { address: 'Airport, Mumbai' },
    departureTime: Date.now() + 3600000,
    seatsAvailable: 3,
    pricePerSeat: 150,
    carModel: 'Honda Civic',
    status: 'active',
  },
];

export default function MyBookingsScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<'rider' | 'driver'>('rider');
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const handleCancelBooking = (bookingId: string) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'Keep', style: 'cancel' },
        {
          text: 'Cancel Booking',
          style: 'destructive',
          onPress: async () => {
            try {
              setCancellingId(bookingId);
              Alert.alert('Success', 'Booking cancelled');
            } catch (error) {
              Alert.alert('Error', 'Failed to cancel booking');
            } finally {
              setCancellingId(null);
            }
          },
        },
      ]
    );
  };

  const renderRiderBookings = () => {
    if (mockBookings.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <MaterialIcons name="calendar-today" size={48} color={colors.text.tertiary} />
          <Text style={styles.emptyText}>No bookings yet</Text>
          <Text style={styles.emptySubtext}>Find and book a ride to get started</Text>
        </View>
      );
    }

    return mockBookings.map((booking: any) => (
      <View key={booking._id} style={styles.bookingCard}>
        <View style={styles.bookingHeader}>
          <View>
            <Text style={styles.driverName}>{booking.driver?.name || 'Driver'}</Text>
            <Text style={styles.status}>{booking.status}</Text>
          </View>
          <Text style={styles.price}>₹{booking.totalPrice}</Text>
        </View>

        <View style={styles.routeInfo}>
          <View style={styles.routePoint}>
            <MaterialIcons name="location-on" size={18} color={colors.primary} />
            <Text style={styles.location}>{booking.ride?.startLocation.address}</Text>
          </View>
          <View style={styles.routePoint}>
            <MaterialIcons name="location-on" size={18} color={colors.secondary} />
            <Text style={styles.location}>{booking.ride?.endLocation.address}</Text>
          </View>
        </View>

        <View style={styles.bookingInfo}>
          <View style={styles.infoItem}>
            <MaterialIcons name="event-seat" size={16} color={colors.text.secondary} />
            <Text style={styles.infoText}>{booking.seatsBooked} seats</Text>
          </View>
          <View style={styles.infoItem}>
            <MaterialIcons name="schedule" size={16} color={colors.text.secondary} />
            <Text style={styles.infoText}>
              {new Date(booking.ride?.departureTime).toLocaleTimeString()}
            </Text>
          </View>
        </View>

        {booking.status === 'confirmed' && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => handleCancelBooking(booking._id)}
            disabled={cancellingId === booking._id}
          >
            {cancellingId === booking._id ? (
              <ActivityIndicator size="small" color={colors.error} />
            ) : (
              <Text style={styles.cancelButtonText}>Cancel Booking</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    ));
  };

  const renderDriverRides = () => {
    if (mockRides.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <MaterialIcons name="local-taxi" size={48} color={colors.text.tertiary} />
          <Text style={styles.emptyText}>No rides offered</Text>
          <Text style={styles.emptySubtext}>Create a ride to share with others</Text>
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => navigation.navigate('CreateRide')}
          >
            <MaterialIcons name="add" size={20} color={colors.text.inverse} />
            <Text style={styles.createButtonText}>Create Ride</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return mockRides.map((ride: any) => (
      <View key={ride._id} style={styles.rideCard}>
        <View style={styles.rideHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.routeTitle}>
              {ride.startLocation.address} → {ride.endLocation.address}
            </Text>
            <Text style={styles.rideStatus}>{ride.status}</Text>
          </View>
          <Text style={styles.seatsLabel}>{ride.seatsAvailable} seats</Text>
        </View>

        <View style={styles.rideDetails}>
          <View style={styles.detailItem}>
            <MaterialIcons name="schedule" size={16} color={colors.text.secondary} />
            <Text style={styles.detailText}>
              {new Date(ride.departureTime).toLocaleTimeString()}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <MaterialIcons name="local-atm" size={16} color={colors.text.secondary} />
            <Text style={styles.detailText}>₹{ride.pricePerSeat}/person</Text>
          </View>
          <View style={styles.detailItem}>
            <MaterialIcons name="directions-car" size={16} color={colors.text.secondary} />
            <Text style={styles.detailText}>{ride.carModel}</Text>
          </View>
        </View>
      </View>
    ));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'rider' && styles.activeTab]}
          onPress={() => setActiveTab('rider')}
        >
          <Text style={[styles.tabText, activeTab === 'rider' && styles.activeTabText]}>
            As Rider
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'driver' && styles.activeTab]}
          onPress={() => setActiveTab('driver')}
        >
          <Text style={[styles.tabText, activeTab === 'driver' && styles.activeTabText]}>
            As Driver
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'rider' ? renderRiderBookings() : renderDriverRides()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    ...typography.heading2,
    color: colors.text.primary,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    ...typography.body,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.primary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  bookingCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  driverName: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  status: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: 4,
    textTransform: 'capitalize',
  },
  price: {
    ...typography.heading3,
    color: colors.primary,
  },
  routeInfo: {
    marginBottom: spacing.lg,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginVertical: spacing.sm,
  },
  location: {
    ...typography.bodySm,
    color: colors.text.secondary,
    flex: 1,
  },
  bookingInfo: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTopWidth: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  cancelButton: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: radius.lg,
    alignItems: 'center',
  },
  cancelButtonText: {
    ...typography.bodySm,
    color: colors.error,
    fontWeight: '600',
  },
  rideCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  routeTitle: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  rideStatus: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: 4,
    textTransform: 'capitalize',
  },
  seatsLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  rideDetails: {
    flexDirection: 'row',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  detailText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
    marginTop: spacing.lg,
  },
  emptySubtext: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: spacing.sm,
  },
  createButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  createButtonText: {
    ...typography.bodySm,
    color: colors.text.inverse,
    fontWeight: '600',
  },
});
