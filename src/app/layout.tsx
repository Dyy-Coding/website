import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "BookVerse - Discover Stories That Move You",
  description: "A modern Gen Z book reading platform with immersive reading experience",
  keywords: "books, reading, literature, stories, online reading, book platform",
  authors: [{ name: "BookVerse Team" }],
  openGraph: {
    title: "BookVerse - Discover Stories That Move You",
    description: "A modern Gen Z book reading platform with immersive reading experience",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${poppins.variable} font-sans antialiased text-foreground bg-background min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
