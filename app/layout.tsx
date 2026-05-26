import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { organizationSchema } from "@/lib/schema";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-head",
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Vaurdin — Web Development, Mobile Apps & Digital Solutions",
  description: "Vaurdin builds scalable web and mobile products with expert web development, mobile app development, and UI/UX design services. Transform your digital presence.",
  keywords: "web development, mobile app development, digital solutions, UI/UX design, software development services, Vaurdin",
  metadataBase: new URL("https://vaurdin.in"),
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://vaurdin.in",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: "index, follow",
  },
  icons: {
    icon: "/logo-transparent.svg",
    shortcut: "/logo-transparent.svg",
    apple: "/icon-180x180.png",
  },
  openGraph: {
    title: "Vaurdin — Web Development, Mobile Apps & Digital Solutions",
    description: "Scalable web development, mobile app development, and UI/UX design services.",
    url: "https://vaurdin.in",
    siteName: "Vaurdin",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Vaurdin - Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaurdin — Digital Solutions That Scale",
    description: "Web development, mobile apps & digital solutions",
    // creator: "@vaurdin",
    images: ["/icon-512x512.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        className={`${manrope.variable} ${inter.variable} antialiased selection:bg-accent-primary selection:text-white`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
