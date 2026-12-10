import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { getLocale } from "../../lib/i18n";
import { rep } from "../../lib/messages/reports";

export default async function ReportsLink() {
  const locale = await getLocale();
  return (
    <Link
      href="/admin/reports"
      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a3a7a] shadow-md ring-1 ring-slate-100 hover:bg-slate-50"
    >
      <BarChart3 className="h-4 w-4 text-[#0d8f82]" />
      {rep.rep_link[locale]}
    </Link>
  );
}
