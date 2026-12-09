import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "../../../lib/session";
import { getLocale } from "../../../lib/i18n";
import { pw } from "../../../lib/messages/pw";
import PageHeader from "../../components/PageHeader";
import PasswordForm from "./PasswordForm";

async function Content() {
  const locale = await getLocale();
  const tr = (k: keyof typeof pw) => pw[k][locale];

  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <>
      <PageHeader title={tr("pw_title")} sub={tr("pw_sub")} />
      <section className="mx-auto max-w-xl px-4 py-10 sm:px-6">
        <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100 sm:p-10">
          <PasswordForm
            labels={{
              current: tr("pw_current"),
              next: tr("pw_new"),
              rules: tr("pw_rules"),
              confirm: tr("pw_confirm"),
              save: tr("pw_save"),
              saving: tr("pw_saving"),
              saved: tr("pw_saved"),
            }}
            errors={{
              forbidden: tr("pw_e_forbidden"),
              limited: tr("pw_e_limited"),
              current: tr("pw_e_current"),
              mismatch: tr("pw_e_mismatch"),
              short: tr("pw_e_short"),
              long: tr("pw_e_long"),
              weak: tr("pw_e_weak"),
              same: tr("pw_e_same"),
              failed: tr("pw_e_failed"),
            }}
          />
        </div>
      </section>
    </>
  );
}

export default function PasswordPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
