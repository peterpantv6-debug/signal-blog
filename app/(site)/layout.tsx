import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "Signal — Making sense of a world in beta", template: "%s — Signal" },
  description: "Thoughtful stories on technology, creativity, and the ideas shaping how we live next.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Nav />
        <main>
          {children}
          <Newsletter />
        </main>
        <Footer />
      </body>
    </html>
  );
}
