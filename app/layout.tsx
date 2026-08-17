import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DateFlow",
  description: "少一点纠结，多一点见面。一起选出双方都喜欢的约会计划。",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
