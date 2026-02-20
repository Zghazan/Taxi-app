import React, { useState } from 'react';
import {
View,
Text,
StyleSheet,
TouchableOpacity,
TextInput,
Alert,
ActivityIndicator,
ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';
import { useSession } from '../lib/authContext';
import { validation } from '../lib/validation';

type OnboardingStep = 'vehicle' | 'documents' | 'verification';

export default function DriverOnboarding({ navigation }: any) {
  useSession();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('vehicle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Vehicle form
  const [vehicleData, setVehicleData] = useState({
    carModel: '',
    carColor: '',
    licensePlate: '',
    registrationNumber: '',
  });

  // Documents form
  const [documentData, setDocumentData] = useState({
    licenseNumber: '',
    licenseExpiry: '',
    insuranceProvider: '',
    insuranceExpiry: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateVehicle = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!vehicleData.carModel.trim()) {
      newErrors.carModel = 'Car model is required';
    }
    if (!vehicleData.carColor.trim()) {
      newErrors.carColor = 'Car color is required';
    }

    const plateValidation = validation.licensePlate(vehicleData.licensePlate);
    if (!plateValidation.valid) newErrors.licensePlate = plateValidation.error;

    const regValidation = validation.registrationNumber(vehicleData.registrationNumber);
    if (!regValidation.valid) newErrors.registrationNumber = regValidation.error;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateDocuments = (): boolean => {
    const newErrors: Record<string, string> = {};

    const licenseValidation = validation.licenseNumber(documentData.licenseNumber);
    if (!licenseValidation.valid) newErrors.licenseNumber = licenseValidation.error;

    if (!documentData.licenseExpiry.trim()) {
      newErrors.licenseExpiry = 'License expiry date is required';
    }

    if (!documentData.insuranceProvider.trim()) {
      newErrors.insuranceProvider = 'Insurance provider is required';
    }

    if (!documentData.insuranceExpiry.trim()) {
      newErrors.insuranceExpiry = 'Insurance expiry date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleVehicleNext = async () => {
    if (!validateVehicle()) return;
    setCurrentStep('documents');
  };

  const handleDocumentsNext = async () => {
    if (!validateDocuments()) return;
    setCurrentStep('verification');
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      Alert.alert('Success', 'Driver profile saved. (Backend wiring pending)');
      navigation.navigate('Profile');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = () => {
    navigation.navigate('Profile');
  };

  const progressPercentage = currentStep === 'vehicle' ? 33 : currentStep === 'documents' ? 66 : 100;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
        </View>
        <Text style={styles.progressText}>
          Step {currentStep === 'vehicle' ? 1 : currentStep === 'documents' ? 2 : 3} of 3
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Vehicle Details */}
        {currentStep === 'vehicle' && (
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <MaterialIcons name="directions-car" size={40} color={colors.primary} />
              <Text style={styles.stepTitle}>Vehicle Details</Text>
              <Text style={styles.stepDescription}>
                Tell us about your vehicle so riders know what to expect
              </Text>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Car Model *</Text>
              <View style={[styles.inputContainer, errors.carModel && styles.inputError]}>
                <MaterialIcons name="directions-car" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Honda Civic"
                  value={vehicleData.carModel}
                  onChangeText={(text: string) => {
                    setVehicleData({ ...vehicleData, carModel: text });
                    if (errors.carModel) setErrors({ ...errors, carModel: undefined });
                  }}
                />
              </View>
              {errors.carModel && <Text style={styles.errorText}>{errors.carModel}</Text>}
            </View>

            <View style={styles.row}>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={styles.label}>Color *</Text>
                <View style={[styles.inputContainer, errors.carColor && styles.inputError]}>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., Silver"
                    value={vehicleData.carColor}
                    onChangeText={(text: string) => {
                      setVehicleData({ ...vehicleData, carColor: text });
                      if (errors.carColor) setErrors({ ...errors, carColor: undefined });
                    }}
                  />
                </View>
                {errors.carColor && <Text style={styles.errorText}>{errors.carColor}</Text>}
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>License Plate *</Text>
              <Text style={styles.sublabel}>Format: MH-01-AB-1234</Text>
              <View style={[styles.inputContainer, errors.licensePlate && styles.inputError]}>
                <MaterialIcons name="directions-car" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="MH-01-AB-1234"
                  value={vehicleData.licensePlate}
                  onChangeText={(text: string) => {
                    setVehicleData({ ...vehicleData, licensePlate: text.toUpperCase() });
                    if (errors.licensePlate) setErrors({ ...errors, licensePlate: undefined });
                  }}
                  autoCapitalize="characters"
                />
              </View>
              {errors.licensePlate && <Text style={styles.errorText}>{errors.licensePlate}</Text>}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Registration Number *</Text>
              <View style={[styles.inputContainer, errors.registrationNumber && styles.inputError]}>
                <MaterialIcons name="receipt" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter registration number"
                  value={vehicleData.registrationNumber}
                  onChangeText={(text: string) => {
                    setVehicleData({ ...vehicleData, registrationNumber: text });
                    if (errors.registrationNumber) setErrors({ ...errors, registrationNumber: undefined });
                  }}
                />
              </View>
              {errors.registrationNumber && <Text style={styles.errorText}>{errors.registrationNumber}</Text>}
            </View>
          </View>
        )}

        {/* Documents */}
        {currentStep === 'documents' && (
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <MaterialIcons name="description" size={40} color={colors.primary} />
              <Text style={styles.stepTitle}>Driver License & Insurance</Text>
              <Text style={styles.stepDescription}>
                We need your license and insurance details for verification
              </Text>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>License Number *</Text>
              <View style={[styles.inputContainer, errors.licenseNumber && styles.inputError]}>
                <MaterialIcons name="badge" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter license number"
                  value={documentData.licenseNumber}
                  onChangeText={(text: string) => {
                    setDocumentData({ ...documentData, licenseNumber: text });
                    if (errors.licenseNumber) setErrors({ ...errors, licenseNumber: undefined });
                  }}
                />
              </View>
              {errors.licenseNumber && <Text style={styles.errorText}>{errors.licenseNumber}</Text>}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>License Expiry Date *</Text>
              <View style={[styles.inputContainer, errors.licenseExpiry && styles.inputError]}>
                <MaterialIcons name="calendar-today" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="DD/MM/YYYY"
                  value={documentData.licenseExpiry}
                  onChangeText={(text: string) => {
                    setDocumentData({ ...documentData, licenseExpiry: text });
                    if (errors.licenseExpiry) setErrors({ ...errors, licenseExpiry: undefined });
                  }}
                  keyboardType="decimal-pad"
                />
              </View>
              {errors.licenseExpiry && <Text style={styles.errorText}>{errors.licenseExpiry}</Text>}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Insurance Provider *</Text>
              <View style={[styles.inputContainer, errors.insuranceProvider && styles.inputError]}>
                <MaterialIcons name="security" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Bajaj, HDFC"
                  value={documentData.insuranceProvider}
                  onChangeText={(text: string) => {
                    setDocumentData({ ...documentData, insuranceProvider: text });
                    if (errors.insuranceProvider) setErrors({ ...errors, insuranceProvider: undefined });
                  }}
                />
              </View>
              {errors.insuranceProvider && <Text style={styles.errorText}>{errors.insuranceProvider}</Text>}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Insurance Expiry Date *</Text>
              <View style={[styles.inputContainer, errors.insuranceExpiry && styles.inputError]}>
                <MaterialIcons name="calendar-today" size={20} color={colors.text.secondary} />
                <TextInput
                  style={styles.input}
                  placeholder="DD/MM/YYYY"
                  value={documentData.insuranceExpiry}
                  onChangeText={(text: string) => {
                    setDocumentData({ ...documentData, insuranceExpiry: text });
                    if (errors.insuranceExpiry) setErrors({ ...errors, insuranceExpiry: undefined });
                  }}
                  keyboardType="decimal-pad"
                />
              </View>
              {errors.insuranceExpiry && <Text style={styles.errorText}>{errors.insuranceExpiry}</Text>}
            </View>

            <View style={styles.infoBox}>
              <MaterialIcons name="info" size={20} color={colors.warning} />
              <Text style={styles.infoText}>
                Document uploads coming soon. For now, we'll verify these details.
              </Text>
            </View>
          </View>
        )}

        {/* Verification */}
        {currentStep === 'verification' && (
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <MaterialIcons name="verified-user" size={40} color={colors.success} />
              <Text style={styles.stepTitle}>Verification</Text>
              <Text style={styles.stepDescription}>
                Your information has been submitted for verification
              </Text>
            </View>

            <View style={styles.verificationCard}>
              <View style={styles.verificationItem}>
                <View style={[styles.checkmark, { backgroundColor: colors.success }]}>
                  <MaterialIcons name="check" size={24} color={colors.text.inverse} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.verificationTitle}>Vehicle Details</Text>
                  <Text style={styles.verificationValue}>{vehicleData.carModel}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.verificationItem}>
                <View style={[styles.checkmark, { backgroundColor: colors.success }]}>
                  <MaterialIcons name="check" size={24} color={colors.text.inverse} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.verificationTitle}>License Details</Text>
                  <Text style={styles.verificationValue}>{documentData.licenseNumber}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.verificationItem}>
                <View style={[styles.checkmark, { backgroundColor: colors.success }]}>
                  <MaterialIcons name="check" size={24} color={colors.text.inverse} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.verificationTitle}>Insurance Details</Text>
                  <Text style={styles.verificationValue}>{documentData.insuranceProvider}</Text>
                </View>
              </View>
            </View>

            <View style={styles.verificationNote}>
              <Text style={styles.verificationNoteTitle}>What happens next?</Text>
              <Text style={styles.verificationNoteText}>
                • We'll review your documents within 24 hours{'\n'}
                • You'll receive an email once verified{'\n'}
                • Start earning by offering rides
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: spacing.lg }} />
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        {currentStep === 'vehicle' && (
          <>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleSkip}
            >
              <Text style={styles.secondaryButtonText}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleVehicleNext}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </>
        )}

        {currentStep === 'documents' && (
          <>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setCurrentStep('vehicle')}
            >
              <Text style={styles.secondaryButtonText}>Back</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleDocumentsNext}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </>
        )}

        {currentStep === 'verification' && (
          <TouchableOpacity
            style={[styles.primaryButton, isSubmitting && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color={colors.text.inverse} />
            ) : (
              <Text style={styles.primaryButtonText}>Complete Setup</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  progressContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  progressText: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  stepContainer: {
    marginBottom: spacing.xl,
  },
  stepHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  stepTitle: {
    ...typography.heading2,
    color: colors.text.primary,
    marginTop: spacing.lg,
  },
  stepDescription: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: spacing.md,
    textAlign: 'center',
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
  sublabel: {
    ...typography.caption,
    color: colors.text.secondary,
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
    marginHorizontal: spacing.md,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    alignItems: 'flex-start',
    marginTop: spacing.lg,
  },
  infoText: {
    ...typography.bodySm,
    color: colors.primary,
    flex: 1,
  },
  verificationCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  verificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  checkmark: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verificationTitle: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.text.primary,
  },
  verificationValue: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  verificationNote: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  verificationNoteTitle: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.md,
  },
  verificationNoteText: {
    ...typography.bodySm,
    color: colors.text.primary,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  primaryButtonText: {
    ...typography.body,
    color: colors.text.inverse,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: 'bold',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
