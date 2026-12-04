import type { Msg } from "./common";

export const favs = {
  fav_title: {
    en: "Favourite doctors",
    hi: "पसंदीदा डॉक्टर",
    pa: "ਪਸੰਦੀਦਾ ਡਾਕਟਰ",
  },
  fav_none: {
    en: "No favourites yet. Tap the heart on a doctor to save them here.",
    hi: "अभी कोई पसंदीदा नहीं है। किसी डॉक्टर को यहाँ सहेजने के लिए दिल पर टैप करें।",
    pa: "ਹਾਲੇ ਕੋਈ ਪਸੰਦੀਦਾ ਨਹੀਂ ਹੈ। ਕਿਸੇ ਡਾਕਟਰ ਨੂੰ ਇੱਥੇ ਸੰਭਾਲਣ ਲਈ ਦਿਲ ਉੱਤੇ ਟੈਪ ਕਰੋ।",
  },
  fav_view: {
    en: "View profile & book",
    hi: "प्रोफ़ाइल देखें और बुक करें",
    pa: "ਪ੍ਰੋਫਾਈਲ ਵੇਖੋ ਅਤੇ ਬੁੱਕ ਕਰੋ",
  },
  fav_save: {
    en: "Save as favourite",
    hi: "पसंदीदा के रूप में सहेजें",
    pa: "ਪਸੰਦੀਦਾ ਵਜੋਂ ਸੰਭਾਲੋ",
  },
  fav_remove: {
    en: "Remove from favourites",
    hi: "पसंदीदा से हटाएँ",
    pa: "ਪਸੰਦੀਦਾ ਵਿੱਚੋਂ ਹਟਾਓ",
  },
} satisfies Record<string, Msg>;
