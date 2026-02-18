import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://siddharthkori.com"),
  title: "Siddharth Krishna Gupta Kori | AI/ML Engineer",
  description:
    "Portfolio of Siddharth Krishna Gupta Kori, a budding AI/ML Engineer specializing in Machine Learning, RAG applications, and DSA.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "Machine Learning",
    "RAG",
    "Next.js",
    "React",
    "Portfolio",
    "Siddharth Krishna Gupta Kori",
  ],
  openGraph: {
    title: "Siddharth Krishna Gupta Kori | AI/ML Engineer",
    description:
      "Explore the portfolio of an AI/ML Engineer building next-gen intelligent applications.",
    url: "https://siddharthkori.com", // Placeholder
    siteName: "Siddharth Kori Portfolio",
    images: [
      {
        url: "/og-image.png", // We will need to create this later or leave as placeholder
        width: 1200,
        height: 630,
        alt: "Siddharth Krishna Gupta Kori Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddharth Krishna Gupta Kori | AI/ML Engineer",
    description:
      "Budding AI/ML Engineer. Working on ML, RAG, and solving complex problems.",
    images: ["/og-image.png"],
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
