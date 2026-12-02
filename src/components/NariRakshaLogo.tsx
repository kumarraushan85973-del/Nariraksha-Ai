import React from 'react';
import { StyleSheet, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { NariRakshaColors } from '../utils/theme';

interface NariRakshaLogoProps {
  size?: 'sm' | 'lg';
}

export function NariRakshaLogo({ size = 'sm' }: NariRakshaLogoProps) {
  const outerSize = size === 'lg' ? 96 : 44;
  const innerSize = size === 'lg' ? 76 : 34;
  const iconSize = size === 'lg' ? 44 : 20;

  return (
    <View
      testID="nariraksha-logo"
      style={[
        styles.outerRing,
        {
          width: outerSize,
          height: outerSize,
          borderRadius: outerSize / 2,
        },
      ]}
    >
      <View
        style={[
          styles.innerShield,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
          },
        ]}
      >
        <MaterialCommunityIcons
          name="shield-account"
          size={iconSize}
          color={NariRakshaColors.white}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerRing: {
    backgroundColor: NariRakshaColors.sosRedSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: NariRakshaColors.sosRed,
  },
  innerShield: {
    backgroundColor: NariRakshaColors.brandNavy,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
