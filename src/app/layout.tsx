import type { Metadata, Viewport } from "next";
import { Cinzel, Unbounded, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jbmono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ТАЗА МУРАС — Играй за честь рода. Меняй облик страны.",
  description:
    "Национальная платформа волонтёрства Кыргызстана. Сделай доброе дело — стань Баатыром.",
  keywords: [
    "Таза Мурас",
    "волонтёрство",
    "Кыргызстан",
    "Манас",
    "геймификация",
  ],
};

export const viewport: Viewport = {
  themeColor: "#070911",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cinzel.variable} ${unbounded.variable} ${manrope.variable} ${jbmono.variable}`}
    >
      <body className="bg-aurora bg-noise min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
