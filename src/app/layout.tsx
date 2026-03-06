import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import config from "@/config/gallery";

export const metadata: Metadata = {
  title: config.artistName,
  description: config.description,
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <Sidebar />
        <main className="md:ml-64 mt-14 md:mt-0">{children}</main>
      </body>
    </html>
  );
}
