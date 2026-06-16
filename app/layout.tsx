import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyWaButton from "@/components/layout/StickyWaButton";

export const metadata: Metadata = {
  title: "Propertiku - Sales Perumahan Terpercaya",
  description: "Katalog properti terpercaya dengan harga transparan, simulasi KPR, dan komunikasi langsung via WhatsApp.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyWaButton />
      </body>
    </html>
  );
}