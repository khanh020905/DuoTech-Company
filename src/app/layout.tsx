import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import I18nProvider from "@/lib/I18nProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "DuoTech Company – Giải pháp IT & AI | Web, Automation, AI Solutions",
  description:
    "DuoTech Company cung cấp giải pháp AI thông minh, tự động hóa N8N, phát triển web/app tùy chỉnh. Đối tác công nghệ đáng tin cậy cho doanh nghiệp.",
  keywords: [
    "DuoTechCompany", "DuoTech", "AI solutions", "N8N automation", "web development",
    "IT services", "Vietnam", "Da Nang", "phát triển web", "giải pháp AI", "gia công phần mềm",
  ],
  authors: [{ name: "DuoTech Company" }],
  openGraph: {
    title: "DuoTech Company – Giải pháp IT & AI",
    description: "Đối tác công nghệ đáng tin cậy — AI, Automation & Web Development.",
    type: "website",
    locale: "vi_VN",
    alternateLocale: "en_US",
    siteName: "DuoTech Company",
  },
  robots: { index: true, follow: true },
};

import ModernNavbar from "@/components/navigation/ModernNavbar";
import ChatWidget from "@/components/chat/ChatWidget";


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="w-full" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.variable} antialiased w-full relative`}>
        <I18nProvider>
          <ModernNavbar />
          {children}
          <ChatWidget />
        </I18nProvider>
      </body>
    </html>
  );
}
