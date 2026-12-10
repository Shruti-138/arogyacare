import { cookies } from "next/headers";
import { rep } from "./messages/reports";
import { activity } from "./messages/activity";
import { avail } from "./messages/avail";
import { common } from "./messages/common";
import { home } from "./messages/home";
import { landing } from "./messages/landing";
import { sections } from "./messages/sections";
import { sections2 } from "./messages/sections2";
import { sections3 } from "./messages/sections3";
import { design } from "./messages/design";
import { pages8 } from "./messages/pages8";
import { pages9 } from "./messages/pages9";
import { pages12 } from "./messages/pages12";
import { pages13 } from "./messages/pages13";
import { pages16 } from "./messages/pages16";
import { features2 } from "./messages/features2";

export const LOCALES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const LANG_COOKIE = "arogya_lang";

const messages = {
  ...rep,
  ...activity,
  ...avail,
  ...common,
  ...home,
  ...landing,
  ...sections,
  ...sections2,
  ...sections3,
  ...design,
  ...pages8,
  ...pages9,
  ...pages12,
  ...pages13,
  ...pages16,
  ...features2,
};

export type MessageKey = keyof typeof messages;

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LANG_COOKIE)?.value;
  return value === "hi" || value === "pa" ? value : "en";
}

export function translate(locale: Locale, key: MessageKey): string {
  return messages[key][locale];
}

export async function getT() {
  const locale = await getLocale();
  return { locale, t: (key: MessageKey) => translate(locale, key) };
}
