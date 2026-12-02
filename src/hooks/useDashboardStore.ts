import { create } from 'zustand';
import {
  checkLocationPermission,
  checkMicrophonePermission,
  requestLocationPermission,
  requestMicrophonePermission,
} from '../services/permissionsService';
import type {
  LanguageCode,
  PermissionState,
  ProtectionState,
} from '../types/safety';

export interface DashboardStoreState {
  language: LanguageCode;
  protectionState: ProtectionState;
  voiceModelReady: boolean;
  trustedContactsCount: number;
  micPermission: PermissionState;
  locationPermission: PermissionState;
  lastPermissionCheckAt: string | null;
  setLanguage: (language: LanguageCode) => void;
  toggleLanguage: () => void;
  setTrustedContactsCount: (count: number) => void;
  startProtection: () => void;
  stopProtection: () => void;
  refreshPermissions: () => Promise<void>;
  requestMicPermission: () => Promise<PermissionState>;
  requestLocationAccess: () => Promise<PermissionState>;
}

export const useDashboardStore = create<DashboardStoreState>(set => ({
  language: 'en',
  protectionState: 'inactive',
  voiceModelReady: false,
  trustedContactsCount: 0,
  micPermission: 'checking',
  locationPermission: 'checking',
  lastPermissionCheckAt: null,

  setLanguage: language => set({ language }),
  toggleLanguage: () =>
    set(state => ({ language: state.language === 'en' ? 'hi' : 'en' })),
  setTrustedContactsCount: count =>
    set({ trustedContactsCount: Math.max(0, count) }),

  // This state means the manual SOS controls are ready. It does NOT mean
  // background voice monitoring is running.
  startProtection: () => set({ protectionState: 'manual_ready' }),
  stopProtection: () => set({ protectionState: 'inactive' }),

  refreshPermissions: async () => {
    const [micPermission, locationPermission] = await Promise.all([
      checkMicrophonePermission(),
      checkLocationPermission(),
    ]);
    set({
      micPermission,
      locationPermission,
      lastPermissionCheckAt: new Date().toISOString(),
    });
  },

  requestMicPermission: async () => {
    const micPermission = await requestMicrophonePermission();
    set({
      micPermission,
      lastPermissionCheckAt: new Date().toISOString(),
    });
    return micPermission;
  },

  requestLocationAccess: async () => {
    const locationPermission = await requestLocationPermission();
    set({
      locationPermission,
      lastPermissionCheckAt: new Date().toISOString(),
    });
    return locationPermission;
  },
}));
