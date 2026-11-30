import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  FileText,
  Inbox,
  MessageCircleQuestion,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getLocale } from "../../lib/i18n";
import { getSession } from "../../lib/session";
import { pages14 } from "../../lib/messages/pages14";
import { pages15 } from "../../lib/messages/pages15";

type CardData = { href: string; icon: LucideIcon; title: string; text: string };

async function Inner() {
  const locale = await getLocale();
  const session = await getSession();
  const t = (k: keyof typeof pages14) => pages14[k][locale];
  const q = (k: keyof typeof pages15) => pages15[k][locale];

  const cards: CardData[] = [
    { href: "/enquiry", icon: MessageCircleQuestion, title: t("hl_enq_t"), text: t("hl_enq_d") },
    { href: "/hospitals", icon: Building2, title: t("hl_hosp_t"), text: t("hl_hosp_d") },
  ];

  let extra: CardData[] = [];
  let extraTitle = "";
  if (session && (session.role === "DOCTOR" || session.role === "ADMIN")) {
    extraTitle = q("q_staff");
    extra = [
      { href: "/schedule", icon: CalendarDays, title: q("q_sched_t"), text: q("q_sched_d") },
      { href: "/enquiries", icon: Inbox, title: q("q_inbox_t"), text: q("q_inbox_d") },
    ];
  } else if (session) {
    extraTitle = q("q_links");
    extra = [
      { href: "/my-enquiries", icon: MessageCircleQuestion, title: q("q_myenq_t"), text: q("q_myenq_d") },
      { href: "/receipts", icon: FileText, title: q("q_rec_t"), text: q("q_rec_d") },
    ];
  }

  const Card = ({ c }: { c: CardData }) => (
    <Link
      href={c.href}
      className="group rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100 transition hover:-translate-y-1 hover:ring-[#0fa596]/40"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#12b3a0] to-[#0a6a9a] text-white">
        <c.icon className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-xl font-extrabold text-[#0a1f44]">{c.title}</h3>
      <p className="mt-1 text-slate-500">{c.text}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0d8f82]">
        {t("hl_go")} <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h2 className="text-3xl font-extrabold text-[#0a1f44]">{t("hl_title")}</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {cards.map((c) => (
          <Card key={c.href} c={c} />
        ))}
      </div>

      {extra.length > 0 && (
        <>
          <h2 className="mt-12 text-2xl font-extrabold text-[#0a1f44]">{extraTitle}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {extra.map((c) => (
              <Card key={c.href} c={c} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default function HomeHighlights() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
