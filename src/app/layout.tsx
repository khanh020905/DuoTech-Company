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
  title: "EzGroup Platform | DuoTech – Giải pháp IT, AI & Bảo hành Website",
  description:
    "Hệ thống EzGroup của DuoTech cung cấp giải pháp AI thông minh, quản lý bảo hành website, landing page marketplace và phát triển phần mềm tùy chỉnh.",
  keywords: [
    "EzGroup", "DuoTech", "Bảo hành website", "Landing page marketplace", "AI solutions", 
    "phát triển web Đà Nẵng", "gia công phần mềm", "DuoTech Company"
  ],
  authors: [{ name: "DuoTech Company" }],
  openGraph: {
    title: "EzGroup Platform | DuoTech – Giải pháp IT & Bảo hành",
    description: "Nền tảng quản lý dự án và bảo hành website chuyên nghiệp cho khách hàng của DuoTech.",
    type: "website",
    url: "https://ezgroup.vn",
    locale: "vi_VN",
    siteName: "EzGroup by DuoTech",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "EzGroup Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EzGroup Platform | DuoTech",
    description: "Giải pháp IT & Bảo hành Website chuyên nghiệp.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

import ModernNavbar from "@/components/navigation/ModernNavbar";


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="w-full" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "DuoTech Company",
              "url": "https://ezgroup.vn",
              "logo": "https://ezgroup.vn/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+84-335-111-783",
                "contactType": "customer service",
                "areaServed": "VN",
                "availableLanguage": ["Vietnamese", "English"]
              },
              "sameAs": [
                "https://www.facebook.com/profile.php?id=61576532903836"
              ]
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased w-full relative`}>
        <I18nProvider>
          <ModernNavbar />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
