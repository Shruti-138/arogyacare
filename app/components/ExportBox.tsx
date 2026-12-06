import { Download } from "lucide-react";
import type { Locale } from "../../lib/i18n";
import { exporter } from "../../lib/messages/exporter";

export default function ExportBox({ locale }: { locale: Locale }) {
  const input =
    "mt-1 rounded-2xl border border-slate-200 bg-[#f3fbf9] px-4 py-3 text-sm text-[#0a1f44] outline-none focus:border-[#0fa596] focus:ring-4 focus:ring-[#0fa596]/15";

  return (
    <div className="mt-12 rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100">
      <h2 className="flex items-center gap-2 text-2xl font-extrabold text-[#0a1f44]">
        <Download className="h-6 w-6 text-[#0d8f82]" />
        {exporter.exp_title[locale]}
      </h2>
      <p className="mt-1 text-sm text-slate-500">{exporter.exp_hint[locale]}</p>
      <form
        action="/admin/export"
        method="get"
        className="mt-5 flex flex-wrap items-end gap-4"
      >
        <label className="text-sm font-semibold text-[#0a1f44]">
          {exporter.exp_from[locale]}
          <input type="date" name="from" className={`${input} block`} />
        </label>
        <label className="text-sm font-semibold text-[#0a1f44]">
          {exporter.exp_to[locale]}
          <input type="date" name="to" className={`${input} block`} />
        </label>
        <button
          type="submit"
          className="rounded-full bg-gradient-to-r from-[#0fa596] to-[#0a6a9a] px-6 py-3 text-sm font-semibold text-white shadow-md hover:opacity-95"
        >
          {exporter.exp_btn[locale]}
        </button>
      </form>
    </div>
  );
}
