import React, {useCallback, useEffect, useState} from 'react';
import {Alert, ScrollView, StyleSheet, TextInput, View} from 'react-native';
import {Button, Card, Text} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  loadTrustedContacts,
  saveTrustedContacts,
  type TrustedContact,
} from '../services/nativeSafetyService';
import {NariRakshaColors} from '../utils/theme';
import {useDashboardStore} from '../hooks/useDashboardStore';

export function EmergencyContactsScreen() {
  const [contacts, setContacts] = useState<TrustedContact[]>([]);
  const setTrustedContactsCount = useDashboardStore(state => state.setTrustedContactsCount);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const refreshContacts = useCallback(async () => {
    try {
      const savedContacts = await loadTrustedContacts();
      setContacts(savedContacts);
      setTrustedContactsCount(savedContacts.length);
    } catch (error) {
      Alert.alert(
        'Contacts unavailable',
        error instanceof Error ? error.message : 'Could not load contacts.',
      );
    } finally {
      setLoading(false);
    }
  }, [setTrustedContactsCount]);

  useEffect(() => {
    refreshContacts();
  }, [refreshContacts]);

  const persist = async (next: TrustedContact[]) => {
    setSaving(true);
    try {
      await saveTrustedContacts(next);
      setContacts(next);
      setTrustedContactsCount(next.length);
    } catch (error) {
      Alert.alert(
        'Save failed',
        error instanceof Error ? error.message : 'Could not save contacts.',
      );
    } finally {
      setSaving(false);
    }
  };

  const addContact = async () => {
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!cleanName) {
      Alert.alert('Name required', 'Enter the contact name.');
      return;
    }
    if (!/^\+?[0-9]{10,15}$/.test(cleanPhone)) {
      Alert.alert(
        'Invalid phone number',
        'Enter 10 to 15 digits. You may include a leading + and country code.',
      );
      return;
    }
    if (contacts.some(contact => contact.phone === cleanPhone)) {
      Alert.alert('Already added', 'This phone number is already saved.');
      return;
    }
    const next = [
      ...contacts,
      {id: `${Date.now()}`, name: cleanName, phone: cleanPhone},
    ];
    await persist(next);
    setName('');
    setPhone('');
  };

  const removeContact = (contact: TrustedContact) => {
    Alert.alert(
      'Remove trusted contact?',
      `Remove ${contact.name} from your emergency contacts?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () =>
            persist(contacts.filter(item => item.id !== contact.id)),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headingRow}>
          <MaterialCommunityIcons
            name="account-group"
            size={30}
            color={NariRakshaColors.brandNavy}
          />
          <View style={styles.headingCopy}>
            <Text variant="headlineSmall" style={styles.title}>
              Trusted contacts
            </Text>
            <Text variant="bodySmall" style={styles.subtitle}>
              Add people you want to contact in an emergency.
            </Text>
          </View>
        </View>

        <Card mode="outlined" style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.cardTitle}>
              Add a contact
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Contact name"
              autoCapitalize="words"
              style={styles.input}
              accessibilityLabel="Contact name"
            />
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="Phone number (include country code if needed)"
              keyboardType="phone-pad"
              style={styles.input}
              accessibilityLabel="Contact phone number"
            />
            <Button
              mode="contained"
              icon="account-plus"
              onPress={addContact}
              loading={saving}
              disabled={saving}
              buttonColor={NariRakshaColors.brandTeal}
            >
              Save contact
            </Button>
          </Card.Content>
        </Card>

        <Text variant="titleMedium" style={styles.listTitle}>
          Saved contacts ({contacts.length})
        </Text>

        {loading ? (
          <Text style={styles.emptyText}>Loading contacts…</Text>
        ) : contacts.length === 0 ? (
          <Card mode="outlined" style={styles.card}>
            <Card.Content>
              <Text style={styles.emptyText}>
                No trusted contacts saved yet. Add at least one person.
              </Text>
            </Card.Content>
          </Card>
        ) : (
          contacts.map(contact => (
            <Card key={contact.id} mode="outlined" style={styles.contactCard}>
              <Card.Content style={styles.contactRow}>
                <View style={styles.contactCopy}>
                  <Text variant="titleMedium" style={styles.contactName}>
                    {contact.name}
                  </Text>
                  <Text variant="bodyMedium" style={styles.contactPhone}>
                    {contact.phone}
                  </Text>
                </View>
                <Button
                  compact
                  textColor={NariRakshaColors.sosRed}
                  onPress={() => removeContact(contact)}
                  accessibilityLabel={`Remove ${contact.name}`}
                >
                  Remove
                </Button>
              </Card.Content>
            </Card>
          ))
        )}

        <Text variant="bodySmall" style={styles.note}>
          Contacts are stored on this device. Adding a contact does not send
          them a message or notify them automatically.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: NariRakshaColors.surfaceBackground},
  content: {padding: 16, paddingBottom: 32},
  headingRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 18},
  headingCopy: {flex: 1, marginLeft: 12},
  title: {fontWeight: '800', color: NariRakshaColors.brandNavy},
  subtitle: {color: NariRakshaColors.textSecondary, marginTop: 3},
  card: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
    marginBottom: 18,
  },
  cardTitle: {fontWeight: '700', color: NariRakshaColors.brandNavy, marginBottom: 12},
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: NariRakshaColors.borderSubtle,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 12,
    color: NariRakshaColors.brandNavy,
  },
  listTitle: {fontWeight: '700', color: NariRakshaColors.brandNavy, marginBottom: 10},
  emptyText: {color: NariRakshaColors.textSecondary, lineHeight: 20},
  contactCard: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
    marginBottom: 8,
  },
  contactRow: {flexDirection: 'row', alignItems: 'center'},
  contactCopy: {flex: 1},
  contactName: {fontWeight: '700', color: NariRakshaColors.brandNavy},
  contactPhone: {color: NariRakshaColors.textSecondary, marginTop: 3},
  note: {color: NariRakshaColors.textMuted, lineHeight: 18, marginTop: 8},
});
