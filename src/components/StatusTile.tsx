import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { NariRakshaColors } from '../utils/theme';

export type StatusTone = 'positive' | 'warning' | 'danger' | 'neutral';

interface StatusTileProps {
  title: string;
  value: string;
  subtitle?: string;
  iconName: string;
  tone?: StatusTone;
  onPress?: () => void;
  testID?: string;
}

const TONE_COLORS: Record<
  StatusTone,
  { badgeBg: string; iconColor: string; valueColor: string }
> = {
  positive: {
    badgeBg: NariRakshaColors.brandTealSoft,
    iconColor: NariRakshaColors.brandTeal,
    valueColor: NariRakshaColors.brandTeal,
  },
  warning: {
    badgeBg: NariRakshaColors.warningAmberSoft,
    iconColor: NariRakshaColors.warningAmber,
    valueColor: NariRakshaColors.warningAmber,
  },
  danger: {
    badgeBg: NariRakshaColors.sosRedSoft,
    iconColor: NariRakshaColors.sosRed,
    valueColor: NariRakshaColors.sosRedDark,
  },
  neutral: {
    badgeBg: '#EBF0F5',
    iconColor: NariRakshaColors.brandNavy,
    valueColor: NariRakshaColors.textSecondary,
  },
};

export function StatusTile({
  title,
  value,
  subtitle,
  iconName,
  tone = 'neutral',
  onPress,
  testID,
}: StatusTileProps) {
  const palette = TONE_COLORS[tone];

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'summary'}
      accessibilityLabel={`${title}: ${value}`}
      style={({ pressed }) => [
        styles.card,
        pressed && onPress ? styles.pressed : null,
      ]}
    >
      <View style={styles.row}>
        <View style={[styles.iconBox, { backgroundColor: palette.badgeBg }]}>
          <MaterialCommunityIcons
            name={iconName}
            size={22}
            color={palette.iconColor}
          />
        </View>
        <View style={styles.content}>
          <Text variant="labelMedium" style={styles.title}>
            {title}
          </Text>
          <Text
            variant="titleSmall"
            style={[styles.value, { color: palette.valueColor }]}
          >
            {value}
          </Text>
          {subtitle ? (
            <Text variant="bodySmall" style={styles.subtitle}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {onPress ? (
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color={NariRakshaColors.textMuted}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NariRakshaColors.surfaceCard,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: NariRakshaColors.borderSubtle,
    marginBottom: 10,
  },
  pressed: {
    opacity: 0.85,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    color: NariRakshaColors.textSecondary,
    marginBottom: 2,
  },
  value: {
    fontWeight: '700',
  },
  subtitle: {
    color: NariRakshaColors.textMuted,
    marginTop: 2,
  },
});
