import React from 'react';
import { ModuleSetupScreen } from './ModuleSetupScreen';

export function AuthScreenPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Registration & Login"
      phaseLabel="Scheduled: Phase 2 & 4"
      description="Firebase Authentication, secure token persistence via Keychain, and session management."
      iconName="account-lock-outline"
      requirements={[
        'Email/password and phone authentication',
        'Secure token storage with React Native Keychain',
        'Protected authenticated app flow',
      ]}
    />
  );
}

export function StartProtectionPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Start Protection (Voice SOS)"
      phaseLabel="Scheduled: Phase 8 & 9"
      description="Foreground microphone protection service with offline TensorFlow Lite keyword detection."
      iconName="shield-check-outline"
      requirements={[
        'Persistent Android foreground service notification',
        'Offline TFLite keyword spotting (NariRaksha SOS / Help me now / Mujhe bachao / Meri help karo)',
        'Immediate local SOS incident creation without internet dependency',
      ]}
    />
  );
}

export function EmergencyContactsPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Emergency Contacts"
      phaseLabel="Scheduled: Phase 5"
      description="Manage trusted contacts, validate phone numbers, and track push/SMS delivery status."
      iconName="account-group-outline"
      requirements={[
        'Add and remove validated trusted contacts',
        'FCM push notifications & configured SMS provider alerts',
        'Pending, sent, failed, and acknowledged delivery tracking',
      ]}
    />
  );
}

export function AlertHistoryPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Alert History"
      phaseLabel="Scheduled: Phase 3 & 5"
      description="View local and synced SOS incident logs, timestamps, and contact acknowledgements."
      iconName="history"
      requirements={[
        'Offline-first persistent SOS incident queue',
        'Delivery status & contact acknowledgement timeline',
        'Idempotency and retry audit trail',
      ]}
    />
  );
}

export function PrivacySettingsPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Privacy & Permissions"
      phaseLabel="Scheduled: Phase 2 & 12"
      description="Control OS permissions, encrypted local storage, Android Keystore, and user-initiated deletion."
      iconName="lock-check-outline"
      requirements={[
        'Explicit microphone, location, and camera consent toggles',
        'Encrypted local storage backed by Android Keystore',
        'User-controlled alert and evidence data deletion',
      ]}
    />
  );
}

export function VoiceKeywordSetupPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Voice Keyword Setup"
      phaseLabel="Scheduled: Phase 7 & 8"
      description="Select one of the supported offline emergency phrases trained in the Edge AI model."
      iconName="waveform"
      requirements={[
        'NariRaksha SOS',
        'Help me now',
        'Mujhe bachao',
        'Meri help karo',
      ]}
    />
  );
}

export function VoiceKeywordTestPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Voice Keyword Test"
      phaseLabel="Scheduled: Phase 8"
      description="Test live offline TensorFlow Lite confidence scores and false-trigger thresholding."
      iconName="microphone-check"
      requirements={[
        'Real-time AudioRecord PCM capture',
        'On-device Log-Mel Spectrogram extraction & TFLite inference',
        'Confidence threshold verification without cloud audio streaming',
      ]}
    />
  );
}

export function LiveLocationSharingPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Live Location Sharing"
      phaseLabel="Scheduled: Phase 6"
      description="Share Fused Location coordinates with authorized trusted contacts via expiring links."
      iconName="map-marker-path"
      requirements={[
        'Fused Location Provider coordinates, accuracy, and timestamp',
        'Last-known location and unavailable-GPS fallback',
        'Time-limited authorized contact sharing links',
      ]}
    />
  );
}

export function AIAssistantPlaceholder() {
  return (
    <ModuleSetupScreen
      title="AI Voice Assistant"
      phaseLabel="Scheduled: Phase 10 & 11"
      description="Bilingual Hindi & English voice guidance via temporary backend-minted AI credentials."
      iconName="robot-happy-outline"
      requirements={[
        'OpenAI Realtime API spoken safety guidance (EN/HI)',
        'Groq optional text summarization & classification',
        'Backend-minted ephemeral tokens (no keys in mobile app)',
      ]}
    />
  );
}

export function EvidenceSettingsPlaceholder() {
  return (
    <ModuleSetupScreen
      title="Evidence Recording Settings"
      phaseLabel="Scheduled: Phase 12"
      description="Optional user-consented encrypted audio/video capture with visible recording indicators."
      iconName="video-outline"
      requirements={[
        'Explicit camera & microphone permissions',
        'Visible foreground recording indicator (never covert)',
        'Encrypted local storage with retention and deletion controls',
      ]}
    />
  );
}
