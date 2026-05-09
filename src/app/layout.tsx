import { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import PageWrapper from "@/components/PageWrapper";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Suchna Tech & Solutions | AI & Web Development Agency in Gujarat, India",
  description:
    "Suchna Tech & Solutions: Simple. Smart. Suchna. We are a Gujarat-based web development and AI automation agency. We build custom websites, SaaS platforms, CRMs, and AI solutions for Indian businesses. GST-ready, UPI-integrated, and built India-first.",
  keywords: [
    "web development agency Gujarat",
    "AI automation India",
    "custom software development Halol",
    "SaaS development India",
    "CRM development Gujarat",
    "digital agency India",
    "GST invoicing software",
    "UPI payment integration",
    "Next.js development agency India",
    "Suchna Tech & Solutions",
  ],
  authors: [{ name: "Suchna Tech & Solutions" }],
  openGraph: {
    title: "Suchna Tech & Solutions | AI & Web Development Agency",
    description:
      "India-first digital agency building cutting-edge websites, AI automations, and SaaS platforms for growing businesses across Gujarat and India.",
    type: "website",
    locale: "en_IN",
    siteName: "Suchna Tech & Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suchna Tech & Solutions | Web & AI Agency",
    description:
      "Custom web development, AI automation, and SaaS platforms built for Indian businesses. India-first, GST-ready, and always a call away.",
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
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${spaceGrotesk.variable} ${manrope.variable} antialiased bg-background text-on-surface font-body selection:bg-primary/30`}>
        <SmoothScroll>
          <PageWrapper>
            <TopNavBar />
            {children}
            <Footer />
          </PageWrapper>
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}

