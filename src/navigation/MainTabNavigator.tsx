import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDashboardStore } from '../hooks/useDashboardStore';
import { EmergencyContactsScreen } from '../screens/EmergencyContactsScreen';
import { AlertHistoryScreen } from '../screens/AlertHistoryScreen';
import { HomeDashboardScreen } from '../screens/HomeDashboardScreen';
import {
  PrivacySettingsPlaceholder,
  StartProtectionPlaceholder,
} from '../screens/PlaceholderRoutes';
import type { MainTabParamList } from '../types/navigation';
import { getStrings } from '../utils/i18n';
import { NariRakshaColors } from '../utils/theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

function renderTabIcon(name: string) {
  return ({ color, size }: { color: string; size: number }) => (
    <MaterialCommunityIcons name={name} color={color} size={size} />
  );
}

export function MainTabNavigator() {
  const language = useDashboardStore(state => state.language);
  const strings = getStrings(language);

  return (
    <Tab.Navigator
      initialRouteName="HomeDashboard"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: NariRakshaColors.brandNavy,
        tabBarInactiveTintColor: NariRakshaColors.textMuted,
        tabBarStyle: {
          backgroundColor: NariRakshaColors.surfaceCard,
          borderTopColor: NariRakshaColors.borderSubtle,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="HomeDashboard"
        component={HomeDashboardScreen}
        options={{
          title: strings.tabs.home,
          tabBarIcon: renderTabIcon('home-variant'),
        }}
      />
      <Tab.Screen
        name="StartProtection"
        component={StartProtectionPlaceholder}
        options={{
          title: strings.tabs.protection,
          tabBarIcon: renderTabIcon('shield-check'),
        }}
      />
      <Tab.Screen
        name="EmergencyContacts"
        component={EmergencyContactsScreen}
        options={{
          title: strings.tabs.contacts,
          tabBarIcon: renderTabIcon('account-group'),
        }}
      />
      <Tab.Screen
        name="AlertHistory"
        component={AlertHistoryScreen}
        options={{
          title: strings.tabs.history,
          tabBarIcon: renderTabIcon('history'),
        }}
      />
      <Tab.Screen
        name="PrivacySettings"
        component={PrivacySettingsPlaceholder}
        options={{
          title: strings.tabs.settings,
          tabBarIcon: renderTabIcon('lock-check'),
        }}
      />
    </Tab.Navigator>
  );
}
