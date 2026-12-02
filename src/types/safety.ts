export type LanguageCode = 'en' | 'hi';

export type PermissionState =
  | 'granted'
  | 'denied'
  | 'blocked'
  | 'unavailable'
  | 'checking';

export type ProtectionState = 'inactive' | 'manual_ready';

export interface DashboardSnapshot {
  language: LanguageCode;
  protectionState: ProtectionState;
  voiceModelReady: boolean;
  trustedContactsCount: number;
  micPermission: PermissionState;
  locationPermission: PermissionState;
  lastPermissionCheckAt: string | null;
}
