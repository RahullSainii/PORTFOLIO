import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F5F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Rahul Saini — Full-Stack Developer & AI Engineer",
  description:
    "Portfolio of Rahul Saini, Computer Engineering student at Thapar Institute of Engineering & Technology (TIET, 2023–2027). Building full-stack applications, hybrid RAG pipelines, and dependable APIs.",
  keywords: [
    "Rahul Saini",
    "Full-Stack Developer",
    "AI Engineer",
    "Thapar Institute of Engineering and Technology",
    "NyayaAI",
    "Hybrid RAG",
    "FastAPI",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Rahul Saini" }],
  openGraph: {
    title: "Rahul Saini — Full-Stack Developer & AI Engineer",
    description:
      "Building intelligent software for the real world. Selected systems, internships at Bluestock Fintech and Bold Analytics, and Meta PyTorch OpenEnv Hackathon Finalist.",
    type: "website",
    locale: "en_IN",
    siteName: "Rahul Saini",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Saini — Full-Stack Developer & AI Engineer",
    description:
      "Full-Stack Developer · AI Engineer · Computer Engineering, Thapar Institute of Engineering & Technology.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
