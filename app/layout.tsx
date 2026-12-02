import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import styles from "./layout.module.css";
import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const lora = localFont({
  src: "./fonts/Lora-Variable.ttf",
  variable: "--font-serif",
  display: "swap",
});

const iosevka = localFont({
  src: "./fonts/IosevkaNerdFontMono-Regular.ttf",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cuaderno Digital",
  description: "Proyecto universitario para la materia de Desarrollo Logico y Algoritmos de la UTP. Hecho por Alejandro Sanchez",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className={`${lora.variable} ${iosevka.variable}`}>
        <div className={styles.layout}>
          <Header />
          <div className={styles.content}>
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
