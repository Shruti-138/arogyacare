import Link from "next/link";
import { History } from "lucide-react";
import { getLocale } from "../../lib/i18n";
import { activity } from "../../lib/messages/activity";

export default async function ActivityLink() {
  const locale = await getLocale();
  return (
    <Link
      href="/admin/activity"
      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a3a7a] shadow-md ring-1 ring-slate-100 hover:bg-slate-50"
    >
      <History className="h-4 w-4 text-[#0d8f82]" />
      {activity.act_link[locale]}
    </Link>
  );
}
