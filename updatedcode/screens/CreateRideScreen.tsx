import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';

export default function CreateRideScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    startAddress: '',
    startLat: 0,
    startLng: 0,
    endAddress: '',
    endLat: 0,
    endLng: 0,
    departureTime: new Date().toISOString(),
    seats: '1',
    price: '',
    carModel: '',
    carColor: '',
    carLicensePlate: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);

  const handleCreateRide = async () => {
    if (
      !formData.startAddress ||
      !formData.endAddress ||
      !formData.seats ||
      !formData.price ||
      !formData.carModel
    ) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      Alert.alert('Success', 'Ride created successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to create ride');
    } finally {
      setLoading(false);
    }
  };

  const updateForm = (key: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Offer a Ride</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Location Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route Details</Text>
          <View style={styles.formGroup}>
            <Text style={styles.label}>From *</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="location-on" size={20} color={colors.text.secondary} />
              <TextInput
                style={styles.input}
                placeholder="Pickup location"
                value={formData.startAddress}
                onChangeText={(text) => updateForm('startAddress', text)}
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>To *</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="location-on" size={20} color={colors.text.secondary} />
              <TextInput
                style={styles.input}
                placeholder="Destination"
                value={formData.endAddress}
                onChangeText={(text) => updateForm('endAddress', text)}
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Departure Time *</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="schedule" size={20} color={colors.text.secondary} />
              <TextInput
                style={styles.input}
                placeholder="HH:MM"
                value={formData.departureTime.split('T')[1]?.substring(0, 5) || ''}
                onChangeText={(text) => updateForm('departureTime', text)}
              />
            </View>
          </View>
        </View>

        {/* Ride Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ride Details</Text>
          <View style={styles.row}>
            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={styles.label}>Available Seats *</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons name="event-seat" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="0"
                  keyboardType="numeric"
                  value={formData.seats}
                  onChangeText={(text) => updateForm('seats', text)}
                />
              </View>
            </View>
            <View style={[styles.formGroup, { flex: 1, marginLeft: spacing.md }]}>
              <Text style={styles.label}>Price per Seat *</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.currencySymbol}>₹</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0"
                  keyboardType="decimal-pad"
                  value={formData.price}
                  onChangeText={(text) => updateForm('price', text)}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Car Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Car Details</Text>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Car Model *</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons name="directions-car" size={20} color={colors.text.secondary} />
              <TextInput
                style={styles.input}
                placeholder="e.g., Honda Civic"
                value={formData.carModel}
                onChangeText={(text) => updateForm('carModel', text)}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={styles.label}>Color</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Silver"
                  value={formData.carColor}
                  onChangeText={(text) => updateForm('carColor', text)}
                />
              </View>
            </View>
            <View style={[styles.formGroup, { flex: 1, marginLeft: spacing.md }]}>
              <Text style={styles.label}>License Plate</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., MH01AB1234"
                  value={formData.carLicensePlate}
                  onChangeText={(text) => updateForm('carLicensePlate', text)}
                />
              </View>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Additional Notes</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Any additional details about the ride..."
              multiline
              numberOfLines={3}
              value={formData.notes}
              onChangeText={(text) => updateForm('notes', text)}
            />
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleCreateRide}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.text.inverse} />
          ) : (
            <Text style={styles.submitButtonText}>Create Ride</Text>
          )}
        </TouchableOpacity>

        <View style={{ height: spacing.lg }} />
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
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  formGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.background,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
    paddingVertical: spacing.md,
    marginLeft: spacing.sm,
  },
  textArea: {
    textAlignVertical: 'top',
    paddingTop: spacing.md,
    height: 80,
  },
  currencySymbol: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  row: {
    flexDirection: 'row',
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  submitButtonText: {
    ...typography.body,
    color: colors.text.inverse,
    fontWeight: 'bold',
  },
});
