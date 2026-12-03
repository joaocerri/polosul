import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { storeConfig } from "@/config/store.config";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(storeConfig.url),
  title: {
    default: `${storeConfig.nome} - Moda em Rio Claro - SP | Catálogo Online`,
    template: `%s | ${storeConfig.nome}`,
  },
  description: storeConfig.descricaoCurta,
  keywords: [
    "Polo Sul",
    "moda Rio Claro",
    "loja multimarcas Santa Cruz",
    "roupas masculinas femininas infantil",
    "calçados acessórios Rio Claro",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: storeConfig.url,
    siteName: storeConfig.nome,
    title: `${storeConfig.nome} - Moda em Rio Claro - SP`,
    description: storeConfig.descricaoCurta,
  },
  twitter: {
    card: "summary_large_image",
    title: `${storeConfig.nome} - Moda em Rio Claro - SP`,
    description: storeConfig.descricaoCurta,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${serif.variable} ${sans.variable}`}
    >
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
