import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Today's Schedule" };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
