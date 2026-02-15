import type { Metadata } from "next";
import { Inter, Outfit, Syne } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/header-1";
import StructuredData from "@/components/ui/StructuredData";
import { ThemeProvider } from "@/components/ui/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-brand",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://reportforge.io"),
  title: {
    default: "ReportForge | Intelligent Lab Report Generation Platform",
    template: "%s | ReportForge",
  },
  description:
    "The intelligence layer for diagnostic reports. Patient-friendly, multi-language reports. White-label. API-first. Built for diagnostic labs.",
  keywords: [
    "lab report software",
    "diagnostic report platform",
    "intelligent lab reports",
    "patient-friendly lab reports",
    "diagnostic labs",
    "LIS integration",
    "white-label lab reports",
    "multi-language lab reports",
  ],
  authors: [{ name: "ReportForge" }],
  creator: "ReportForge",
  openGraph: {
    title: "ReportForge | Intelligent Lab Report Generation Platform",
    description:
      "The intelligence layer for diagnostic reports. Patient-friendly, multi-language reports. White-label. API-first.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReportForge | Intelligent Lab Report Generation Platform",
    description:
      "The intelligence layer for diagnostic reports. Patient-friendly, multi-language reports. White-label. API-first.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-background font-sans text-foreground">
        <ThemeProvider>
          <StructuredData />
          <Header />
          <main className="flex-1 grow min-h-0 overflow-y-auto overflow-x-hidden">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
