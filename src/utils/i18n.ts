import type { LanguageCode } from '../types/safety';

export interface TranslationStrings {
  appName: string;
  tagline: string;
  splashInitializing: string;
  splashContinue: string;
  tabs: {
    home: string;
    protection: string;
    contacts: string;
    history: string;
    settings: string;
  };
  dashboard: {
    protectionActive: string;
    protectionInactive: string;
    protectionActiveDetail: string;
    protectionInactiveDetail: string;
    sosButtonTitle: string;
    sosButtonSubtitle: string;
    startProtection: string;
    stopProtection: string;
    sectionStatus: string;
    sectionQuickActions: string;
    voiceActivationLabel: string;
    voiceActivationPending: string;
    trustedContactsLabel: string;
    trustedContactsZero: string;
    gpsStatusLabel: string;
    micPermissionLabel: string;
    contactDeliveryLabel: string;
    contactDeliveryUnconfigured: string;
    permissionGranted: string;
    permissionDenied: string;
    permissionBlocked: string;
    permissionChecking: string;
    permissionUnavailable: string;
    tapToGrant: string;
    gpsCoordinatesNote: string;
    quickVoiceSetup: string;
    quickVoiceTest: string;
    quickLocationShare: string;
    quickAiAssistant: string;
    quickEvidenceSettings: string;
    phase1NoticeTitle: string;
    phase1NoticeBody: string;
  };
  sosScreen: {
    title: string;
    subtitle: string;
    call112Title: string;
    call112Subtitle: string;
    engineStatusTitle: string;
    engineStatusBody: string;
    backToDashboard: string;
  };
}

const en: TranslationStrings = {
  appName: 'NariRaksha AI',
  tagline: 'Your voice can call for help when your hands cannot.',
  splashInitializing: 'Preparing offline safety workspace...',
  splashContinue: 'Open Dashboard',
  tabs: {
    home: 'Home',
    protection: 'Protect',
    contacts: 'Contacts',
    history: 'History',
    settings: 'Privacy',
  },
  dashboard: {
    protectionActive: 'Dashboard Protection Armed',
    protectionInactive: 'Protection Inactive',
    protectionActiveDetail:
      'One-touch SOS ready. Offline voice keyword service awaits Phase 8-9 integration.',
    protectionInactiveDetail:
      'Tap Start Protection to arm safety controls and verify device permissions.',
    sosButtonTitle: 'EMERGENCY SOS',
    sosButtonSubtitle: 'Tap for immediate 112 dialer & SOS screen',
    startProtection: 'Start Protection',
    stopProtection: 'Stop Protection',
    sectionStatus: 'Safety Readiness',
    sectionQuickActions: 'Safety Modules',
    voiceActivationLabel: 'Voice Activation (Edge AI)',
    voiceActivationPending: 'Not bundled yet (Phase 7-9)',
    trustedContactsLabel: 'Trusted Contacts',
    trustedContactsZero: '0 contacts added',
    gpsStatusLabel: 'GPS & Location Permission',
    micPermissionLabel: 'Microphone Permission',
    contactDeliveryLabel: 'Emergency Contact Status',
    contactDeliveryUnconfigured: 'No contacts or alert provider configured',
    permissionGranted: 'Permission granted',
    permissionDenied: 'Permission needed',
    permissionBlocked: 'Blocked in OS settings',
    permissionChecking: 'Checking...',
    permissionUnavailable: 'Unavailable on this platform',
    tapToGrant: 'Tap to request permission',
    gpsCoordinatesNote: 'Live GPS tracking activates in Phase 6',
    quickVoiceSetup: 'Voice Keyword Setup',
    quickVoiceTest: 'Voice Keyword Test',
    quickLocationShare: 'Live Location Sharing',
    quickAiAssistant: 'AI Voice Assistant',
    quickEvidenceSettings: 'Evidence Recording',
    phase1NoticeTitle: 'Phase 1 Foundation Active',
    phase1NoticeBody:
      'Navigation, splash, bilingual UI, and real OS permission checks are active. Local SOS queue, backend, GPS sharing, and Edge AI are staged in upcoming phases.',
  },
  sosScreen: {
    title: 'Emergency SOS',
    subtitle:
      'Use official emergency helpline 112 immediately if you are in danger.',
    call112Title: 'Call 112 (India Emergency)',
    call112Subtitle: 'Opens your phone dialer directly for 112',
    engineStatusTitle: 'Automated Alert Engine Status',
    engineStatusBody:
      'Local incident persistence and trusted contact dispatch are scheduled for Phase 3 and Phase 5. No alerts are simulated in Phase 1.',
    backToDashboard: 'Return to Dashboard',
  },
};

const hi: TranslationStrings = {
  appName: 'नारीरक्षा AI',
  tagline: 'जब आपके हाथ साथ न दें, तब आपकी आवाज़ मदद बुला सकती है।',
  splashInitializing: 'ऑफलाइन सुरक्षा कार्यक्षेत्र तैयार हो रहा है...',
  splashContinue: 'डैशबोर्ड खोलें',
  tabs: {
    home: 'होम',
    protection: 'सुरक्षा',
    contacts: 'संपर्क',
    history: 'इतिहास',
    settings: 'गोपनीयता',
  },
  dashboard: {
    protectionActive: 'डैशबोर्ड सुरक्षा सक्रिय',
    protectionInactive: 'सुरक्षा निष्क्रिय',
    protectionActiveDetail:
      'वन-टच SOS तैयार है। ऑफलाइन वॉइस कीवर्ड सेवा फेज़ 8-9 में जुड़ेगी।',
    protectionInactiveDetail:
      'सुरक्षा नियंत्रण सक्रिय करने और अनुमतियाँ जांचने के लिए सुरक्षा शुरू करें दबाएँ।',
    sosButtonTitle: 'आपातकालीन SOS',
    sosButtonSubtitle: 'तुरंत 112 डायलर और SOS स्क्रीन के लिए दबाएँ',
    startProtection: 'सुरक्षा शुरू करें',
    stopProtection: 'सुरक्षा रोकें',
    sectionStatus: 'सुरक्षा स्थिति',
    sectionQuickActions: 'सुरक्षा मॉड्यूल',
    voiceActivationLabel: 'वॉइस सक्रियण (Edge AI)',
    voiceActivationPending: 'अभी इंस्टॉल नहीं (फेज़ 7-9)',
    trustedContactsLabel: 'विश्वसनीय संपर्क',
    trustedContactsZero: '0 संपर्क जोड़े गए',
    gpsStatusLabel: 'GPS और लोकेशन अनुमति',
    micPermissionLabel: 'माइक्रोफ़ोन अनुमति',
    contactDeliveryLabel: 'आपातकालीन संपर्क स्थिति',
    contactDeliveryUnconfigured: 'कोई संपर्क या अलर्ट प्रदाता सेट नहीं है',
    permissionGranted: 'अनुमति प्राप्त',
    permissionDenied: 'अनुमति आवश्यक',
    permissionBlocked: 'OS सेटिंग्स में अवरुद्ध',
    permissionChecking: 'जांच हो रही है...',
    permissionUnavailable: 'इस प्लेटफ़ॉर्म पर उपलब्ध नहीं',
    tapToGrant: 'अनुमति मांगने के लिए टैप करें',
    gpsCoordinatesNote: 'लाइव GPS ट्रैकिंग फेज़ 6 में सक्रिय होगी',
    quickVoiceSetup: 'वॉइस कीवर्ड सेटअप',
    quickVoiceTest: 'वॉइस कीवर्ड परीक्षण',
    quickLocationShare: 'लाइव लोकेशन शेयरिंग',
    quickAiAssistant: 'AI वॉइस सहायक',
    quickEvidenceSettings: 'साक्ष्य रिकॉर्डिंग',
    phase1NoticeTitle: 'फेज़ 1 आधार सक्रिय',
    phase1NoticeBody:
      'नेविगेशन, स्प्लैश, द्विभाषी UI और वास्तविक OS अनुमति जांच सक्रिय हैं। SOS इंजन, बैकएंड, GPS और Edge AI आगामी फेज़ में जुड़ेंगे।',
  },
  sosScreen: {
    title: 'आपातकालीन SOS',
    subtitle:
      'खतरे की स्थिति में तुरंत आधिकारिक आपातकालीन नंबर 112 पर कॉल करें।',
    call112Title: '112 पर कॉल करें (भारत आपातकालीन)',
    call112Subtitle: 'सीधे फ़ोन डायलर में 112 खोलता है',
    engineStatusTitle: 'स्वचालित अलर्ट इंजन स्थिति',
    engineStatusBody:
      'स्थानीय SOS रिकॉर्ड और विश्वसनीय संपर्क अलर्ट फेज़ 3 और फेज़ 5 में जुड़ेंगे। फेज़ 1 में कोई नकली अलर्ट नहीं भेजा जाता।',
    backToDashboard: 'डैशबोर्ड पर लौटें',
  },
};

export const translations: Record<LanguageCode, TranslationStrings> = {
  en,
  hi,
};

export function getStrings(language: LanguageCode): TranslationStrings {
  return translations[language];
}
