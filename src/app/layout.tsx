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
  title: "EZGROUP – Dịch vụ AI, Automation & Tài khoản số | Giải pháp công nghệ hàng đầu",
  description:
    "EZGROUP cung cấp giải pháp AI thông minh, tự động hóa quy trình N8N, tài khoản số premium và phát triển web/app tùy chỉnh. Đối tác công nghệ tin cậy cho doanh nghiệp Việt Nam và quốc tế.",
  keywords: [
    "EZGROUP", "AI solutions", "N8N automation", "tài khoản số",
    "phát triển web", "AI agents", "chatbot", "tự động hóa", "Việt Nam",
  ],
  authors: [{ name: "EZGROUP" }],
  openGraph: {
    title: "EZGROUP – Dịch vụ AI, Automation & Tài khoản số",
    description: "Đưa doanh nghiệp Việt vươn tầm quốc tế với AI & Automation.",
    type: "website",
    locale: "vi_VN",
    siteName: "EZGROUP",
  },
  twitter: {
    card: "summary_large_image",
    title: "EZGROUP – Dịch vụ AI, Automation & Tài khoản số",
    description: "Đưa doanh nghiệp Việt vươn tầm quốc tế với AI & Automation.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="dark">
      <head>
        <meta name="theme-color" content="#020617" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
