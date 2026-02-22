import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "我的技术博客",
  description: "AI 驱动的智能博客，基于 Next.js + Obsidian + Claude",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
