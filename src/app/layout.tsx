import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, PT_Serif } from "next/font/google";
import { BASE_PATH, SITE_URL } from "@/lib/base";
import "./globals.css";

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  variable: "--font-inter",
  display: "swap",
});

const ptSerif = PT_Serif({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-pt-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ВК Пресс — новости Краснодара и Краснодарского края",
    template: "%s — ВК Пресс",
  },
  description:
    "Новости Краснодара и Краснодарского края: политика, экономика, общество, происшествия, культура, спорт и жизнь. Оперативно, по делу, без лишнего шума.",
  applicationName: "ВК Пресс",
  icons: {
    icon: `${BASE_PATH}/favicon.svg`,
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ВК Пресс",
    url: `${SITE_URL}/`,
    title: "ВК Пресс — новости Краснодара и края",
    description:
      "Городская и краевая повестка: что произошло, почему это важно и что будет дальше.",
    images: [
      {
        url: `${SITE_URL}/og-vkpress.jpg`,
        width: 1200,
        height: 675,
        alt: "ВК Пресс — новости Краснодара и Краснодарского края",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ВК Пресс — новости Краснодара и края",
    description:
      "Городская и краевая повестка: что произошло, почему это важно и что будет дальше.",
    images: [`${SITE_URL}/og-vkpress.jpg`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141413",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${ptSerif.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
