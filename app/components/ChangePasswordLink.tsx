import Link from "next/link";
import { getLocale } from "../../lib/i18n";
import { pw } from "../../lib/messages/pw";

export default async function ChangePasswordLink({
  className,
}: {
  className?: string;
}) {
  const locale = await getLocale();
  return (
    <Link href="/account/password" className={className}>
      {pw.pw_link[locale]}
    </Link>
  );
}
