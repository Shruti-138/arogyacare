import type { Msg } from "./common";

export const avail = {
  nav_availability: { en: "My hours", hi: "मेरे समय", pa: "ਮੇਰੇ ਸਮੇਂ" },
  av_title: { en: "My working hours", hi: "मेरे कार्य घंटे", pa: "ਮੇਰੇ ਕੰਮ ਦੇ ਘੰਟੇ" },
  av_sub: {
    en: "Choose the days and hours patients can book you.",
    hi: "वे दिन और घंटे चुनें जिनमें मरीज़ आपको बुक कर सकते हैं।",
    pa: "ਉਹ ਦਿਨ ਅਤੇ ਘੰਟੇ ਚੁਣੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਮਰੀਜ਼ ਤੁਹਾਨੂੰ ਬੁੱਕ ਕਰ ਸਕਣ।",
  },
  av_working: { en: "Working", hi: "कार्यरत", pa: "ਕੰਮ ਵਾਲਾ ਦਿਨ" },
  av_off: { en: "Day off", hi: "अवकाश", pa: "ਛੁੱਟੀ" },
  av_start: { en: "Start", hi: "शुरू", pa: "ਸ਼ੁਰੂ" },
  av_end: { en: "End", hi: "समाप्त", pa: "ਸਮਾਪਤ" },
  av_slot: { en: "Appointment length", hi: "अपॉइंटमेंट की अवधि", pa: "ਅਪਾਇੰਟਮੈਂਟ ਦੀ ਮਿਆਦ" },
  av_note: {
    en: "Appointments that are already booked stay as they are.",
    hi: "जो अपॉइंटमेंट पहले से बुक हैं वे वैसी ही रहती हैं।",
    pa: "ਜੋ ਅਪਾਇੰਟਮੈਂਟਾਂ ਪਹਿਲਾਂ ਹੀ ਬੁੱਕ ਹਨ ਉਹ ਜਿਵੇਂ ਹਨ ਉਵੇਂ ਰਹਿੰਦੀਆਂ ਹਨ।",
  },
  av_save: { en: "Save hours", hi: "समय सहेजें", pa: "ਸਮਾਂ ਸੰਭਾਲੋ" },
  av_saving: { en: "Saving...", hi: "सहेजा जा रहा है...", pa: "ਸੰਭਾਲਿਆ ਜਾ ਰਿਹਾ ਹੈ..." },
  av_saved: {
    en: "Your working hours have been updated.",
    hi: "आपके कार्य घंटे अपडेट हो गए हैं।",
    pa: "ਤੁਹਾਡੇ ਕੰਮ ਦੇ ਘੰਟੇ ਅੱਪਡੇਟ ਹੋ ਗਏ ਹਨ।",
  },
  av_only: {
    en: "Only doctor accounts have this page.",
    hi: "यह पेज केवल डॉक्टर खातों के लिए है।",
    pa: "ਇਹ ਪੰਨਾ ਸਿਰਫ਼ ਡਾਕਟਰ ਖਾਤਿਆਂ ਲਈ ਹੈ।",
  },
  av_e_forbidden: {
    en: "Only doctors can change working hours.",
    hi: "केवल डॉक्टर कार्य घंटे बदल सकते हैं।",
    pa: "ਸਿਰਫ਼ ਡਾਕਟਰ ਕੰਮ ਦੇ ਘੰਟੇ ਬਦਲ ਸਕਦੇ ਹਨ।",
  },
  av_e_slot: {
    en: "Choose a valid appointment length.",
    hi: "मान्य अपॉइंटमेंट अवधि चुनें।",
    pa: "ਸਹੀ ਅਪਾਇੰਟਮੈਂਟ ਮਿਆਦ ਚੁਣੋ।",
  },
  av_e_days: {
    en: "Choose at least one working day.",
    hi: "कम से कम एक कार्य दिवस चुनें।",
    pa: "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਕੰਮ ਦਾ ਦਿਨ ਚੁਣੋ।",
  },
  av_e_time: {
    en: "Enter valid start and end times.",
    hi: "मान्य शुरू और समाप्ति समय दर्ज करें।",
    pa: "ਸਹੀ ਸ਼ੁਰੂ ਅਤੇ ਸਮਾਪਤੀ ਸਮਾਂ ਦਰਜ ਕਰੋ।",
  },
  av_e_order: {
    en: "End time must be after start time.",
    hi: "समाप्ति का समय शुरू के समय के बाद होना चाहिए।",
    pa: "ਸਮਾਪਤੀ ਦਾ ਸਮਾਂ ਸ਼ੁਰੂ ਹੋਣ ਦੇ ਸਮੇਂ ਤੋਂ ਬਾਅਦ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
  },
  av_e_short: {
    en: "A working period must be at least one appointment long.",
    hi: "कार्य अवधि कम से कम एक अपॉइंटमेंट जितनी लंबी होनी चाहिए।",
    pa: "ਕੰਮ ਦੀ ਮਿਆਦ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਅਪਾਇੰਟਮੈਂਟ ਜਿੰਨੀ ਲੰਬੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।",
  },
  av_e_failed: {
    en: "Could not save your hours. Please try again.",
    hi: "आपके समय सहेजे नहीं जा सके। कृपया फिर से प्रयास करें।",
    pa: "ਤੁਹਾਡੇ ਸਮੇਂ ਸੰਭਾਲੇ ਨਹੀਂ ਜਾ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  },
} satisfies Record<string, Msg>;
