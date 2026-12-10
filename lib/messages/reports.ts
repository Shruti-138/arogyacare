import type { Msg } from "./common";

export const rep = {
  rep_link: { en: "Reports", hi: "रिपोर्ट", pa: "ਰਿਪੋਰਟਾਂ" },
  rep_title: { en: "Reports", hi: "रिपोर्ट", pa: "ਰਿਪੋਰਟਾਂ" },
  rep_sub: {
    en: "How your hospital is doing. The figures cover your hospital only.",
    hi: "आपका अस्पताल कैसा चल रहा है। आँकड़े केवल आपके अस्पताल के हैं।",
    pa: "ਤੁਹਾਡਾ ਹਸਪਤਾਲ ਕਿਵੇਂ ਚੱਲ ਰਿਹਾ ਹੈ। ਅੰਕੜੇ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਹਸਪਤਾਲ ਦੇ ਹਨ।",
  },
  rep_back: { en: "Admin dashboard", hi: "एडमिन डैशबोर्ड", pa: "ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ" },
  rep_only: {
    en: "Only hospital admin accounts can see reports.",
    hi: "रिपोर्ट केवल अस्पताल एडमिन खाते देख सकते हैं।",
    pa: "ਰਿਪੋਰਟਾਂ ਸਿਰਫ਼ ਹਸਪਤਾਲ ਐਡਮਿਨ ਖਾਤੇ ਦੇਖ ਸਕਦੇ ਹਨ।",
  },
  rep_no_hospital: {
    en: "Your account is not linked to a hospital.",
    hi: "आपका खाता किसी अस्पताल से जुड़ा नहीं है।",
    pa: "ਤੁਹਾਡਾ ਖਾਤਾ ਕਿਸੇ ਹਸਪਤਾਲ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਹੈ।",
  },
  rep_s_total: { en: "Total appointments", hi: "कुल अपॉइंटमेंट", pa: "ਕੁੱਲ ਅਪਾਇੰਟਮੈਂਟਾਂ" },
  rep_s_completed: { en: "Completed", hi: "पूरी हुईं", pa: "ਪੂਰੀਆਂ ਹੋਈਆਂ" },
  rep_s_video: { en: "Video consultations", hi: "वीडियो परामर्श", pa: "ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰਾ" },
  rep_s_patients: { en: "Patients served", hi: "सेवा किए गए मरीज़", pa: "ਸੇਵਾ ਕੀਤੇ ਮਰੀਜ਼" },
  rep_of_total: { en: "{p}% of all", hi: "सभी का {p}%", pa: "ਸਭ ਦਾ {p}%" },
  rep_daily: {
    en: "Appointments per day: past week and coming week",
    hi: "प्रति दिन अपॉइंटमेंट: पिछला सप्ताह और आने वाला सप्ताह",
    pa: "ਪ੍ਰਤੀ ਦਿਨ ਅਪਾਇੰਟਮੈਂਟਾਂ: ਪਿਛਲਾ ਹਫ਼ਤਾ ਅਤੇ ਆਉਣ ਵਾਲਾ ਹਫ਼ਤਾ",
  },
  rep_today: { en: "Today", hi: "आज", pa: "ਅੱਜ" },
  rep_status: { en: "By status", hi: "स्थिति के अनुसार", pa: "ਸਥਿਤੀ ਅਨੁਸਾਰ" },
  rep_type: { en: "By type", hi: "प्रकार के अनुसार", pa: "ਕਿਸਮ ਅਨੁਸਾਰ" },
  rep_specialty: { en: "Busiest specialties", hi: "सबसे व्यस्त विशेषज्ञताएँ", pa: "ਸਭ ਤੋਂ ਵਿਅਸਤ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ" },
  rep_doctors: { en: "Busiest doctors", hi: "सबसे व्यस्त डॉक्टर", pa: "ਸਭ ਤੋਂ ਵਿਅਸਤ ਡਾਕਟਰ" },
  rep_none: { en: "No data yet.", hi: "अभी कोई डेटा नहीं है।", pa: "ਹਾਲੇ ਕੋਈ ਡਾਟਾ ਨਹੀਂ ਹੈ।" },
} satisfies Record<string, Msg>;
