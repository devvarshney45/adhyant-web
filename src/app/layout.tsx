import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Adyant Buildtech LLP | Civil Engineering, Infrastructure & Design Consultancy",
  description:
    "Multidisciplinary civil engineering, topographical surveying, structural design, highways, water supply, solar & renewable infrastructure, and CAD/BIM consultancy in Tikamgarh, Madhya Pradesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="bg-navy-deep text-slate-900 font-sans antialiased selection:bg-cad-cyan selection:text-navy-deep"
      >
        {children}
      </body>
    </html>
  );
}
