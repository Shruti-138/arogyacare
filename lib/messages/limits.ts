import type { Msg } from "./common";

export const limits = {
  err_limited: {
    en: "Too many failed attempts. Please wait 10 minutes and try again.",
    hi: "बहुत अधिक असफल प्रयास। कृपया 10 मिनट प्रतीक्षा करें और फिर प्रयास करें।",
    pa: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਅਸਫਲ ਕੋਸ਼ਿਸ਼ਾਂ। ਕਿਰਪਾ ਕਰਕੇ 10 ਮਿੰਟ ਉਡੀਕ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  },
} satisfies Record<string, Msg>;
