import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';

// Mock data for testing
const mockRides = [
  {
    _id: '1',
    startLocation: { address: 'Central Station, Mumbai' },
    endLocation: { address: 'Airport, Mumbai' },
    pricePerSeat: 150,
    seatsAvailable: 3,
    availableSeats: 3,
    departureTime: Date.now() + 3600000,
    carModel: 'Honda Civic',
    driver: { name: 'Raj Kumar', rating: 4.8 },
  },
  {
    _id: '2',
    startLocation: { address: 'Bandra, Mumbai' },
    endLocation: { address: 'Worli, Mumbai' },
    pricePerSeat: 100,
    seatsAvailable: 2,
    availableSeats: 2,
    departureTime: Date.now() + 7200000,
    carModel: 'Maruti Swift',
    driver: { name: 'Priya Singh', rating: 5.0 },
  },
];

export default function RidesScreen({ navigation }: any) {
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [rides, setRides] = useState(mockRides);

  const filteredRides = rides?.filter((ride) => {
    const fromMatch = ride.startLocation.address.toLowerCase().includes(searchFrom.toLowerCase());
    const toMatch = ride.endLocation.address.toLowerCase().includes(searchTo.toLowerCase());
    return fromMatch && toMatch;
  }) || [];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Find a Ride</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchRow}>
            <MaterialIcons name="location-on" size={20} color={colors.text.secondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="From"
              value={searchFrom}
              onChangeText={setSearchFrom}
            />
          </View>
          <View style={[styles.searchRow, { marginTop: spacing.md }]}>
            <MaterialIcons name="location-on" size={20} color={colors.text.secondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="To"
              value={searchTo}
              onChangeText={setSearchTo}
            />
          </View>
        </View>

        {/* Rides List */}
        <View style={styles.ridesSection}>
          <Text style={styles.sectionTitle}>Available Rides</Text>

          {!rides ? (
            <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: spacing.lg }} />
          ) : filteredRides.length === 0 ? (
            <Text style={styles.emptyText}>No rides found</Text>
          ) : (
            filteredRides.map((ride) => (
              <TouchableOpacity
                key={ride._id}
                style={styles.rideCard}
                onPress={() => navigation.navigate('RideDetails', { rideId: ride._id })}
              >
                <View style={styles.rideHeader}>
                  <View>
                    <Text style={styles.driverName}>{ride.driver?.name || 'Driver'}</Text>
                    <View style={styles.ratingContainer}>
                      <MaterialIcons name="star" size={14} color={colors.accent} />
                      <Text style={styles.rating}>{ride.driver?.rating || 5}.0</Text>
                    </View>
                  </View>
                  <View style={styles.seatsInfo}>
                    <Text style={styles.seatsLabel}>{ride.availableSeats} seats</Text>
                    <Text style={styles.price}>₹{ride.pricePerSeat}/person</Text>
                  </View>
                </View>

                <View style={styles.routeContainer}>
                  <View style={styles.routePoint}>
                    <View style={styles.dot} />
                    <Text style={styles.location}>{ride.startLocation.address}</Text>
                  </View>
                  <View style={styles.routeLine} />
                  <View style={styles.routePoint}>
                    <View style={[styles.dot, { backgroundColor: colors.secondary }]} />
                    <Text style={styles.location}>{ride.endLocation.address}</Text>
                  </View>
                </View>

                <View style={styles.footerInfo}>
                  <View style={styles.infoItem}>
                    <MaterialIcons name="schedule" size={16} color={colors.text.secondary} />
                    <Text style={styles.infoText}>
                      {new Date(ride.departureTime).toLocaleTimeString()}
                    </Text>
                  </View>
                  <View style={styles.infoItem}>
                    <MaterialIcons name="directions-car" size={16} color={colors.text.secondary} />
                    <Text style={styles.infoText}>{ride.carModel}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    ...typography.heading2,
    color: colors.text.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  searchContainer: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
  },
  ridesSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.md,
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
  driverName: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  rating: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  seatsInfo: {
    alignItems: 'flex-end',
  },
  seatsLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  price: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 4,
  },
  routeContainer: {
    marginBottom: spacing.lg,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginVertical: spacing.sm,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    marginTop: 4,
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: colors.border,
    marginLeft: 5,
  },
  location: {
    ...typography.bodySm,
    color: colors.text.secondary,
    flex: 1,
  },
  footerInfo: {
    flexDirection: 'row',
    gap: spacing.lg,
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
  emptyText: {
    ...typography.body,
    color: colors.text.tertiary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
