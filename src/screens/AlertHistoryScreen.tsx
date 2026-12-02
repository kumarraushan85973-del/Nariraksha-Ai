import React, {useCallback, useEffect, useState} from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {Card, Text} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  loadAlertHistory,
  type AlertHistoryItem,
} from '../services/nativeSafetyService';
import {NariRakshaColors} from '../utils/theme';

export function AlertHistoryScreen() {
  const [items, setItems] = useState<AlertHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setItems(await loadAlertHistory());
    } catch (error) {
      Alert.alert(
        'History unavailable',
        error instanceof Error ? error.message : 'Could not load local history.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="history"
            size={30}
            color={NariRakshaColors.brandNavy}
          />
          <View style={styles.headerCopy}>
            <Text variant="headlineSmall" style={styles.title}>SOS history</Text>
            <Text variant="bodySmall" style={styles.subtitle}>
              Local record of SMS drafts opened from this device.
            </Text>
          </View>
        </View>

        {loading ? (
          <Text style={styles.note}>Loading history…</Text>
        ) : items.length === 0 ? (
          <Card mode="outlined" style={styles.card}>
            <Card.Content>
              <Text style={styles.note}>No SOS message drafts have been opened yet.</Text>
            </Card.Content>
          </Card>
        ) : (
          items.map(item => (
            <Card key={item.id} mode="outlined" style={styles.card}>
              <Card.Content>
                <View style={styles.itemHeader}>
                  <Text variant="titleMedium" style={styles.itemTitle}>
                    {item.source === 'voice' ? 'Voice-triggered draft' : 'Manual SOS draft'}
                  </Text>
                  <MaterialCommunityIcons
                    name="message-check-outline"
                    size={22}
                    color={NariRakshaColors.brandTeal}
                  />
                </View>
                <Text variant="bodySmall" style={styles.note}>
                  {new Date(item.createdAt).toLocaleString()}
                </Text>
                <Text variant="bodySmall" style={styles.note}>
                  SMS composer opened — this does not confirm the message was sent.
                </Text>
                <Text variant="bodySmall" style={styles.coordinates}>
                  {item.latitude.toFixed(5)}, {item.longitude.toFixed(5)} (±{Math.round(item.accuracy)} m)
                </Text>
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: NariRakshaColors.surfaceBackground},
  content: {padding: 16, paddingBottom: 32},
  header: {flexDirection: 'row', alignItems: 'center', marginBottom: 18},
  headerCopy: {flex: 1, marginLeft: 12},
  title: {fontWeight: '800', color: NariRakshaColors.brandNavy},
  subtitle: {color: NariRakshaColors.textSecondary, marginTop: 3},
  card: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
    marginBottom: 10,
  },
  itemHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  itemTitle: {fontWeight: '700', color: NariRakshaColors.brandNavy},
  note: {color: NariRakshaColors.textSecondary, lineHeight: 19, marginTop: 6},
  coordinates: {color: NariRakshaColors.brandNavy, marginTop: 8},
});
