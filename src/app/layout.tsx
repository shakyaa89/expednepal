import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Nunito } from "next/font/google";
import Footer from "@/components/Footer";

const nunito = Nunito({
  weight: ["200", "400", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ExpedNepal",
  description: "Next App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={nunito.className}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
