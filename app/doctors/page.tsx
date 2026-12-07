import { Suspense } from "react";
import Link from "next/link";
import { Building2, Search } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getLocale } from "../../lib/i18n";
import { pages } from "../../lib/messages/pages";
import { pages10 } from "../../lib/messages/pages10";
import { pages11 } from "../../lib/messages/pages11";
import { specialtyNames } from "../../lib/messages/home";
import DoctorCard from "../components/DoctorCard";
import FavoriteButton from "../components/FavoriteButton";
import { getSession } from "../../lib/session";

type SearchParams = Promise<{
  q?: string;
  specialty?: string;
  hospital?: string;
}>;

async function DoctorsContent({ searchParams }: { searchParams: SearchParams }) {
  const locale = await getLocale();
  const tr = (k: keyof typeof pages) => pages[k][locale];
  const spec = (s: string) => specialtyNames[s]?.[locale] ?? s;

  const { q, specialty, hospital } = await searchParams;
  const session = await getSession();
  const savedRows = session ? await prisma.favorite.findMany({ where: { userId: session.userId }, select: { doctorId: true } }) : [];
  const savedIds = new Set(savedRows.map((r) => r.doctorId));
  const query = (q ?? "").trim();

  const specialtyRows = await prisma.doctor.findMany({
    select: { specialty: true },
    distinct: ["specialty"],
    orderBy: { specialty: "asc" },
  });

  const hospitals = await prisma.hospital.findMany({
    select: { id: true, name: true, city: true },
    orderBy: { name: "asc" },
  });
  const activeHospital = hospital
    ? hospitals.find((h) => h.id === hospital)
    : undefined;

  const doctors = await prisma.doctor.findMany({
    where: { active: true,
      ...(specialty ? { specialty } : {}),
      ...(activeHospital ? { hospitalId: activeHospital.id } : {}),
      ...(query
        ? {
            OR: [
              { user: { name: { contains: query, mode: "insensitive" } } },
              { specialty: { contains: query, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    select: {
      id: true,
      specialty: true,
      experienceYears: true,
      user: { select: { name: true } },
      hospital: { select: { name: true, city: true } },
    },
    orderBy: { user: { name: "asc" } },
  });

  const select =
    "rounded-2xl bg-[#eaf7f5] px-4 py-3 text-base font-medium text-[#0a1f44] outline-none";

  return (
    <>
      <section className="bg-gradient-to-br from-[#d9f3ee] via-[#eaf8f6] to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h1 className="text-4xl font-extrabold text-[#0a1f44] sm:text-5xl">
            {tr("doctors_title")}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-500">
            {tr("doctors_sub")}</p>
          <Link href="/enquiry" className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a6a9a] shadow-md ring-1 ring-slate-100 hover:bg-slate-50">{pages11.enq_title[locale]}</Link>

          <form
            action="/doctors"
            method="get"
            className="mt-8 flex flex-wrap items-center gap-3 rounded-3xl bg-white p-3 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100"
          >
            <div className="flex min-w-[15rem] flex-1 items-center gap-3 px-3">
              <Search className="h-5 w-5 text-[#0d8f82]" />
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder={tr("search_ph")}
                className="w-full bg-transparent py-3 text-base text-[#0a1f44] outline-none placeholder:text-slate-400"
              />
            </div>
            <select
              name="hospital"
              defaultValue={activeHospital?.id ?? ""}
              className={select}
            >
              <option value="">{pages10.all_hosp[locale]}</option>
              {hospitals.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                  {h.city ? `, ${h.city}` : ""}
                </option>
              ))}
            </select>
            <select
              name="specialty"
              defaultValue={specialty ?? ""}
              className={select}
            >
              <option value="">{tr("all_spec")}</option>
              {specialtyRows.map((row) => (
                <option key={row.specialty} value={row.specialty}>
                  {spec(row.specialty)}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-7 py-3 font-semibold text-white shadow-md hover:opacity-95"
            >
              {tr("search_btn")}
            </button>
            {(query || specialty || activeHospital) && (
              <Link
                href="/doctors"
                className="px-3 text-sm font-semibold text-[#0d8f82] underline"
              >
                {tr("clear")}
              </Link>
            )}
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-extrabold text-[#0a1f44]">
            {tr("available")} ({doctors.length})
          </h2>
          {activeHospital && (
            <span className="inline-flex items-center gap-2 rounded-full bg-[#d5f1ec] px-4 py-1.5 text-sm font-bold text-[#0d8f82]">
              <Building2 className="h-4 w-4" />
              {activeHospital.name}
              {activeHospital.city ? `, ${activeHospital.city}` : ""}
            </span>
          )}
        </div>

        {doctors.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            {tr("none")}
          </p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((d) => (
              <div key={d.id} className="relative"><DoctorCard
                key={d.id}
                id={d.id}
                name={d.user.name}
                specialty={spec(d.specialty)}
                years={d.experienceYears}
                yearsText={tr("years")}
                hospital={`${d.hospital.name}, ${d.hospital.city ?? ""}`}
                cta={tr("view_book")}
              /><FavoriteButton doctorId={d.id} saved={savedIds.has(d.id)} /></div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default function DoctorsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense
        fallback={<p className="px-6 py-10 text-slate-500">Loading...</p>}
      >
        <DoctorsContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
