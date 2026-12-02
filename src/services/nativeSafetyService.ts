import {NativeModules, Platform} from 'react-native';

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
}

export interface DeviceLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

interface NariRakshaNativeBridge {
  getContacts(): Promise<string>;
  saveContacts(json: string): Promise<boolean>;
  getCurrentLocation(): Promise<DeviceLocation>;
  getAlertHistory(): Promise<string>;
  saveAlertHistory(json: string): Promise<boolean>;
}

const nativeBridge = NativeModules.NariRakshaNative as
  | NariRakshaNativeBridge
  | undefined;

function getBridge(): NariRakshaNativeBridge {
  if (Platform.OS !== 'android' || !nativeBridge) {
    throw new Error('NariRaksha native Android module is not available.');
  }
  return nativeBridge;
}

export async function loadTrustedContacts(): Promise<TrustedContact[]> {
  const raw = await getBridge().getContacts();
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    return [];
  }
  return parsed.filter(
    (item): item is TrustedContact =>
      Boolean(
        item &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.phone === 'string',
      ),
  );
}

export async function saveTrustedContacts(
  contacts: TrustedContact[],
): Promise<void> {
  await getBridge().saveContacts(JSON.stringify(contacts));
}

export async function getDeviceLocation(): Promise<DeviceLocation> {
  return getBridge().getCurrentLocation();
}

export interface AlertHistoryItem {
  id: string;
  createdAt: string;
  source: 'manual' | 'voice';
  latitude: number;
  longitude: number;
  accuracy: number;
  status: 'sms_draft_opened';
}

export async function loadAlertHistory(): Promise<AlertHistoryItem[]> {
  const raw = await getBridge().getAlertHistory();
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    return [];
  }
  return parsed.filter(
    (item): item is AlertHistoryItem =>
      Boolean(
        item &&
          typeof item.id === 'string' &&
          typeof item.createdAt === 'string' &&
          (item.source === 'manual' || item.source === 'voice') &&
          typeof item.latitude === 'number' &&
          typeof item.longitude === 'number' &&
          typeof item.accuracy === 'number' &&
          item.status === 'sms_draft_opened',
      ),
  );
}

export async function saveAlertHistory(
  items: AlertHistoryItem[],
): Promise<void> {
  await getBridge().saveAlertHistory(JSON.stringify(items.slice(0, 100)));
}
