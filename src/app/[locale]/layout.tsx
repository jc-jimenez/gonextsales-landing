import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "GoNextSales OS — AI-Powered Sales Operating System",
  description:
    "Launch campaigns on Meta, TikTok & WhatsApp with AI in under 2 minutes. No agency. No code. Built for SMBs in LATAM & the US.",
  openGraph: {
    title: "GoNextSales OS — Scale smarter. Sell faster.",
    description: "The AI-powered sales OS for SMBs and entrepreneurs.",
    url: "https://gonextsales.com",
    siteName: "GoNextSales OS",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "GoNextSales OS", description: "Scale smarter. Sell faster." },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "es" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${outfit.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
