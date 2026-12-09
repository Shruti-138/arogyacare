import type { Msg } from "./common";

export const pw = {
  pw_link: { en: "Change password", hi: "पासवर्ड बदलें", pa: "ਪਾਸਵਰਡ ਬਦਲੋ" },
  pw_title: { en: "Change password", hi: "पासवर्ड बदलें", pa: "ਪਾਸਵਰਡ ਬਦਲੋ" },
  pw_sub: {
    en: "Choose a strong password that you do not use anywhere else.",
    hi: "एक मज़बूत पासवर्ड चुनें जिसे आप कहीं और उपयोग नहीं करते।",
    pa: "ਇੱਕ ਮਜ਼ਬੂਤ ਪਾਸਵਰਡ ਚੁਣੋ ਜੋ ਤੁਸੀਂ ਹੋਰ ਕਿਤੇ ਨਹੀਂ ਵਰਤਦੇ।",
  },
  pw_current: { en: "Current password", hi: "वर्तमान पासवर्ड", pa: "ਮੌਜੂਦਾ ਪਾਸਵਰਡ" },
  pw_new: { en: "New password", hi: "नया पासवर्ड", pa: "ਨਵਾਂ ਪਾਸਵਰਡ" },
  pw_rules: {
    en: "At least 8 characters, with a letter and a number.",
    hi: "कम से कम 8 अक्षर, जिनमें एक अक्षर और एक अंक हो।",
    pa: "ਘੱਟੋ-ਘੱਟ 8 ਅੱਖਰ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਇੱਕ ਅੱਖਰ ਅਤੇ ਇੱਕ ਅੰਕ ਹੋਵੇ।",
  },
  pw_confirm: { en: "Confirm new password", hi: "नया पासवर्ड दोहराएँ", pa: "ਨਵਾਂ ਪਾਸਵਰਡ ਦੁਹਰਾਓ" },
  pw_save: { en: "Change password", hi: "पासवर्ड बदलें", pa: "ਪਾਸਵਰਡ ਬਦਲੋ" },
  pw_saving: { en: "Changing...", hi: "बदला जा रहा है...", pa: "ਬਦਲਿਆ ਜਾ ਰਿਹਾ ਹੈ..." },
  pw_saved: {
    en: "Your password has been changed.",
    hi: "आपका पासवर्ड बदल दिया गया है।",
    pa: "ਤੁਹਾਡਾ ਪਾਸਵਰਡ ਬਦਲ ਦਿੱਤਾ ਗਿਆ ਹੈ।",
  },
  pw_e_forbidden: {
    en: "Please sign in again.",
    hi: "कृपया फिर से साइन इन करें।",
    pa: "ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਸਾਈਨ ਇਨ ਕਰੋ।",
  },
  pw_e_limited: {
    en: "Too many wrong attempts. Please wait 10 minutes and try again.",
    hi: "बहुत अधिक गलत प्रयास। कृपया 10 मिनट प्रतीक्षा करें और फिर प्रयास करें।",
    pa: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਗਲਤ ਕੋਸ਼ਿਸ਼ਾਂ। ਕਿਰਪਾ ਕਰਕੇ 10 ਮਿੰਟ ਉਡੀਕ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  },
  pw_e_current: {
    en: "Your current password is not correct.",
    hi: "आपका वर्तमान पासवर्ड सही नहीं है।",
    pa: "ਤੁਹਾਡਾ ਮੌਜੂਦਾ ਪਾਸਵਰਡ ਸਹੀ ਨਹੀਂ ਹੈ।",
  },
  pw_e_mismatch: {
    en: "The new passwords do not match.",
    hi: "नए पासवर्ड मेल नहीं खाते।",
    pa: "ਨਵੇਂ ਪਾਸਵਰਡ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ।",
  },
  pw_e_short: {
    en: "The new password must be at least 8 characters.",
    hi: "नया पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
    pa: "ਨਵਾਂ ਪਾਸਵਰਡ ਘੱਟੋ-ਘੱਟ 8 ਅੱਖਰਾਂ ਦਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
  },
  pw_e_long: {
    en: "The new password is too long (72 bytes at most).",
    hi: "नया पासवर्ड बहुत लंबा है (अधिकतम 72 बाइट)।",
    pa: "ਨਵਾਂ ਪਾਸਵਰਡ ਬਹੁਤ ਲੰਬਾ ਹੈ (ਵੱਧ ਤੋਂ ਵੱਧ 72 ਬਾਈਟ)।",
  },
  pw_e_weak: {
    en: "The new password needs at least one letter and one number.",
    hi: "नए पासवर्ड में कम से कम एक अक्षर और एक अंक होना चाहिए।",
    pa: "ਨਵੇਂ ਪਾਸਵਰਡ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਅੱਖਰ ਅਤੇ ਇੱਕ ਅੰਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
  },
  pw_e_same: {
    en: "The new password must be different from the current one.",
    hi: "नया पासवर्ड वर्तमान पासवर्ड से अलग होना चाहिए।",
    pa: "ਨਵਾਂ ਪਾਸਵਰਡ ਮੌਜੂਦਾ ਤੋਂ ਵੱਖਰਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
  },
  pw_e_failed: {
    en: "Could not change your password. Please try again.",
    hi: "आपका पासवर्ड बदला नहीं जा सका। कृपया फिर से प्रयास करें।",
    pa: "ਤੁਹਾਡਾ ਪਾਸਵਰਡ ਬਦਲਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  },
} satisfies Record<string, Msg>;
