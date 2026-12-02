import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { NariRakshaLogo } from '../components/NariRakshaLogo';
import { useDashboardStore } from '../hooks/useDashboardStore';
import type { RootStackParamList } from '../types/navigation';
import { getStrings } from '../utils/i18n';
import { NariRakshaColors } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  const language = useDashboardStore(state => state.language);
  const refreshPermissions = useDashboardStore(
    state => state.refreshPermissions,
  );
  const strings = getStrings(language);

  useEffect(() => {
    let active = true;
    refreshPermissions();

    const timer = setTimeout(() => {
      if (active) {
        navigation.replace('MainTabs');
      }
    }, 1200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [navigation, refreshPermissions]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerBlock}>
        <NariRakshaLogo size="lg" />
        <Text variant="headlineMedium" style={styles.brandTitle}>
          {strings.appName}
        </Text>
        <Text variant="bodyLarge" style={styles.tagline}>
          {strings.tagline}
        </Text>
      </View>

      <View style={styles.footer}>
        <ActivityIndicator
          size="small"
          color={NariRakshaColors.white}
          style={styles.loader}
        />
        <Text variant="bodySmall" style={styles.statusText}>
          {strings.splashInitializing}
        </Text>
        <Button
          testID="splash-continue-button"
          mode="text"
          textColor="#BCCCDC"
          onPress={() => navigation.replace('MainTabs')}
          style={styles.skipButton}
        >
          {strings.splashContinue}
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NariRakshaColors.brandNavy,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    color: NariRakshaColors.white,
    fontWeight: '800',
    marginTop: 20,
    letterSpacing: 0.4,
  },
  tagline: {
    color: '#D9E2EC',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 24,
    maxWidth: 300,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 24,
  },
  loader: {
    marginBottom: 10,
  },
  statusText: {
    color: '#9FB3C8',
  },
  skipButton: {
    marginTop: 8,
  },
});
