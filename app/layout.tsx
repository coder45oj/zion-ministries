import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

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
    // {
    //   path: "../public/fonts/ClashDisplay-Regular.otf",
    //   weight: "400",
    //   style: "normal",
    // },
    {
      path: "../public/fonts/georgia.ttf",
      weight: "500",
      style: "normal",
    },
    // {
    //   path: "../public/fonts/ClashDisplay-Semibold.otf",
    //   weight: "600",
    //   style: "normal",
    // },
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
};

const menuItems = [
  {
    title: "Home",
    slug: "/",
  },
  {
    title: "About Us",
    subMenu: [
      {
        title: "Ministries",
        slug: "/about-us",
      },
      {
        title: "Our Services",
        slug: "/about-us",
      },
      {
        title: "Our Leadership",
        slug: "/about-us",
      },
      {
        title: "Upcoming Events",
        slug: "/upcoming-events",
      },
    ],
  },
  {
    title: "Sermons",
    slug: "/sermons",
  },
  {
    title: "Give",
    slug: "/give",
  },
  {
    title: "Blog",
    slug: "/blogs",
  },
  {
    title: "Contact Us",
    slug: "/contact-us",
  },
];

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
        <div className="flex min-h-screen flex-col">
          <Navbar menuItems={menuItems} />
          <section className="flex-1 px-4 pb-20 md:px-6">{children}</section>
          <Footer />
        </div>
      </body>
    </html>
  );
}
