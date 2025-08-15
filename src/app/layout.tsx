import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nyaya.ai - AI-Powered Legal Voice Bot",
  description: "Get instant legal advice and connect with expert lawyers through our intelligent voice bot. Call Nyaya.ai for all your legal queries.",
  keywords: "legal advice, voice bot, AI lawyer, legal consultation, lawyer finder",
  authors: [{ name: "Nyaya.ai Team" }],
  openGraph: {
    title: "Nyaya.ai - AI-Powered Legal Voice Bot",
    description: "Get instant legal advice and connect with expert lawyers through our intelligent voice bot.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
