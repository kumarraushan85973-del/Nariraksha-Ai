import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Chip, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { NariRakshaColors } from '../utils/theme';

interface ModuleSetupScreenProps {
  title: string;
  phaseLabel: string;
  description: string;
  requirements: string[];
  iconName: string;
}

export function ModuleSetupScreen({
  title,
  phaseLabel,
  description,
  requirements,
  iconName,
}: ModuleSetupScreenProps) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons
            name={iconName}
            size={32}
            color={NariRakshaColors.brandNavy}
          />
        </View>
        <Chip mode="flat" style={styles.phaseChip} textStyle={styles.phaseText}>
          {phaseLabel}
        </Chip>
        <Text variant="headlineSmall" style={styles.title}>
          {title}
        </Text>
        <Text variant="bodyMedium" style={styles.description}>
          {description}
        </Text>
      </View>

      <Card style={styles.card} mode="outlined">
        <Card.Content>
          <Text variant="titleSmall" style={styles.listHeading}>
            Planned Module Scope
          </Text>
          {requirements.map(item => (
            <View key={item} style={styles.listRow}>
              <MaterialCommunityIcons
                name="checkbox-blank-circle-outline"
                size={16}
                color={NariRakshaColors.textMuted}
              />
              <Text variant="bodyMedium" style={styles.listText}>
                {item}
              </Text>
            </View>
          ))}
        </Card.Content>
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NariRakshaColors.surfaceBackground,
    padding: 20,
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#DCE6F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  phaseChip: {
    backgroundColor: NariRakshaColors.warningAmberSoft,
    marginBottom: 10,
  },
  phaseText: {
    color: NariRakshaColors.warningAmber,
    fontWeight: '700',
  },
  title: {
    color: NariRakshaColors.brandNavy,
    fontWeight: '800',
  },
  description: {
    color: NariRakshaColors.textSecondary,
    marginTop: 6,
    lineHeight: 20,
  },
  card: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderColor: NariRakshaColors.borderSubtle,
  },
  listHeading: {
    color: NariRakshaColors.brandNavy,
    fontWeight: '700',
    marginBottom: 10,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  listText: {
    color: NariRakshaColors.textSecondary,
    marginLeft: 10,
    flex: 1,
  },
});
