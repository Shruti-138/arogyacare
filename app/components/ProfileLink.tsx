import Link from "next/link";
import { getLocale } from "../../lib/i18n";
import { profile } from "../../lib/messages/profile";

export default async function ProfileLink({
  className,
}: {
  className?: string;
}) {
  const locale = await getLocale();
  return (
    <Link href="/profile" className={className}>
      {profile.nav_profile[locale]}
    </Link>
  );
}
