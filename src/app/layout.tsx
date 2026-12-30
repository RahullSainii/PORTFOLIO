import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-normal-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic-400.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-variable.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-variable.woff2",
  weight: "400 500",
  style: "normal",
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
