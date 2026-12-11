import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";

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
        {children}
      </body>
    </html>
  );
}
