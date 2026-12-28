import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DepthEffects from "@/components/DepthEffects";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cormorant" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans" });

// Les aperçus de partage exigent une adresse absolue : définir SITE_URL au moment du build.
export const metadata: Metadata = { metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined };
export const viewport: Viewport = { themeColor: "#151211" };

// Régénère les pages chaque jour : l’année du pied de page reste juste sans redéploiement.
export const revalidate = 86400;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">Aller au contenu</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <DepthEffects />
      </body>
    </html>
  );
}
