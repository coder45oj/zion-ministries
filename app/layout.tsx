import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import AOSInit from "@/components/common/aos-init";
import { MENU_ITEMS } from "@/lib/data";

const clashDisplay = localFont({
  src: [
    {
      path: "../public/fonts/ClashDisplay-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/ClashDisplay-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/ClashDisplay-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/ClashDisplay-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-clash-display",
  display: "swap",
});

const georgia = localFont({
  src: [
    {
      path: "../public/fonts/georgia.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/georgiab.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-georgia",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zion Covenant Ministries",
  description: "Official Website of Zion Covenant Ministries",
  icons: {
    icon: "/images/zm-logo.png",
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
        className={`${clashDisplay.variable} ${georgia.variable} font-sans antialiased`}
      >
        <AOSInit />
        <div className="flex min-h-screen flex-col overflow-x-hidden">
          <Navbar menuItems={MENU_ITEMS} />
          <section className="flex-1 pb-12 sm:pb-16 md:pb-20">
            {children}
          </section>
          <Footer />
        </div>
      </body>
    </html>
  );
}
