import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dr. Zainab Fidvi | Best ENT Specialist & Surgeon in Nagpur",
  description: "Consult Dr. Zainab Fidvi (MBBS, DLO, IAOHNS Fellow), the leading ENT Specialist in Nagpur. Expert care for ear, nose, throat, thyroid & neck surgeries, FESS, vertigo, and pediatric ENT at Healing Hands Hospital.",
  keywords: [
    "Dr. Zainab Fidvi",
    "ENT Specialist Nagpur",
    "Best ENT Doctor Nagpur",
    "ENT Surgeon Nagpur",
    "Healing Hands Hospital Nagpur",
    "Thyroid Surgery Nagpur",
    "FESS Sinus Surgery Nagpur",
    "Tympanoplasty Ear Surgery",
    "Vertigo Treatment Nagpur",
    "Pediatric ENT Nagpur"
  ],
  authors: [{ name: "Dr. Zainab Fidvi" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
