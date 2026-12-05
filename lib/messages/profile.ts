import type { Msg } from "./common";

export const profile = {
  nav_profile: { en: "My profile", hi: "मेरी प्रोफ़ाइल", pa: "ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ" },
  prof_title: { en: "My profile", hi: "मेरी प्रोफ़ाइल", pa: "ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ" },
  prof_sub: {
    en: "Keep your details up to date so doctors can reach you.",
    hi: "अपनी जानकारी अद्यतन रखें ताकि डॉक्टर आपसे संपर्क कर सकें।",
    pa: "ਆਪਣੀ ਜਾਣਕਾਰੀ ਅੱਪ ਟੂ ਡੇਟ ਰੱਖੋ ਤਾਂ ਜੋ ਡਾਕਟਰ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰ ਸਕਣ।",
  },
  prof_name: { en: "Full name", hi: "पूरा नाम", pa: "ਪੂਰਾ ਨਾਮ" },
  prof_email: { en: "Email", hi: "ईमेल", pa: "ਈਮੇਲ" },
  prof_email_note: {
    en: "Your email is used to sign in and cannot be changed here.",
    hi: "आपका ईमेल साइन इन के लिए उपयोग होता है और यहाँ बदला नहीं जा सकता।",
    pa: "ਤੁਹਾਡੀ ਈਮੇਲ ਸਾਈਨ ਇਨ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਇੱਥੇ ਬਦਲੀ ਨਹੀਂ ਜਾ ਸਕਦੀ।",
  },
  prof_phone: { en: "Phone (optional)", hi: "फ़ोन (वैकल्पिक)", pa: "ਫ਼ੋਨ (ਵਿਕਲਪਿਕ)" },
  prof_phone_ph: { en: "e.g. 98765 43210", hi: "जैसे 98765 43210", pa: "ਜਿਵੇਂ 98765 43210" },
  prof_gender: { en: "Gender (optional)", hi: "लिंग (वैकल्पिक)", pa: "ਲਿੰਗ (ਵਿਕਲਪਿਕ)" },
  prof_g_none: { en: "Prefer not to say", hi: "बताना नहीं चाहते", pa: "ਦੱਸਣਾ ਨਹੀਂ ਚਾਹੁੰਦੇ" },
  prof_g_female: { en: "Female", hi: "महिला", pa: "ਔਰਤ" },
  prof_g_male: { en: "Male", hi: "पुरुष", pa: "ਮਰਦ" },
  prof_g_other: { en: "Other", hi: "अन्य", pa: "ਹੋਰ" },
  prof_dob: { en: "Date of birth (optional)", hi: "जन्म तिथि (वैकल्पिक)", pa: "ਜਨਮ ਮਿਤੀ (ਵਿਕਲਪਿਕ)" },
  prof_save: { en: "Save changes", hi: "बदलाव सहेजें", pa: "ਬਦਲਾਅ ਸੰਭਾਲੋ" },
  prof_saving: { en: "Saving...", hi: "सहेजा जा रहा है...", pa: "ਸੰਭਾਲਿਆ ਜਾ ਰਿਹਾ ਹੈ..." },
  prof_saved: {
    en: "Your profile has been updated.",
    hi: "आपकी प्रोफ़ाइल अपडेट हो गई है।",
    pa: "ਤੁਹਾਡੀ ਪ੍ਰੋਫਾਈਲ ਅੱਪਡੇਟ ਹੋ ਗਈ ਹੈ।",
  },
  prof_only: {
    en: "Only patient accounts have a profile page.",
    hi: "प्रोफ़ाइल पेज केवल मरीज़ खातों के लिए है।",
    pa: "ਪ੍ਰੋਫਾਈਲ ਪੰਨਾ ਸਿਰਫ਼ ਮਰੀਜ਼ ਖਾਤਿਆਂ ਲਈ ਹੈ।",
  },
  prof_e_name: {
    en: "Please enter your full name (2 to 80 characters).",
    hi: "कृपया अपना पूरा नाम दर्ज करें (2 से 80 अक्षर)।",
    pa: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਦਰਜ ਕਰੋ (2 ਤੋਂ 80 ਅੱਖਰ)।",
  },
  prof_e_phone: {
    en: "Enter a valid phone number with 10 to 13 digits.",
    hi: "10 से 13 अंकों का मान्य फ़ोन नंबर दर्ज करें।",
    pa: "10 ਤੋਂ 13 ਅੰਕਾਂ ਦਾ ਸਹੀ ਫ਼ੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ।",
  },
  prof_e_gender: {
    en: "Please choose a valid option.",
    hi: "कृपया मान्य विकल्प चुनें।",
    pa: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।",
  },
  prof_e_dob: {
    en: "Please enter a valid date of birth that is not in the future.",
    hi: "कृपया भविष्य की न हो ऐसी मान्य जन्म तिथि दर्ज करें।",
    pa: "ਕਿਰਪਾ ਕਰਕੇ ਅਜਿਹੀ ਸਹੀ ਜਨਮ ਮਿਤੀ ਦਰਜ ਕਰੋ ਜੋ ਭਵਿੱਖ ਦੀ ਨਾ ਹੋਵੇ।",
  },
  prof_e_forbidden: {
    en: "Only patients can edit this profile.",
    hi: "केवल मरीज़ इस प्रोफ़ाइल को संपादित कर सकते हैं।",
    pa: "ਸਿਰਫ਼ ਮਰੀਜ਼ ਇਸ ਪ੍ਰੋਫਾਈਲ ਨੂੰ ਸੰਪਾਦਿਤ ਕਰ ਸਕਦੇ ਹਨ।",
  },
  prof_e_failed: {
    en: "Could not save your profile. Please try again.",
    hi: "आपकी प्रोफ़ाइल सहेजी नहीं जा सकी। कृपया फिर से प्रयास करें।",
    pa: "ਤੁਹਾਡੀ ਪ੍ਰੋਫਾਈਲ ਸੰਭਾਲੀ ਨਹੀਂ ਜਾ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  },
} satisfies Record<string, Msg>;
