import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  HomeDashboard: undefined;
  StartProtection: undefined;
  EmergencyContacts: undefined;
  AlertHistory: undefined;
  PrivacySettings: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  SOSEmergency: { source?: 'manual_button' | 'voice_trigger' } | undefined;
  VoiceKeywordSetup: undefined;
  VoiceKeywordTest: undefined;
  LiveLocationSharing: undefined;
  AIAssistant: undefined;
  EvidenceSettings: undefined;
};
