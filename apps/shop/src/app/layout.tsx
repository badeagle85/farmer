import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farmer - 신선한 과일, 농장에서 식탁까지",
  description: "프리미엄 농산물 온라인 쇼핑몰",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
