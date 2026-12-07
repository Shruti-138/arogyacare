import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Building2, Heart } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";
import { getLocale } from "../../lib/i18n";
import { favs } from "../../lib/messages/favs";
import { specialtyNames } from "../../lib/messages/home";
import FavoriteButton from "../components/FavoriteButton";

async function Content() {
  const locale = await getLocale();
  const session = await getSession();
  if (!session) redirect("/login");

  const rows = await prisma.favorite.findMany({
    where: { userId: session.userId, doctor: { active: true } },
    select: {
      id: true,
      doctorId: true,
      doctor: {
        select: {
          specialty: true,
          user: { select: { name: true } },
          hospital: { select: { name: true, city: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="flex items-center gap-3 text-3xl font-extrabold text-[#0a1f44]">
        <Heart className="h-8 w-8 fill-rose-500 text-rose-500" />
        {favs.fav_title[locale]}
      </h1>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
          {favs.fav_none[locale]}
        </p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((f) => (
            <div
              key={f.id}
              className="relative rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100"
            >
              <FavoriteButton doctorId={f.doctorId} saved />
              <p className="pr-12 text-xl font-extrabold text-[#0a1f44]">
                {f.doctor.user.name}
              </p>
              <span className="mt-2 inline-block rounded-full bg-[#d5f1ec] px-3 py-1 text-xs font-bold text-[#0d8f82]">
                {specialtyNames[f.doctor.specialty]?.[locale] ??
                  f.doctor.specialty}
              </span>
              <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                <Building2 className="h-4 w-4 text-[#0d8f82]" />
                {f.doctor.hospital.name}
                {f.doctor.hospital.city ? `, ${f.doctor.hospital.city}` : ""}
              </p>
              <Link
                href={`/doctors/${f.doctorId}`}
                className="mt-5 inline-block rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95"
              >
                {favs.fav_view[locale]}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FavoritesPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
        <Content />
      </Suspense>
    </main>
  );
}
