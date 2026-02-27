import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import NavSection from "@/components/Navbar/Nav";


const sterling = localFont({
  src: [
    {
      path: "../public/fonts/sterling.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-sterling",
  display: "swap",
});



export const metadata: Metadata = {
  title: "The Pink Pixie",
  description: "Created by DezzDev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sterling.variable} antialiased`}
      >
        <NavSection />
        {children}
      </body>
    </html>
  );
}
