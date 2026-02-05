import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Cormorant } from "next/font/google";
import Footer from "@/components/Footer";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";

const cormorant = Cormorant({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ExpedNepal",
  description: "Next App",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cormorant.className}>
      <body>
        <SessionProvider>
          {/* // Create separate component */}
          <Toaster position="top-center" />
          <Navbar />
          {children}
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
