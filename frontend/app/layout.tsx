import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AIAssistant from "@/components/chatbot/AIAssistant";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Sambet Sai Hrishi | AI Engineer & Software Developer",
    template: "%s | HrishiOS",
  },

  description:
    "Portfolio of Sambet Sai Hrishi, showcasing AI engineering, Generative AI, RAG systems, intelligent agents and software development projects.",

  applicationName: "HrishiOS",

  keywords: [
    "Sambet Sai Hrishi",
    "AI Engineer",
    "Software Developer",
    "Generative AI",
    "Artificial Intelligence",
    "Python",
    "FastAPI",
    "LLMs",
    "RAG",
    "AI Agents",
    "LangChain",
    "AI Portfolio",
    "HrishiOS",
  ],

  authors: [
    {
      name: "Sambet Sai Hrishi",
    },
  ],

  creator: "Sambet Sai Hrishi",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Sambet Sai Hrishi | AI Engineer",
    description:
      "Explore my AI projects, experience, technical skills and interactive AI portfolio assistant.",
    type: "website",
    siteName: "HrishiOS",
    url: siteUrl,
    locale: "en_IN",
  },

  twitter: {
    card: "summary",
    title: "Sambet Sai Hrishi | AI Engineer",
    description:
      "AI Engineering and Software Development Portfolio.",
  },

  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050509",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
<body
  className={`${geistSans.variable} ${geistMono.variable} antialiased`}
>
  <Navbar />

  {children}

  <Footer />

  <AIAssistant />

  <Analytics />

  <SpeedInsights />
</body>
    </html>
  );
}