
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Next-order | Online Shopping Store",
    template: "%s | Next-order",
  },
  description:
    "Discover and shop your favorite products at Next-order. Explore quality products, great deals, and a smooth online shopping experience.",
  keywords: [
    "Next-order",
    "online shopping",
    "e-commerce",
    "buy products online",
    "best deals",
    "online store",
    "shop.com",
    "shop",
    "shopping"
  ],

  applicationName: "Next-order",
  openGraph: {
    title: "Next-order | Online Shopping Store",
    description:
      "Shop your favorite products online with Next-order.",
    siteName: "Next-order",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
