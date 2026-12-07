import type { Msg } from "./common";

export const docadm = {
  da_title: { en: "Manage doctors", hi: "डॉक्टर प्रबंधित करें", pa: "ਡਾਕਟਰ ਪ੍ਰਬੰਧਿਤ ਕਰੋ" },
  da_sub: {
    en: "Deactivate a doctor to hide them from patients. Appointments that are already booked are not cancelled.",
    hi: "किसी डॉक्टर को मरीज़ों से छिपाने के लिए निष्क्रिय करें। जो अपॉइंटमेंट पहले से बुक हैं वे रद्द नहीं होतीं।",
    pa: "ਕਿਸੇ ਡਾਕਟਰ ਨੂੰ ਮਰੀਜ਼ਾਂ ਤੋਂ ਲੁਕਾਉਣ ਲਈ ਅਕਿਰਿਆਸ਼ੀਲ ਕਰੋ। ਜੋ ਅਪਾਇੰਟਮੈਂਟਾਂ ਪਹਿਲਾਂ ਹੀ ਬੁੱਕ ਹਨ ਉਹ ਰੱਦ ਨਹੀਂ ਹੁੰਦੀਆਂ।",
  },
  da_active: { en: "Active", hi: "सक्रिय", pa: "ਸਰਗਰਮ" },
  da_inactive: { en: "Inactive", hi: "निष्क्रिय", pa: "ਅਕਿਰਿਆਸ਼ੀਲ" },
  da_deactivate: { en: "Deactivate", hi: "निष्क्रिय करें", pa: "ਅਕਿਰਿਆਸ਼ੀਲ ਕਰੋ" },
  da_activate: { en: "Activate", hi: "सक्रिय करें", pa: "ਸਰਗਰਮ ਕਰੋ" },
  da_upcoming: {
    en: "Upcoming appointments: {n}",
    hi: "आगामी अपॉइंटमेंट: {n}",
    pa: "ਆਉਣ ਵਾਲੀਆਂ ਅਪਾਇੰਟਮੈਂਟਾਂ: {n}",
  },
  da_none: { en: "No doctors yet.", hi: "अभी कोई डॉक्टर नहीं है।", pa: "ਹਾਲੇ ਕੋਈ ਡਾਕਟਰ ਨਹੀਂ ਹੈ।" },
  da_only: {
    en: "Only hospital admin accounts can manage doctors.",
    hi: "केवल अस्पताल एडमिन खाते डॉक्टर प्रबंधित कर सकते हैं।",
    pa: "ਸਿਰਫ਼ ਹਸਪਤਾਲ ਐਡਮਿਨ ਖਾਤੇ ਡਾਕਟਰ ਪ੍ਰਬੰਧਿਤ ਕਰ ਸਕਦੇ ਹਨ।",
  },
  da_no_hospital: {
    en: "Your account is not linked to a hospital.",
    hi: "आपका खाता किसी अस्पताल से जुड़ा नहीं है।",
    pa: "ਤੁਹਾਡਾ ਖਾਤਾ ਕਿਸੇ ਹਸਪਤਾਲ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਹੈ।",
  },
  da_back: { en: "Admin dashboard", hi: "एडमिन डैशबोर्ड", pa: "ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ" },
} satisfies Record<string, Msg>;
