import { PermissionsAndroid, Platform } from 'react-native';

Platform.OS = 'android';

jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => {
  const mockReact = require('react');
  const { Text } = require('react-native');
  function MockIcon(props: { name: string }) {
    return mockReact.createElement(
      Text,
      { testID: `icon-${props.name}` },
      props.name,
    );
  }
  return {
    __esModule: true,
    default: MockIcon,
  };
});

jest.mock('react-native-safe-area-context', () => {
  const mockReact = require('react');
  const { View } = require('react-native');
  const insets = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 390, height: 844 };
  const SafeAreaInsetsContext = mockReact.createContext(insets);
  const SafeAreaFrameContext = mockReact.createContext(frame);

  return {
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    SafeAreaProvider: ({ children }: { children: unknown }) =>
      mockReact.createElement(
        SafeAreaInsetsContext.Provider,
        { value: insets },
        mockReact.createElement(
          SafeAreaFrameContext.Provider,
          { value: frame },
          mockReact.createElement(View, null, children),
        ),
      ),
    SafeAreaView: ({
      children,
      style,
    }: {
      children: unknown;
      style?: unknown;
    }) => mockReact.createElement(View, { style }, children),
    useSafeAreaInsets: () => insets,
    useSafeAreaFrame: () => frame,
    initialWindowMetrics: { frame, insets },
  };
});

if (PermissionsAndroid) {
  jest.spyOn(PermissionsAndroid, 'check').mockResolvedValue(false);
  jest
    .spyOn(PermissionsAndroid, 'request')
    .mockResolvedValue(PermissionsAndroid.RESULTS.GRANTED);
}
