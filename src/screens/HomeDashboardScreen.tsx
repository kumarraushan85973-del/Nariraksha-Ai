import React, { useEffect } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Button, Chip, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { NariRakshaLogo } from '../components/NariRakshaLogo';
import { StatusTile, type StatusTone } from '../components/StatusTile';
import { useDashboardStore } from '../hooks/useDashboardStore';
import { openAppSystemSettings } from '../services/permissionsService';
import { loadTrustedContacts } from '../services/nativeSafetyService';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../types/navigation';
import type { PermissionState } from '../types/safety';
import { getStrings } from '../utils/i18n';
import { NariRakshaColors } from '../utils/theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'HomeDashboard'>,
  NativeStackScreenProps<RootStackParamList>
>;

function mapPermissionDisplay(
  permission: PermissionState,
  strings: ReturnType<typeof getStrings>,
): { label: string; tone: StatusTone; subtitle?: string } {
  switch (permission) {
    case 'granted':
      return {
        label: strings.dashboard.permissionGranted,
        tone: 'positive',
      };
    case 'blocked':
      return {
        label: strings.dashboard.permissionBlocked,
        tone: 'danger',
        subtitle: strings.dashboard.tapToGrant,
      };
    case 'denied':
      return {
        label: strings.dashboard.permissionDenied,
        tone: 'warning',
        subtitle: strings.dashboard.tapToGrant,
      };
    case 'checking':
      return {
        label: strings.dashboard.permissionChecking,
        tone: 'neutral',
      };
    default:
      return {
        label: strings.dashboard.permissionUnavailable,
        tone: 'neutral',
      };
  }
}

export function HomeDashboardScreen({ navigation }: Props) {
  const {
    language,
    protectionState,
    voiceModelReady,
    trustedContactsCount,
    micPermission,
    locationPermission,
    toggleLanguage,
    startProtection,
    stopProtection,
    refreshPermissions,
    setTrustedContactsCount,
    requestMicPermission,
    requestLocationAccess,
  } = useDashboardStore();

  const strings = getStrings(language);
  const isArmed = protectionState === 'manual_ready';

  useEffect(() => {
    refreshPermissions();
    loadTrustedContacts()
      .then(contacts => setTrustedContactsCount(contacts.length))
      .catch(() => setTrustedContactsCount(0));
  }, [refreshPermissions, setTrustedContactsCount]);

  const micDisplay = mapPermissionDisplay(micPermission, strings);
  const gpsDisplay = mapPermissionDisplay(locationPermission, strings);

  const handleMicPress = async () => {
    if (micPermission === 'blocked') {
      await openAppSystemSettings();
      return;
    }
    if (micPermission !== 'granted') {
      await requestMicPermission();
    }
  };

  const handleGpsPress = async () => {
    if (locationPermission === 'blocked') {
      await openAppSystemSettings();
      return;
    }
    if (locationPermission !== 'granted') {
      await requestLocationAccess();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Logo & Bilingual Switcher */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <NariRakshaLogo size="sm" />
            <View style={styles.brandTextWrap}>
              <Text variant="titleLarge" style={styles.brandTitle}>
                {strings.appName}
              </Text>
              <Text variant="bodySmall" style={styles.brandSubtitle}>
                {strings.tagline}
              </Text>
            </View>
          </View>
          <Chip
            testID="language-toggle-chip"
            mode="outlined"
            onPress={toggleLanguage}
            compact
            style={styles.langChip}
            textStyle={styles.langChipText}
          >
            {language === 'en' ? 'EN / हिं' : 'हिं / EN'}
          </Chip>
        </View>

        {/* Protection Status Banner */}
        <View
          testID="protection-status-banner"
          style={[
            styles.statusBanner,
            isArmed ? styles.statusBannerArmed : styles.statusBannerInactive,
          ]}
        >
          <View style={styles.statusBannerRow}>
            <MaterialCommunityIcons
              name={isArmed ? 'shield-check' : 'shield-off-outline'}
              size={26}
              color={
                isArmed
                  ? NariRakshaColors.brandTeal
                  : NariRakshaColors.brandNavy
              }
            />
            <View style={styles.statusBannerCopy}>
              <Text variant="titleMedium" style={styles.statusBannerTitle}>
                {isArmed
                  ? strings.dashboard.protectionActive
                  : strings.dashboard.protectionInactive}
              </Text>
              <Text variant="bodySmall" style={styles.statusBannerDetail}>
                {isArmed
                  ? strings.dashboard.protectionActiveDetail
                  : strings.dashboard.protectionInactiveDetail}
              </Text>
            </View>
          </View>

          <View style={styles.protectionControls}>
            <Button
              testID="start-protection-button"
              mode="contained"
              icon="shield-play"
              disabled={isArmed}
              onPress={startProtection}
              buttonColor={NariRakshaColors.brandTeal}
              style={styles.controlButton}
            >
              {strings.dashboard.startProtection}
            </Button>
            <Button
              testID="stop-protection-button"
              mode="outlined"
              icon="shield-stop"
              disabled={!isArmed}
              onPress={stopProtection}
              textColor={NariRakshaColors.sosRed}
              style={styles.controlButton}
            >
              {strings.dashboard.stopProtection}
            </Button>
          </View>
        </View>

        {/* Large One-Touch SOS Button */}
        <View style={styles.sosContainer}>
          <Pressable
            testID="home-sos-button"
            accessibilityRole="button"
            accessibilityLabel={strings.dashboard.sosButtonTitle}
            onPress={() =>
              navigation.navigate('SOSEmergency', { source: 'manual_button' })
            }
            style={({ pressed }) => [
              styles.sosOuterRing,
              pressed ? styles.sosPressed : null,
            ]}
          >
            <View style={styles.sosInnerCircle}>
              <MaterialCommunityIcons
                name="alarm-light"
                size={40}
                color={NariRakshaColors.white}
              />
              <Text variant="titleLarge" style={styles.sosButtonText}>
                {strings.dashboard.sosButtonTitle}
              </Text>
              <Text variant="labelSmall" style={styles.sosButtonSubtext}>
                {strings.dashboard.sosButtonSubtitle}
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Live Safety Readiness Status Grid */}
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {strings.dashboard.sectionStatus}
        </Text>

        <StatusTile
          testID="status-voice-activation"
          title={strings.dashboard.voiceActivationLabel}
          value={
            voiceModelReady
              ? 'Edge AI Ready'
              : strings.dashboard.voiceActivationPending
          }
          iconName="microphone-message"
          tone={voiceModelReady ? 'positive' : 'neutral'}
          onPress={() => navigation.navigate('VoiceKeywordSetup')}
        />

        <StatusTile
          testID="status-trusted-contacts"
          title={strings.dashboard.trustedContactsLabel}
          value={
            trustedContactsCount === 0
              ? strings.dashboard.trustedContactsZero
              : `${trustedContactsCount}`
          }
          iconName="account-group"
          tone={trustedContactsCount > 0 ? 'positive' : 'warning'}
          onPress={() => navigation.navigate('EmergencyContacts')}
        />

        <StatusTile
          testID="status-gps"
          title={strings.dashboard.gpsStatusLabel}
          value={gpsDisplay.label}
          subtitle={gpsDisplay.subtitle ?? strings.dashboard.gpsCoordinatesNote}
          iconName="map-marker-radius"
          tone={gpsDisplay.tone}
          onPress={handleGpsPress}
        />

        <StatusTile
          testID="status-mic-permission"
          title={strings.dashboard.micPermissionLabel}
          value={micDisplay.label}
          subtitle={micDisplay.subtitle}
          iconName="microphone"
          tone={micDisplay.tone}
          onPress={handleMicPress}
        />

        <StatusTile
          testID="status-contact-delivery"
          title={strings.dashboard.contactDeliveryLabel}
          value={strings.dashboard.contactDeliveryUnconfigured}
          iconName="bell-alert-outline"
          tone="neutral"
          onPress={() => navigation.navigate('EmergencyContacts')}
        />

        {/* Quick Modules */}
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {strings.dashboard.sectionQuickActions}
        </Text>

        <View style={styles.quickGrid}>
          <Button
            mode="outlined"
            icon="waveform"
            onPress={() => navigation.navigate('VoiceKeywordSetup')}
            style={styles.quickButton}
            contentStyle={styles.quickButtonContent}
          >
            {strings.dashboard.quickVoiceSetup}
          </Button>
          <Button
            mode="outlined"
            icon="microphone-check"
            onPress={() => navigation.navigate('VoiceKeywordTest')}
            style={styles.quickButton}
            contentStyle={styles.quickButtonContent}
          >
            {strings.dashboard.quickVoiceTest}
          </Button>
          <Button
            mode="outlined"
            icon="map-marker-path"
            onPress={() => navigation.navigate('LiveLocationSharing')}
            style={styles.quickButton}
            contentStyle={styles.quickButtonContent}
          >
            {strings.dashboard.quickLocationShare}
          </Button>
          <Button
            mode="outlined"
            icon="robot-happy-outline"
            onPress={() => navigation.navigate('AIAssistant')}
            style={styles.quickButton}
            contentStyle={styles.quickButtonContent}
          >
            {strings.dashboard.quickAiAssistant}
          </Button>
          <Button
            mode="outlined"
            icon="video-outline"
            onPress={() => navigation.navigate('EvidenceSettings')}
            style={styles.quickButton}
            contentStyle={styles.quickButtonContent}
          >
            {strings.dashboard.quickEvidenceSettings}
          </Button>
        </View>

        {/* Honest Phase 1 Foundation Notice */}
        <View style={styles.noticeCard}>
          <Text variant="labelLarge" style={styles.noticeTitle}>
            {strings.dashboard.phase1NoticeTitle}
          </Text>
          <Text variant="bodySmall" style={styles.noticeBody}>
            {strings.dashboard.phase1NoticeBody}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: NariRakshaColors.surfaceBackground,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  brandTextWrap: {
    marginLeft: 12,
    flex: 1,
  },
  brandTitle: {
    fontWeight: '800',
    color: NariRakshaColors.brandNavy,
  },
  brandSubtitle: {
    color: NariRakshaColors.textSecondary,
  },
  langChip: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
  },
  langChipText: {
    fontWeight: '700',
    color: NariRakshaColors.brandNavy,
  },
  statusBanner: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    marginBottom: 18,
  },
  statusBannerInactive: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
  },
  statusBannerArmed: {
    backgroundColor: NariRakshaColors.brandTealSoft,
    borderColor: NariRakshaColors.brandTeal,
  },
  statusBannerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  statusBannerCopy: {
    flex: 1,
    marginLeft: 12,
  },
  statusBannerTitle: {
    fontWeight: '700',
    color: NariRakshaColors.brandNavy,
  },
  statusBannerDetail: {
    color: NariRakshaColors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  protectionControls: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  controlButton: {
    flex: 1,
  },
  sosContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  sosOuterRing: {
    width: 196,
    height: 196,
    borderRadius: 98,
    backgroundColor: NariRakshaColors.sosRedSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#EF9A9A',
  },
  sosPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
  },
  sosInnerCircle: {
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: NariRakshaColors.sosRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    elevation: 5,
  },
  sosButtonText: {
    color: NariRakshaColors.white,
    fontWeight: '900',
    marginTop: 6,
    textAlign: 'center',
    letterSpacing: 0.6,
  },
  sosButtonSubtext: {
    color: '#FFEBEE',
    textAlign: 'center',
    marginTop: 4,
  },
  sectionTitle: {
    fontWeight: '700',
    color: NariRakshaColors.brandNavy,
    marginTop: 14,
    marginBottom: 10,
  },
  quickGrid: {
    gap: 8,
  },
  quickButton: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
  },
  quickButtonContent: {
    justifyContent: 'flex-start',
    paddingVertical: 4,
  },
  noticeCard: {
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#EBF0F5',
    borderWidth: 1,
    borderColor: NariRakshaColors.borderSubtle,
  },
  noticeTitle: {
    color: NariRakshaColors.brandNavy,
    fontWeight: '700',
    marginBottom: 4,
  },
  noticeBody: {
    color: NariRakshaColors.textSecondary,
    lineHeight: 18,
  },
});
