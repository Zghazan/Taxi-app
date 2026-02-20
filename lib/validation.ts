type ValidationResult = { valid: boolean; error?: string };

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9+\-\s]{7,15}$/;
const plateRegex = /^[A-Z]{2}-?[0-9]{2}-?[A-Z]{2}-?[0-9]{4}$/;

const ok = (valid: boolean, error: string): ValidationResult =>
  valid ? { valid } : { valid, error };

export const validation = {
  name(value: string): ValidationResult {
    return ok(!!value.trim(), 'Name is required');
  },
  email(value: string): ValidationResult {
    return ok(emailRegex.test(value.trim()), 'Enter a valid email');
  },
  phone(value: string): ValidationResult {
    return ok(phoneRegex.test(value.trim()), 'Enter a valid phone number');
  },
  password(value: string): ValidationResult {
    return ok(value.trim().length >= 6, 'Password must be at least 6 characters');
  },
  licensePlate(value: string): ValidationResult {
    return ok(plateRegex.test(value.trim().toUpperCase()), 'Use format MH-01-AB-1234');
  },
  registrationNumber(value: string): ValidationResult {
    return ok(value.trim().length >= 6, 'Registration number looks too short');
  },
  licenseNumber(value: string): ValidationResult {
    return ok(value.trim().length >= 6, 'Enter a valid license number');
  },
};
