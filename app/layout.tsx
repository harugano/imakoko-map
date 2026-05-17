import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "イマここ・マップ",
  description: "自分の頭の中をマップ化し、今の自分がどこにいるかを見つけるアプリ。混ざらないまま、隣にいる。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full bg-slate-50 text-slate-800">{children}</body>
    </html>
  );
}
