import React from 'react';
import { PermissionsAndroid } from 'react-native';
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { useDashboardStore } from '../src/hooks/useDashboardStore';
import { MainTabNavigator } from '../src/navigation/MainTabNavigator';
import { NariRakshaTheme } from '../src/utils/theme';

function renderDashboard() {
  return render(
    <PaperProvider theme={NariRakshaTheme}>
      <NavigationContainer>
        <MainTabNavigator />
      </NavigationContainer>
    </PaperProvider>,
  );
}

describe('HomeDashboardScreen', () => {
  beforeEach(() => {
    useDashboardStore.setState({
      language: 'en',
      protectionState: 'inactive',
      voiceModelReady: false,
      trustedContactsCount: 0,
      micPermission: 'checking',
      locationPermission: 'checking',
      lastPermissionCheckAt: null,
    });
    jest.spyOn(PermissionsAndroid, 'check').mockResolvedValue(false);
    jest
      .spyOn(PermissionsAndroid, 'request')
      .mockResolvedValue(PermissionsAndroid.RESULTS.GRANTED);
  });

  it('displays required safety status items and toggles protection', async () => {
    await renderDashboard();

    await waitFor(() => {
      expect(screen.getByTestId('home-sos-button')).toBeTruthy();
    });

    expect(screen.getByTestId('nariraksha-logo')).toBeTruthy();
    expect(screen.getByText('Protection Inactive')).toBeTruthy();
    expect(screen.getByTestId('status-voice-activation')).toBeTruthy();
    expect(screen.getByTestId('status-trusted-contacts')).toBeTruthy();
    expect(screen.getByTestId('status-gps')).toBeTruthy();
    expect(screen.getByTestId('status-mic-permission')).toBeTruthy();
    expect(screen.getByTestId('status-contact-delivery')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('start-protection-button'));
    expect(screen.getByText('Dashboard Protection Armed')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('stop-protection-button'));
    expect(screen.getByText('Protection Inactive')).toBeTruthy();
  });

  it('switches UI language between English and Hindi', async () => {
    await renderDashboard();

    await waitFor(() => {
      expect(screen.getByTestId('language-toggle-chip')).toBeTruthy();
    });

    await fireEvent.press(screen.getByTestId('language-toggle-chip'));
    expect(screen.getByText('नारीरक्षा AI')).toBeTruthy();
    expect(screen.getByText('सुरक्षा निष्क्रिय')).toBeTruthy();
  });

  it('requests microphone permission when mic tile is pressed', async () => {
    const requestSpy = jest
      .spyOn(PermissionsAndroid, 'request')
      .mockResolvedValue(PermissionsAndroid.RESULTS.GRANTED);

    await renderDashboard();

    await waitFor(() => {
      expect(screen.getAllByText('Permission needed').length).toBeGreaterThan(0);
    });

    await fireEvent.press(screen.getByTestId('status-mic-permission'));

    expect(requestSpy).toHaveBeenCalledWith(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      expect.any(Object),
    );
    expect(screen.getByText('Permission granted')).toBeTruthy();
  });
});
