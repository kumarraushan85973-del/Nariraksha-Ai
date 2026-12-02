import React from 'react';
import { act, render, screen } from '@testing-library/react-native';
import App from '../App';

describe('App root', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders the NariRaksha AI splash screen and transitions to dashboard', async () => {
    await render(<App />);

    expect(screen.getByText('NariRaksha AI')).toBeTruthy();
    expect(
      screen.getByText('Your voice can call for help when your hands cannot.'),
    ).toBeTruthy();

    await act(async () => {
      jest.advanceTimersByTime(1300);
    });

    expect(screen.getByTestId('home-sos-button')).toBeTruthy();
  });
});
