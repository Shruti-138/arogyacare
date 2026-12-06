import type { Msg } from "./common";

export const exporter = {
  exp_title: {
    en: "Export appointments",
    hi: "अपॉइंटमेंट निर्यात करें",
    pa: "ਅਪਾਇੰਟਮੈਂਟਾਂ ਨਿਰਯਾਤ ਕਰੋ",
  },
  exp_hint: {
    en: "Download your hospital's appointments as a spreadsheet. Leave the dates empty to export everything.",
    hi: "अपने अस्पताल की अपॉइंटमेंट स्प्रेडशीट के रूप में डाउनलोड करें। सब कुछ निर्यात करने के लिए तारीखें खाली छोड़ें।",
    pa: "ਆਪਣੇ ਹਸਪਤਾਲ ਦੀਆਂ ਅਪਾਇੰਟਮੈਂਟਾਂ ਸਪ੍ਰੈੱਡਸ਼ੀਟ ਵਜੋਂ ਡਾਊਨਲੋਡ ਕਰੋ। ਸਭ ਕੁਝ ਨਿਰਯਾਤ ਕਰਨ ਲਈ ਤਾਰੀਖਾਂ ਖਾਲੀ ਛੱਡੋ।",
  },
  exp_from: { en: "From", hi: "से", pa: "ਤੋਂ" },
  exp_to: { en: "To", hi: "तक", pa: "ਤੱਕ" },
  exp_btn: { en: "Download CSV", hi: "CSV डाउनलोड करें", pa: "CSV ਡਾਊਨਲੋਡ ਕਰੋ" },
} satisfies Record<string, Msg>;
