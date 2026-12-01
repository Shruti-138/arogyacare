import Link from "next/link";
import { redirect } from "next/navigation";
import { Heart, Stethoscope } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getSession } from "../../lib/session";
import FavoriteButton from "../components/FavoriteButton";

export default async function FavoritesPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const favs = await prisma.favorite.findMany({
    where: { userId: session.userId },
    include: { doctor: { include: { user: true, hospital: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="flex items-center gap-3 text-3xl font-extrabold text-[#0a1f44]">
          <Heart className="h-8 w-8 fill-rose-500 text-rose-500" />
          Favourite doctors
        </h1>

        {favs.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-slate-500 shadow-sm ring-1 ring-slate-100">
            No favourites yet. Tap the heart on a doctor to save them here.
          </p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favs.map((f) => (
              <div
                key={f.id}
                className="relative rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100"
              >
                <FavoriteButton doctorId={f.doctorId} saved />
                <p className="flex items-center gap-2 pr-12 text-xl font-extrabold text-[#0a1f44]">
                  <Stethoscope className="h-5 w-5 text-[#0d8f82]" />
                  {f.doctor.user.name}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0d8f82]">
                  {f.doctor.specialty}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {f.doctor.hospital.name}
                  {f.doctor.hospital.city ? `, ${f.doctor.hospital.city}` : ""}
                </p>
                <Link
                  href={`/doctors?q=${encodeURIComponent(f.doctor.user.name)}`}
                  className="mt-5 inline-block rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
                >
                  View profile &amp; book
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
