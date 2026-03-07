import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "DuoTechCompany – Dịch vụ AI, Automation & Web Development | Sinh viên FPT University",
  description:
    "DuoTechCompany cung cấp giải pháp AI thông minh, tự động hóa quy trình N8N, tài khoản số premium và phát triển web/app tùy chỉnh. Đội ngũ sinh viên FPT University đầy nhiệt huyết.",
  keywords: [
    "DuoTechCompany",
    "AI solutions",
    "N8N automation",
    "tài khoản số",
    "phát triển web",
    "AI agents",
    "chatbot",
    "tự động hóa",
    "FPT University",
  ],
  authors: [{ name: "DuoTechCompany" }],
  openGraph: {
    title: "DuoTechCompany – Dịch vụ AI, Automation & Web Development",
    description: "Đưa doanh nghiệp Việt vươn tầm quốc tế với AI & Automation.",
    type: "website",
    locale: "vi_VN",
    siteName: "DuoTechCompany",
  },
  twitter: {
    card: "summary_large_image",
    title: "DuoTechCompany – Dịch vụ AI, Automation & Web Development",
    description: "Đưa doanh nghiệp Việt vươn tầm quốc tế với AI & Automation.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="dark w-full max-w-[100vw] overflow-x-hidden">
      <head>
        <meta name="theme-color" content="#020617" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased w-full max-w-[100vw] overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
