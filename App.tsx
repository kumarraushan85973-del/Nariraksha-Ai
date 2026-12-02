import React from 'react';
import { StatusBar } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { NariRakshaTheme } from './src/utils/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={NariRakshaTheme}>
        <StatusBar barStyle="dark-content" />
        <RootNavigator />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
