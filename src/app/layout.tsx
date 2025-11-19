import type { Metadata } from "next";
import { Inter } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";

const font = Inter({
  // variable: "--font-geist-sans",
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Nandini Portfolio",
  description: "Portfolio built with Nextjs and Typescript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${font.className} `} style={{ backgroundColor: "#8DBCC7" }}>
        {children}
      </body>
    </html>
  );
}
