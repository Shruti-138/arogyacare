import { Heart } from "lucide-react";
import { toggleFavorite } from "../favorites/actions";

export default function FavoriteButton({
  doctorId,
  saved,
}: {
  doctorId: string;
  saved: boolean;
}) {
  return (
    <form action={toggleFavorite} className="absolute right-4 top-4 z-10">
      <input type="hidden" name="doctorId" value={doctorId} />
      <button
        type="submit"
        aria-label={saved ? "Remove from favourites" : "Save as favourite"}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-slate-100 hover:bg-rose-50"
      >
        <Heart
          className={`h-5 w-5 ${saved ? "fill-rose-500 text-rose-500" : "text-slate-400"}`}
        />
      </button>
    </form>
  );
}
