import React, {useState} from 'react';
import {Alert, Linking, StyleSheet, View} from 'react-native';
import {Button, Card, Text} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useDashboardStore} from '../hooks/useDashboardStore';
import type {RootStackParamList} from '../types/navigation';
import {
  getDeviceLocation,
  loadTrustedContacts,
  loadAlertHistory,
  saveAlertHistory,
} from '../services/nativeSafetyService';
import {requestLocationPermission} from '../services/permissionsService';
import {NariRakshaColors} from '../utils/theme';
import {getStrings} from '../utils/i18n';

type Props = NativeStackScreenProps<RootStackParamList, 'SOSEmergency'>;

export function SOSEmergencyScreen({navigation, route}: Props) {
  const language = useDashboardStore(state => state.language);
  const strings = getStrings(language);
  const [preparing, setPreparing] = useState(false);
  const [locationText, setLocationText] = useState('Location not requested yet.');

  const handleCall112 = async () => {
    try {
      await Linking.openURL('tel:112');
    } catch {
      Alert.alert('Unable to open phone', 'Please dial 112 manually if you are in immediate danger.');
    }
  };

  const handlePrepareAlert = async () => {
    if (preparing) return;
    setPreparing(true);
    try {
      const contacts = await loadTrustedContacts();
      if (contacts.length === 0) {
        Alert.alert(
          'No trusted contacts',
          'Add at least one trusted contact before preparing an SMS alert.',
        );
        navigation.navigate('MainTabs', {screen: 'EmergencyContacts'});
        return;
      }

      let permission = await useDashboardStore.getState().requestLocationAccess();
      if (permission !== 'granted') {
        permission = await requestLocationPermission();
        await useDashboardStore.getState().refreshPermissions();
      }
      if (permission !== 'granted') {
        Alert.alert(
          'Location permission needed',
          'You can still call 112. Allow location access to include your coordinates in the message.',
        );
        return;
      }

      const location = await getDeviceLocation();
      const mapsUrl = `https://maps.google.com/?q=${location.latitude},${location.longitude}`;
      const isVoiceSource = route.params?.source === 'voice_trigger';
      const source = isVoiceSource ? 'Voice trigger' : 'Manual SOS';
      const message =
        `EMERGENCY: I may need help. This alert was prepared using NariRaksha AI (${source}).\\n` +
        `My location: ${mapsUrl}\\n` +
        `Location accuracy: approximately ${Math.round(location.accuracy)} metres.\\n` +
        'Please try to contact me and call emergency services if needed.';
      const recipients = contacts.map(contact => contact.phone).join(';');
      const smsUrl = `sms:${recipients}?body=${encodeURIComponent(message)}`;
      setLocationText(
        `Coordinates ready: ${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)} (±${Math.round(location.accuracy)} m)`,
      );
      await Linking.openURL(smsUrl);
      const previousHistory = await loadAlertHistory();
      await saveAlertHistory([
        {
          id: String(Date.now()),
          createdAt: new Date().toISOString(),
          source: isVoiceSource ? 'voice' : 'manual',
          latitude: location.latitude,
          longitude: location.longitude,
          accuracy: location.accuracy,
          status: 'sms_draft_opened',
        },
        ...previousHistory,
      ]);
    } catch (error) {
      Alert.alert(
        'Could not prepare alert',
        error instanceof Error ? error.message : 'Please try again or call 112.',
      );
    } finally {
      setPreparing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="alarm-light"
          size={44}
          color={NariRakshaColors.sosRed}
        />
        <Text variant="headlineSmall" style={styles.title}>
          {strings.sosScreen.title}
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          {strings.sosScreen.subtitle}
        </Text>
      </View>

      <Button
        testID="call-112-button"
        mode="contained"
        icon="phone"
        buttonColor={NariRakshaColors.sosRed}
        onPress={handleCall112}
        contentStyle={styles.callButtonContent}
        style={styles.callButton}
      >
        {strings.sosScreen.call112Title}
      </Button>
      <Text variant="bodySmall" style={styles.callNote}>
        Opens the phone dialer. Confirm the call yourself.
      </Text>

      <Button
        mode="contained"
        icon="message-text"
        onPress={handlePrepareAlert}
        loading={preparing}
        disabled={preparing}
        buttonColor={NariRakshaColors.brandTeal}
        contentStyle={styles.callButtonContent}
        style={styles.messageButton}
      >
        Prepare SMS to trusted contacts
      </Button>
      <Text variant="bodySmall" style={styles.callNote}>
        Opens your SMS app with contacts and location filled in. You must review and press Send.
      </Text>

      <Card style={styles.infoCard} mode="outlined">
        <Card.Content>
          <Text variant="titleSmall" style={styles.infoTitle}>
            Location status
          </Text>
          <Text variant="bodyMedium" style={styles.infoBody}>
            {locationText}
          </Text>
          <Text variant="bodySmall" style={styles.disclaimer}>
            NariRaksha AI does not silently send SMS or place calls. If you are in immediate danger, call 112 now.
          </Text>
        </Card.Content>
      </Card>

      <Button
        mode="outlined"
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        {strings.sosScreen.backToDashboard}
      </Button>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NariRakshaColors.surfaceBackground,
    padding: 20,
    justifyContent: 'center',
  },
  header: {alignItems: 'center', marginBottom: 24},
  title: {color: NariRakshaColors.sosRedDark, fontWeight: '800', marginTop: 12},
  subtitle: {
    color: NariRakshaColors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  callButton: {borderRadius: 14},
  messageButton: {borderRadius: 14, marginTop: 8},
  callButtonContent: {paddingVertical: 10},
  callNote: {
    color: NariRakshaColors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
    lineHeight: 18,
  },
  infoCard: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
    marginBottom: 24,
  },
  infoTitle: {color: NariRakshaColors.brandNavy, fontWeight: '700', marginBottom: 6},
  infoBody: {color: NariRakshaColors.textSecondary, lineHeight: 20},
  disclaimer: {color: NariRakshaColors.textMuted, marginTop: 10, lineHeight: 18},
  backButton: {borderColor: NariRakshaColors.brandNavy},
});
