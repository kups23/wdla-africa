import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://wdlafrica.org"
).replace(/\/+$/, "");

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Workforce Deal Lab Africa | The Education-To-Employment Solutions Summit",
  description:
    "Bridging the Education-to-Employment Gap. Turning Workforce Challenges Into Solutions, Partnerships And Impact.",
  verification: {
    google: "yQuvMNKw-ilJpWHjcf5xQh1Ix3geImoFWTkorX-c4ag",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${syne.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#0B1B2B]">
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PBLLR8NC"
          strategy="beforeInteractive"
        />
        <Script id="google-gtag-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        {children}
      </body>
    </html>
  );
}
