import { Linking, PermissionsAndroid, Platform } from 'react-native';
import type { PermissionState } from '../types/safety';

async function checkAndroidPermission(
  permission: (typeof PermissionsAndroid.PERMISSIONS)[keyof typeof PermissionsAndroid.PERMISSIONS],
): Promise<PermissionState> {
  if (Platform.OS !== 'android') {
    return 'unavailable';
  }
  try {
    const granted = await PermissionsAndroid.check(permission);
    return granted ? 'granted' : 'denied';
  } catch {
    return 'unavailable';
  }
}

async function requestAndroidPermission(
  permission: (typeof PermissionsAndroid.PERMISSIONS)[keyof typeof PermissionsAndroid.PERMISSIONS],
  rationale: {
    title: string;
    message: string;
    buttonPositive: string;
    buttonNegative: string;
  },
): Promise<PermissionState> {
  if (Platform.OS !== 'android') {
    return 'unavailable';
  }
  try {
    const result = await PermissionsAndroid.request(permission, rationale);
    if (result === PermissionsAndroid.RESULTS.GRANTED) {
      return 'granted';
    }
    if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      return 'blocked';
    }
    return 'denied';
  } catch {
    return 'unavailable';
  }
}

export function checkMicrophonePermission(): Promise<PermissionState> {
  return checkAndroidPermission(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO);
}

export function requestMicrophonePermission(): Promise<PermissionState> {
  return requestAndroidPermission(
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    {
      title: 'Microphone Permission',
      message:
        'NariRaksha AI needs microphone access for offline Voice SOS keyword detection when protection is started.',
      buttonPositive: 'Allow',
      buttonNegative: 'Not Now',
    },
  );
}

export function checkLocationPermission(): Promise<PermissionState> {
  return checkAndroidPermission(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  );
}

export function requestLocationPermission(): Promise<PermissionState> {
  return requestAndroidPermission(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    {
      title: 'Location Permission',
      message:
        'NariRaksha AI uses your location during an emergency SOS so trusted contacts receive accurate coordinates.',
      buttonPositive: 'Allow',
      buttonNegative: 'Not Now',
    },
  );
}

export async function openAppSystemSettings(): Promise<void> {
  await Linking.openSettings();
}
