import { Heart } from "lucide-react";
import { toggleFavorite } from "../favorites/actions";
import { getLocale } from "../../lib/i18n";
import { favs } from "../../lib/messages/favs";

export default async function FavoriteButton({
  doctorId,
  saved,
}: {
  doctorId: string;
  saved: boolean;
}) {
  const locale = await getLocale();
  const label = saved ? favs.fav_remove[locale] : favs.fav_save[locale];

  return (
    <form action={toggleFavorite} className="absolute right-4 top-4 z-10">
      <input type="hidden" name="doctorId" value={doctorId} />
      <button
        type="submit"
        aria-label={label}
        title={label}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-slate-100 hover:bg-rose-50"
      >
        <Heart
          className={`h-5 w-5 ${
            saved ? "fill-rose-500 text-rose-500" : "text-slate-400"
          }`}
        />
      </button>
    </form>
  );
}
