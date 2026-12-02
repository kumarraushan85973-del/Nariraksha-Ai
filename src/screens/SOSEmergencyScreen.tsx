import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useDashboardStore } from '../hooks/useDashboardStore';
import type { RootStackParamList } from '../types/navigation';
import { getStrings } from '../utils/i18n';
import { NariRakshaColors } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SOSEmergency'>;

export function SOSEmergencyScreen({ navigation }: Props) {
  const language = useDashboardStore(state => state.language);
  const strings = getStrings(language);

  const handleCall112 = async () => {
    await Linking.openURL('tel:112');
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
        {strings.sosScreen.call112Subtitle}
      </Text>

      <Card style={styles.infoCard} mode="outlined">
        <Card.Content>
          <Text variant="titleSmall" style={styles.infoTitle}>
            {strings.sosScreen.engineStatusTitle}
          </Text>
          <Text variant="bodyMedium" style={styles.infoBody}>
            {strings.sosScreen.engineStatusBody}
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
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    color: NariRakshaColors.sosRedDark,
    fontWeight: '800',
    marginTop: 12,
  },
  subtitle: {
    color: NariRakshaColors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  callButton: {
    borderRadius: 14,
  },
  callButtonContent: {
    paddingVertical: 10,
  },
  callNote: {
    color: NariRakshaColors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  infoCard: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
    marginBottom: 24,
  },
  infoTitle: {
    color: NariRakshaColors.brandNavy,
    fontWeight: '700',
    marginBottom: 6,
  },
  infoBody: {
    color: NariRakshaColors.textSecondary,
    lineHeight: 20,
  },
  backButton: {
    borderColor: NariRakshaColors.brandNavy,
  },
});
