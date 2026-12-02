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
        'NariRaksha AI needs microphone access only when you explicitly start voice protection.',
      buttonPositive: 'Allow',
      buttonNegative: 'Not Now',
    },
  );
}

export async function checkLocationPermission(): Promise<PermissionState> {
  if (Platform.OS !== 'android') {
    return 'unavailable';
  }
  try {
    const [fine, coarse] = await Promise.all([
      PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION),
      PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION),
    ]);
    return fine || coarse ? 'granted' : 'denied';
  } catch {
    return 'unavailable';
  }
}

export async function requestLocationPermission(): Promise<PermissionState> {
  if (Platform.OS !== 'android') {
    return 'unavailable';
  }
  try {
    const result = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
    ], {
      title: 'Location Permission',
      message:
        'NariRaksha AI uses your device location when you prepare an emergency SOS message.',
      buttonPositive: 'Allow',
      buttonNegative: 'Not Now',
    });
    if (
      result[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === PermissionsAndroid.RESULTS.GRANTED ||
      result[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION] === PermissionsAndroid.RESULTS.GRANTED
    ) {
      return 'granted';
    }
    if (
      result[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN &&
      result[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION] === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
    ) {
      return 'blocked';
    }
    return 'denied';
  } catch {
    return 'unavailable';
  }
}

export async function openAppSystemSettings(): Promise<void> {
  await Linking.openSettings();
}
