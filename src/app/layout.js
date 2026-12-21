import { Outfit, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FluxLines from "./components/FluxLines";
import { Analytics } from "@vercel/analytics/next";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });

export const metadata = {
  title: "The Wariso | Official Band Website",
  description: "Dokumentasi dan profil resmi The Wariso Band",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${outfit.variable} ${syne.variable}`}>
      <body className="min-h-screen bg-[#030305] text-zinc-400 antialiased">
        <FluxLines />
        <Navbar />
        <main className="relative z-0 min-h-[calc(100vh-76px)]">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
