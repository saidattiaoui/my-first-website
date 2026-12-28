import type { ReactNode } from "react";
import "../globals.css";
import { LocaleShell } from "@/components/layout/LocaleShell";

export default function EnglishRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <LocaleShell lang="en">{children}</LocaleShell>;
}
