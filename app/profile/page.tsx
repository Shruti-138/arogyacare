import { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";
import { getLocale } from "../../lib/i18n";
import { profile } from "../../lib/messages/profile";
import PageHeader from "../components/PageHeader";
import ProfileForm from "./ProfileForm";

async function Content() {
  const locale = await getLocale();
  const tr = (k: keyof typeof profile) => profile[k][locale];

  const session = await getSession();
  if (!session) redirect("/login");

  const user =
    session.role === "PATIENT"
      ? await prisma.user.findUnique({
          where: { id: session.userId },
          select: {
            name: true,
            email: true,
            patient: {
              select: { phone: true, gender: true, dateOfBirth: true },
            },
          },
        })
      : null;

  return (
    <>
      <PageHeader title={tr("prof_title")} sub={tr("prof_sub")} />
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {!user ? (
          <p className="rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            {tr("prof_only")}
          </p>
        ) : (
          <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100 sm:p-10">
            <ProfileForm
              labels={{
                name: tr("prof_name"),
                email: tr("prof_email"),
                emailNote: tr("prof_email_note"),
                phone: tr("prof_phone"),
                phonePh: tr("prof_phone_ph"),
                gender: tr("prof_gender"),
                dob: tr("prof_dob"),
                save: tr("prof_save"),
                saving: tr("prof_saving"),
                saved: tr("prof_saved"),
              }}
              errors={{
                forbidden: tr("prof_e_forbidden"),
                name: tr("prof_e_name"),
                phone: tr("prof_e_phone"),
                gender: tr("prof_e_gender"),
                dob: tr("prof_e_dob"),
                failed: tr("prof_e_failed"),
              }}
              defaults={{
                name: user.name,
                email: user.email,
                phone: user.patient?.phone ?? "",
                gender: user.patient?.gender ?? "",
                dob: user.patient?.dateOfBirth
                  ? user.patient.dateOfBirth.toISOString().slice(0, 10)
                  : "",
              }}
              maxDob={new Date().toISOString().slice(0, 10)}
              genders={[
                { value: "", label: tr("prof_g_none") },
                { value: "Female", label: tr("prof_g_female") },
                { value: "Male", label: tr("prof_g_male") },
                { value: "Other", label: tr("prof_g_other") },
              ]}
            />
          </div>
        )}
      </section>
    </>
  );
}

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
