import type { Msg } from "./common";

export const pages15 = {
  q_staff: { en: "Staff tools", hi: "स्टाफ टूल्स", pa: "ਸਟਾਫ਼ ਟੂਲ" },
  q_links: { en: "Quick links", hi: "त्वरित लिंक", pa: "ਤੁਰੰਤ ਲਿੰਕ" },
  q_sched_t: { en: "Today's schedule", hi: "आज का शेड्यूल", pa: "ਅੱਜ ਦਾ ਸ਼ਡਿਊਲ" },
  q_sched_d: {
    en: "See today's patients in time order.",
    hi: "आज के मरीज़ों को समय के क्रम में देखें।",
    pa: "ਅੱਜ ਦੇ ਮਰੀਜ਼ ਸਮੇਂ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਦੇਖੋ।",
  },
  q_inbox_t: { en: "Enquiries inbox", hi: "प्रश्न इनबॉक्स", pa: "ਸਵਾਲ ਇਨਬਾਕਸ" },
  q_inbox_d: {
    en: "Read and reply to patient questions.",
    hi: "मरीज़ों के प्रश्न पढ़ें और जवाब दें।",
    pa: "ਮਰੀਜ਼ਾਂ ਦੇ ਸਵਾਲ ਪੜ੍ਹੋ ਅਤੇ ਜਵਾਬ ਦਿਓ।",
  },
  q_myenq_t: { en: "My enquiries", hi: "मेरे प्रश्न", pa: "ਮੇਰੇ ਸਵਾਲ" },
  q_myenq_d: {
    en: "See your questions and the replies.",
    hi: "अपने प्रश्न और उनके जवाब देखें।",
    pa: "ਆਪਣੇ ਸਵਾਲ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਜਵਾਬ ਦੇਖੋ।",
  },
  q_rec_t: { en: "My receipts", hi: "मेरी रसीदें", pa: "ਮੇਰੀਆਂ ਰਸੀਦਾਂ" },
  q_rec_d: {
    en: "Download receipts and prescriptions, and add to calendar.",
    hi: "रसीदें और प्रिस्क्रिप्शन डाउनलोड करें और कैलेंडर में जोड़ें।",
    pa: "ਰਸੀਦਾਂ ਅਤੇ ਨੁਸਖ਼ੇ ਡਾਊਨਲੋਡ ਕਰੋ ਅਤੇ ਕੈਲੰਡਰ ਵਿੱਚ ਜੋੜੋ।",
  },
} satisfies Record<string, Msg>;
