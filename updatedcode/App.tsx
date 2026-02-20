import React, { useMemo, useState } from 'react';
import { StatusBar, StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors, spacing, radius, typography } from './lib/theme';
import { SessionProvider } from './lib/authContext';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import DriverOnboarding from './screens/DriverOnboarding';
import RidesScreen from './screens/RidesScreen';
import RideDetailsScreen from './screens/RideDetailsScreen';
import CreateRideScreen from './screens/CreateRideScreen';
import MyBookingsScreen from './screens/MyBookingsScreen';
import MessagesScreen from './screens/MessagesScreen';
import ConversationScreen from './screens/ConversationScreen';
import ProfileScreen from './screens/ProfileScreen';
import WalletScreen from './screens/WalletScreen';
import HomeScreen from './screens/HomeScreen';

type ScreenKey =
  | 'Home'
  | 'Login'
  | 'Register'
  | 'DriverOnboarding'
  | 'Rides'
  | 'RideDetails'
  | 'CreateRide'
  | 'MyBookings'
  | 'Messages'
  | 'Conversation'
  | 'Profile'
  | 'Wallet';

type ScreenConfig = {
  key: ScreenKey;
  title: string;
  component: any;
  defaultParams?: Record<string, any>;
};

type StackEntry = { key: ScreenKey; params?: Record<string, any> };

const SCREENS: ScreenConfig[] = [
  { key: 'Home', title: 'Home', component: HomeScreen },
  { key: 'Login', title: 'Login', component: LoginScreen },
  { key: 'Register', title: 'Register', component: RegisterScreen },
  { key: 'DriverOnboarding', title: 'Driver Onboarding', component: DriverOnboarding },
  { key: 'Rides', title: 'Rides', component: RidesScreen },
  { key: 'RideDetails', title: 'Ride Details', component: RideDetailsScreen, defaultParams: { rideId: '1' } },
  { key: 'CreateRide', title: 'Create Ride', component: CreateRideScreen },
  { key: 'MyBookings', title: 'My Bookings', component: MyBookingsScreen },
  { key: 'Messages', title: 'Messages', component: MessagesScreen },
  {
    key: 'Conversation',
    title: 'Conversation',
    component: ConversationScreen,
    defaultParams: { partnerId: 'u2', partnerName: 'Priya Singh' },
  },
  { key: 'Profile', title: 'Profile', component: ProfileScreen },
  { key: 'Wallet', title: 'Wallet', component: WalletScreen },
];

const screenMap = SCREENS.reduce<Record<ScreenKey, ScreenConfig>>((map, screen) => {
  map[screen.key] = screen;
  return map;
}, {} as Record<ScreenKey, ScreenConfig>);

function AppContent() {
  const [stack, setStack] = useState<StackEntry[]>([{ key: 'Rides' }]);
  const activeEntry = stack[stack.length - 1];
  const activeConfig = screenMap[activeEntry.key];

  const navigation: any = useMemo(() => {
    const nav: any = {
      navigate: (key: ScreenKey, params?: Record<string, any>) =>
        setStack((prev) => [...prev, { key, params }]),
      goBack: () =>
        setStack((prev) => (prev.length > 1 ? prev.slice(0, prev.length - 1) : prev)),
    };
    nav.getParent = () => nav;
    return nav;
  }, []);

  const route = {
    params: {
      ...(activeConfig?.defaultParams ?? {}),
      ...(activeEntry.params ?? {}),
    },
  };

  const ActiveComponent = activeConfig?.component ?? HomeScreen;

  return (
    <View style={styles.app}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.selectorCard}>
        <Text style={styles.selectorTitle}>Static Screen Preview</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectorList}>
          {SCREENS.map((screen) => (
            <TouchableOpacity
              key={screen.key}
              style={[
                styles.chip,
                screen.key === activeEntry.key && styles.chipActive,
              ]}
              onPress={() => setStack([{ key: screen.key }])}
            >
              <Text
                style={[
                  styles.chipText,
                  screen.key === activeEntry.key && styles.chipTextActive,
                ]}
              >
                {screen.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.screenContainer}>
        <ActiveComponent navigation={navigation} route={route} />
      </View>
    </View>
  );
}

function App() {
  return (
    <SessionProvider>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </SessionProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  selectorCard: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  selectorTitle: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  selectorList: {
    flexGrow: 0,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
    backgroundColor: colors.background,
  },
  chipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  chipTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  screenContainer: {
    flex: 1,
  },
});

export default App;
