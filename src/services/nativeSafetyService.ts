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
