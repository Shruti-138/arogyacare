"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  FileText,
  House,
  MessageCircleQuestion,
  Stethoscope,
} from "lucide-react";

const items = [
  { href: "/", label: "Home", Icon: House },
  { href: "/doctors", label: "Doctors", Icon: Stethoscope },
  { href: "/hospitals", label: "Hospitals", Icon: Building2 },
  { href: "/receipts", label: "Receipts", Icon: FileText },
  { href: "/enquiry", label: "Ask", Icon: MessageCircleQuestion },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <>
      <div className="h-16 md:hidden print:hidden" />
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white md:hidden print:hidden">
        <ul className="mx-auto flex max-w-md justify-around">
          {items.map(({ href, label, Icon }) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex flex-col items-center gap-0.5 px-3 py-2 text-[11px] font-semibold ${
                    active ? "text-[#0d8f82]" : "text-slate-500"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
