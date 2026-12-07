import { Outfit, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AmbientWaves from "./components/AmbientWaves";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });

export const metadata = {
  title: "The Wariso | Official Band Website",
  description: "Dokumentasi dan profil resmi The Wariso Band",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable}`}>
      <body>
        <AmbientWaves />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
