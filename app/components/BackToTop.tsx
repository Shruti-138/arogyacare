import { getLocale } from "../../lib/i18n";
import { totop } from "../../lib/messages/totop";
import BackToTopButton from "./BackToTopButton";

export default async function BackToTop() {
  const locale = await getLocale();
  return <BackToTopButton label={totop.back_to_top[locale]} />;
}
