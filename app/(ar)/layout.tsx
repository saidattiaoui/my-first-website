import type { ReactNode } from "react";
import "../globals.css";
import { LocaleShell } from "@/components/layout/LocaleShell";

export default function ArabicRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <LocaleShell lang="ar">{children}</LocaleShell>;
}
