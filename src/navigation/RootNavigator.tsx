import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  AIAssistantPlaceholder,
  AuthScreenPlaceholder,
  EvidenceSettingsPlaceholder,
  LiveLocationSharingPlaceholder,
  VoiceKeywordSetupPlaceholder,
  VoiceKeywordTestPlaceholder,
} from '../screens/PlaceholderRoutes';
import { SOSEmergencyScreen } from '../screens/SOSEmergencyScreen';
import { SplashScreen } from '../screens/SplashScreen';
import type { RootStackParamList } from '../types/navigation';
import { NariRakshaColors } from '../utils/theme';
import { MainTabNavigator } from './MainTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: { backgroundColor: NariRakshaColors.surfaceCard },
          headerTintColor: NariRakshaColors.brandNavy,
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Auth"
          component={AuthScreenPlaceholder}
          options={{ title: 'Account & Sign In' }}
        />
        <Stack.Screen
          name="MainTabs"
          component={MainTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SOSEmergency"
          component={SOSEmergencyScreen}
          options={{
            title: 'SOS Emergency',
            headerStyle: { backgroundColor: NariRakshaColors.sosRed },
            headerTintColor: NariRakshaColors.white,
          }}
        />
        <Stack.Screen
          name="VoiceKeywordSetup"
          component={VoiceKeywordSetupPlaceholder}
          options={{ title: 'Voice Keyword Setup' }}
        />
        <Stack.Screen
          name="VoiceKeywordTest"
          component={VoiceKeywordTestPlaceholder}
          options={{ title: 'Voice Keyword Test' }}
        />
        <Stack.Screen
          name="LiveLocationSharing"
          component={LiveLocationSharingPlaceholder}
          options={{ title: 'Live Location Sharing' }}
        />
        <Stack.Screen
          name="AIAssistant"
          component={AIAssistantPlaceholder}
          options={{ title: 'AI Voice Assistant' }}
        />
        <Stack.Screen
          name="EvidenceSettings"
          component={EvidenceSettingsPlaceholder}
          options={{ title: 'Evidence Recording' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
