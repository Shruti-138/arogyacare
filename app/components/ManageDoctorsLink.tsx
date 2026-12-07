import Link from "next/link";
import { UserCog } from "lucide-react";
import { getLocale } from "../../lib/i18n";
import { docadm } from "../../lib/messages/docadm";

export default async function ManageDoctorsLink() {
  const locale = await getLocale();
  return (
    <Link
      href="/admin/doctors"
      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a3a7a] shadow-md ring-1 ring-slate-100 hover:bg-slate-50"
    >
      <UserCog className="h-4 w-4 text-[#0d8f82]" />
      {docadm.da_title[locale]}
    </Link>
  );
}
