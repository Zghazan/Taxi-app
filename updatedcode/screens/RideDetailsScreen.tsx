import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';

const mockRide = {
  _id: '1',
  driver: { name: 'Raj Kumar', rating: 4.8, totalOffered: 25 },
  startLocation: { address: 'Central Station, Mumbai' },
  endLocation: { address: 'Airport, Mumbai' },
  departureTime: Date.now() + 3600000,
  carModel: 'Honda Civic',
  pricePerSeat: 150,
  seatsAvailable: 3,
  bookings: [],
};

export default function RideDetailsScreen({ route, navigation }: any) {
  const { rideId } = route.params;
  const [seatsToBook, setSeatsToBook] = useState('1');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const ride = mockRide;
  const availableSeats = ride.seatsAvailable - (ride.bookings?.length || 0);

  const handleBookRide = async () => {
    if (!seatsToBook || parseInt(seatsToBook) === 0) {
      Alert.alert('Error', 'Please select number of seats');
      return;
    }

    try {
      setLoading(true);
      Alert.alert('Success', 'Ride booked successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to book ride');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Ride Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        {/* Driver Info */}
        <View style={styles.driverCard}>
          <View style={styles.driverInfo}>
            <View style={styles.avatar}>
              <MaterialIcons name="person" size={32} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.driverName}>{ride.driver?.name || 'Driver'}</Text>
              <View style={styles.ratingContainer}>
                <MaterialIcons name="star" size={16} color={colors.accent} />
                <Text style={styles.rating}>{ride.driver?.rating || 5}.0</Text>
                <Text style={styles.rideCount}>({ride.driver?.totalOffered || 0} rides)</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Route */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route</Text>
          <View style={styles.routeCard}>
            <View style={styles.routePoint}>
              <View style={styles.startIcon}>
                <MaterialIcons name="circle" size={12} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.label}>From</Text>
                <Text style={styles.address}>{ride.startLocation.address}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.routePoint}>
              <View style={styles.endIcon}>
                <MaterialIcons name="location-on" size={12} color={colors.secondary} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.label}>To</Text>
                <Text style={styles.address}>{ride.endLocation.address}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Ride Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ride Information</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <MaterialIcons name="schedule" size={24} color={colors.primary} />
              <Text style={styles.infoLabel}>Departure</Text>
              <Text style={styles.infoValue}>
                {new Date(ride.departureTime).toLocaleTimeString()}
              </Text>
            </View>
            <View style={styles.infoCard}>
              <MaterialIcons name="directions-car" size={24} color={colors.primary} />
              <Text style={styles.infoLabel}>Car</Text>
              <Text style={styles.infoValue}>{ride.carModel}</Text>
            </View>
            <View style={styles.infoCard}>
              <MaterialIcons name="event-seat" size={24} color={colors.primary} />
              <Text style={styles.infoLabel}>Available</Text>
              <Text style={styles.infoValue}>{availableSeats}</Text>
            </View>
            <View style={styles.infoCard}>
              <MaterialIcons name="local-atm" size={24} color={colors.primary} />
              <Text style={styles.infoLabel}>Price</Text>
              <Text style={styles.infoValue}>₹{ride.pricePerSeat}</Text>
            </View>
          </View>
        </View>

        {/* Booking Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Book Your Seat</Text>
          <View style={styles.bookingCard}>
            <View style={styles.bookingRow}>
              <Text style={styles.bookingLabel}>Number of Seats:</Text>
              <View style={styles.seatSelector}>
                <TouchableOpacity
                  onPress={() =>
                    setSeatsToBook(Math.max(1, parseInt(seatsToBook) - 1).toString())
                  }
                >
                  <Text style={styles.seatButton}>-</Text>
                </TouchableOpacity>
                <TextInput
                  style={styles.seatInput}
                  value={seatsToBook}
                  onChangeText={setSeatsToBook}
                  keyboardType="numeric"
                  maxLength={1}
                />
                <TouchableOpacity
                  onPress={() =>
                    setSeatsToBook(Math.min(availableSeats, parseInt(seatsToBook) + 1).toString())
                  }
                >
                  <Text style={styles.seatButton}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.notesInput}>
              <TextInput
                style={styles.textInput}
                placeholder="Pickup notes (optional)"
                value={notes}
                onChangeText={setNotes}
                multiline
                placeholderTextColor={colors.text.tertiary}
              />
            </View>

            <View style={styles.priceBreakdown}>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Seats × Price:</Text>
                <Text style={styles.priceValue}>
                  {seatsToBook} × ₹{ride.pricePerSeat}
                </Text>
              </View>
              <View style={[styles.priceRow, { marginTop: spacing.md }]}>
                <Text style={styles.totalLabel}>Total Price:</Text>
                <Text style={styles.totalValue}>
                  ₹{parseInt(seatsToBook) * ride.pricePerSeat}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.bookButton}
              onPress={handleBookRide}
              disabled={loading || availableSeats === 0}
            >
              <Text style={styles.bookButtonText}>
                {loading ? 'Booking...' : 'Book Ride'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    ...typography.heading3,
    color: colors.text.primary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  driverCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  driverName: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  rating: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.accent,
  },
  rideCount: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  routeCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: spacing.md,
  },
  startIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  endIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  address: {
    ...typography.bodySm,
    color: colors.text.primary,
    marginTop: 4,
  },
  divider: {
    height: 20,
    width: 2,
    backgroundColor: colors.border,
    marginLeft: 14,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  infoCard: {
    width: '48%',
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
  },
  infoLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: spacing.sm,
  },
  infoValue: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.text.primary,
    marginTop: 2,
  },
  bookingCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  bookingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  bookingLabel: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
  },
  seatSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  seatButton: {
    fontSize: 18,
    color: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  seatInput: {
    width: 40,
    textAlign: 'center',
    ...typography.body,
    color: colors.text.primary,
  },
  notesInput: {
    marginBottom: spacing.lg,
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    ...typography.bodySm,
    color: colors.text.primary,
    maxHeight: 80,
  },
  priceBreakdown: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  priceValue: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '600',
  },
  totalLabel: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: 'bold',
  },
  totalValue: {
    ...typography.body,
    color: colors.primary,
    fontWeight: 'bold',
  },
  bookButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  bookButtonText: {
    ...typography.body,
    color: colors.text.inverse,
    fontWeight: 'bold',
  },
});
