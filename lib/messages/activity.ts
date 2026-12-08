import type { Msg } from "./common";

export const activity = {
  act_link: { en: "Activity log", hi: "गतिविधि लॉग", pa: "ਸਰਗਰਮੀ ਲੌਗ" },
  act_title: { en: "Activity log", hi: "गतिविधि लॉग", pa: "ਸਰਗਰਮੀ ਲੌਗ" },
  act_sub: {
    en: "A record of the changes made by hospital admins. Showing the latest 100.",
    hi: "अस्पताल एडमिन द्वारा किए गए बदलावों का रिकॉर्ड। नवीनतम 100 दिखाए जा रहे हैं।",
    pa: "ਹਸਪਤਾਲ ਐਡਮਿਨ ਵੱਲੋਂ ਕੀਤੇ ਬਦਲਾਅ ਦਾ ਰਿਕਾਰਡ। ਤਾਜ਼ਾ 100 ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ।",
  },
  act_none: {
    en: "No activity yet. Changes you make will appear here.",
    hi: "अभी कोई गतिविधि नहीं है। आपके द्वारा किए गए बदलाव यहाँ दिखेंगे।",
    pa: "ਹਾਲੇ ਕੋਈ ਸਰਗਰਮੀ ਨਹੀਂ ਹੈ। ਤੁਹਾਡੇ ਵੱਲੋਂ ਕੀਤੇ ਬਦਲਾਅ ਇੱਥੇ ਦਿਖਾਈ ਦੇਣਗੇ।",
  },
  act_only: {
    en: "Only hospital admin accounts can see the activity log.",
    hi: "गतिविधि लॉग केवल अस्पताल एडमिन खाते देख सकते हैं।",
    pa: "ਸਰਗਰਮੀ ਲੌਗ ਸਿਰਫ਼ ਹਸਪਤਾਲ ਐਡਮਿਨ ਖਾਤੇ ਦੇਖ ਸਕਦੇ ਹਨ।",
  },
  act_no_hospital: {
    en: "Your account is not linked to a hospital.",
    hi: "आपका खाता किसी अस्पताल से जुड़ा नहीं है।",
    pa: "ਤੁਹਾਡਾ ਖਾਤਾ ਕਿਸੇ ਹਸਪਤਾਲ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਹੈ।",
  },
  act_back: { en: "Admin dashboard", hi: "एडमिन डैशबोर्ड", pa: "ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ" },
  act_col_when: { en: "When", hi: "कब", pa: "ਕਦੋਂ" },
  act_col_who: { en: "By", hi: "किसके द्वारा", pa: "ਕਿਸ ਵੱਲੋਂ" },
  act_col_what: { en: "Action", hi: "कार्रवाई", pa: "ਕਾਰਵਾਈ" },
  act_col_details: { en: "Details", hi: "विवरण", pa: "ਵੇਰਵਾ" },
  act_doctor_added: { en: "Doctor added", hi: "डॉक्टर जोड़ा गया", pa: "ਡਾਕਟਰ ਸ਼ਾਮਲ ਕੀਤਾ ਗਿਆ" },
  act_doctor_activated: { en: "Doctor activated", hi: "डॉक्टर सक्रिय किया गया", pa: "ਡਾਕਟਰ ਸਰਗਰਮ ਕੀਤਾ ਗਿਆ" },
  act_doctor_deactivated: { en: "Doctor deactivated", hi: "डॉक्टर निष्क्रिय किया गया", pa: "ਡਾਕਟਰ ਅਕਿਰਿਆਸ਼ੀਲ ਕੀਤਾ ਗਿਆ" },
} satisfies Record<string, Msg>;
