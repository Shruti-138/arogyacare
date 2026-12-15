import { Suspense } from "react";
import Link from "next/link";
import { getLocale } from "../../lib/i18n";
import PageHeader from "../components/PageHeader";

const T = {
  title: { en: "About ArogyaCare", hi: "आरोग्यकेयर के बारे में", pa: "ਆਰੋਗਿਆਕੇਅਰ ਬਾਰੇ" },
  sub: {
    en: "Care That Connects patients, doctors and hospitals.",
    hi: "देखभाल जो मरीज़ों, डॉक्टरों और अस्पतालों को जोड़ती है।",
    pa: "ਦੇਖਭਾਲ ਜੋ ਮਰੀਜ਼ਾਂ, ਡਾਕਟਰਾਂ ਅਤੇ ਹਸਪਤਾਲਾਂ ਨੂੰ ਜੋੜਦੀ ਹੈ।",
  },
  body: {
    en: "ArogyaCare is a hospital appointment and patient management platform. Patients find doctors and book visits online, doctors manage their schedules and prescriptions, and hospital admins see everything in one dashboard.",
    hi: "आरोग्यकेयर एक अस्पताल अपॉइंटमेंट और मरीज़ प्रबंधन प्लेटफ़ॉर्म है। मरीज़ ऑनलाइन डॉक्टर खोजकर विज़िट बुक करते हैं, डॉक्टर अपना शेड्यूल और प्रिस्क्रिप्शन संभालते हैं, और अस्पताल एडमिन सब कुछ एक डैशबोर्ड में देखते हैं।",
    pa: "ਆਰੋਗਿਆਕੇਅਰ ਇੱਕ ਹਸਪਤਾਲ ਅਪਾਇੰਟਮੈਂਟ ਅਤੇ ਮਰੀਜ਼ ਪ੍ਰਬੰਧਨ ਪਲੇਟਫਾਰਮ ਹੈ। ਮਰੀਜ਼ ਔਨਲਾਈਨ ਡਾਕਟਰ ਲੱਭ ਕੇ ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰਦੇ ਹਨ, ਡਾਕਟਰ ਆਪਣਾ ਸ਼ਡਿਊਲ ਅਤੇ ਨੁਸਖ਼ੇ ਸੰਭਾਲਦੇ ਹਨ, ਅਤੇ ਹਸਪਤਾਲ ਐਡਮਿਨ ਸਭ ਕੁਝ ਇੱਕ ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਦੇਖਦੇ ਹਨ।",
  },
  note: {
    en: "ArogyaCare is not an emergency service. In an emergency, call 112.",
    hi: "आरोग्यकेयर आपातकालीन सेवा नहीं है। आपात स्थिति में 112 पर कॉल करें।",
    pa: "ਆਰੋਗਿਆਕੇਅਰ ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਨਹੀਂ ਹੈ। ਐਮਰਜੈਂਸੀ ਵਿੱਚ 112 ਉੱਤੇ ਕਾਲ ਕਰੋ।",
  },
  cta: { en: "Find a Doctor", hi: "डॉक्टर खोजें", pa: "ਡਾਕਟਰ ਲੱਭੋ" },
};

async function Content() {
  const locale = await getLocale();
  return (
    <>
      <PageHeader title={T.title[locale]} sub={T.sub[locale]} />
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100 sm:p-10">
          <p className="text-lg leading-relaxed text-slate-600">{T.body[locale]}</p>
          <p className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm font-medium text-amber-900">
            {T.note[locale]}
          </p>
          <Link
            href="/doctors"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-8 py-3 font-semibold text-white shadow-md hover:opacity-95"
          >
            {T.cta[locale]}
          </Link>
        </div>
      </section>
    </>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
