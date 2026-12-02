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
    protectionActive: 'Manual SOS Ready (Voice Monitoring Off)',
    protectionInactive: 'Protection Inactive',
    protectionActiveDetail:
      'Manual SOS is available. Automatic background voice detection is not active in this build.',
    protectionInactiveDetail:
      'Use the SOS button for an emergency. Start Protection only marks manual SOS as ready.',
    sosButtonTitle: 'EMERGENCY SOS',
    sosButtonSubtitle: 'Tap for immediate 112 dialer & SOS screen',
    startProtection: 'Mark SOS Ready',
    stopProtection: 'Clear Ready Status',
    sectionStatus: 'Safety Readiness',
    sectionQuickActions: 'Safety Modules',
    voiceActivationLabel: 'Voice Activation (Edge AI)',
    voiceActivationPending: 'Not bundled yet (Phase 7-9)',
    trustedContactsLabel: 'Trusted Contacts',
    trustedContactsZero: '0 contacts added',
    gpsStatusLabel: 'GPS & Location Permission',
    micPermissionLabel: 'Microphone Permission',
    contactDeliveryLabel: 'Emergency Contact Status',
    contactDeliveryUnconfigured: 'SMS draft is manual; automatic dispatch is not active',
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
    phase1NoticeTitle: 'Safety Features In Progress',
    phase1NoticeBody:
      'Trusted contacts are stored on this device. SOS can prepare an SMS with a location link for you to review and send. Voice detection and automatic background alerts are not yet implemented.',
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
    protectionActive: 'मैनुअल SOS तैयार (वॉइस निगरानी बंद)',
    protectionInactive: 'सुरक्षा निष्क्रिय',
    protectionActiveDetail:
      'मैनुअल SOS उपलब्ध है। इस बिल्ड में बैकग्राउंड वॉइस पहचान सक्रिय नहीं है।',
    protectionInactiveDetail:
      'आपातकाल में SOS बटन का उपयोग करें। यह बटन केवल मैनुअल SOS की तैयारी दिखाता है।',
    sosButtonTitle: 'आपातकालीन SOS',
    sosButtonSubtitle: 'तुरंत 112 डायलर और SOS स्क्रीन के लिए दबाएँ',
    startProtection: 'SOS तैयार दिखाएँ',
    stopProtection: 'तैयारी स्थिति हटाएँ',
    sectionStatus: 'सुरक्षा स्थिति',
    sectionQuickActions: 'सुरक्षा मॉड्यूल',
    voiceActivationLabel: 'वॉइस सक्रियण (Edge AI)',
    voiceActivationPending: 'अभी इंस्टॉल नहीं (फेज़ 7-9)',
    trustedContactsLabel: 'विश्वसनीय संपर्क',
    trustedContactsZero: '0 संपर्क जोड़े गए',
    gpsStatusLabel: 'GPS और लोकेशन अनुमति',
    micPermissionLabel: 'माइक्रोफ़ोन अनुमति',
    contactDeliveryLabel: 'आपातकालीन संपर्क स्थिति',
    contactDeliveryUnconfigured: 'SMS आपको खुद भेजना होगा; स्वचालित अलर्ट सक्रिय नहीं है',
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
    phase1NoticeTitle: 'सुरक्षा सुविधाएँ विकास में हैं',
    phase1NoticeBody:
      'विश्वसनीय संपर्क इस डिवाइस पर सेव होते हैं। SOS लोकेशन लिंक वाला SMS तैयार कर सकता है, जिसे आपको जांचकर भेजना होगा। वॉइस पहचान और स्वचालित बैकग्राउंड अलर्ट अभी लागू नहीं हैं।',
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
