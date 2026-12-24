import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "58 Free AI Image & Video Tools — Curated by @Trextxxy",
  description:
    "Trex's flagship directory of 58 free AI image and video tools. Follow @Trextxxy on X and unlock the full list.",
  other: {
    rating: "adult",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <head>
        <meta name="rating" content="adult" />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
