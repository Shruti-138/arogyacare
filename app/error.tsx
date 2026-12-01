"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HeartPulse, RotateCcw } from "lucide-react";

const text = {
  en: { title: "Something went wrong", sub: "Please try again. If the problem continues, come back in a few minutes.", retry: "Try again", home: "Go to home" },
  hi: { title: "कुछ गलत हो गया", sub: "कृपया फिर से प्रयास करें। समस्या बनी रहे तो कुछ मिनट बाद आएँ।", retry: "फिर से प्रयास करें", home: "होम पर जाएँ" },
  pa: { title: "ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ", sub: "ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਸਮੱਸਿਆ ਰਹੇ ਤਾਂ ਕੁਝ ਮਿੰਟਾਂ ਬਾਅਦ ਆਓ।", retry: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ", home: "ਹੋਮ ਤੇ ਜਾਓ" },
} as const;

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [lang, setLang] = useState<keyof typeof text>("en");

  useEffect(() => {
    console.error(error);
    const m = document.cookie.match(/(?:^|;\s*)(?:lang|locale|NEXT_LOCALE)=(en|hi|pa)/);
    if (m) setLang(m[1] as keyof typeof text);
  }, [error]);

  const t = text[lang];

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gradient-to-br from-[#d9f3ee] via-[#eaf8f6] to-white px-4">
      <div className="text-center">
        <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#12b3a0] to-[#0a6a9a] text-white shadow-xl">
          <HeartPulse className="h-12 w-12" />
        </span>
        <h1 className="mt-6 text-4xl font-extrabold text-[#0a1f44]">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-slate-500">{t.sub}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-7 py-3 font-semibold text-white shadow-md"
          >
            <RotateCcw className="h-4 w-4" />
            {t.retry}
          </button>
          <Link
            href="/"
            className="rounded-full bg-white px-7 py-3 font-semibold text-[#0a6a9a] shadow-md ring-1 ring-slate-100"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </main>
  );
}
