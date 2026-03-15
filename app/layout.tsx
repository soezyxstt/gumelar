import type { Metadata } from "next";
import { Ibarra_Real_Nova } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const ibarra = Ibarra_Real_Nova({
  variable: "--font-ibarra",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gumelar 2026",
  description: "Guyub Mahasiswa Lembur Garut",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibarra.className} antialiased min-h-screen relative`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
