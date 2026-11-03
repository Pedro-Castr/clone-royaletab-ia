import { Great_Vibes, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const cormorant = Cormorant_Garamond({ weight: "400", style: "italic", subsets: ["latin"], variable: "--font-serif" });

export const metadata = { title: "Para Luiza" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${greatVibes.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
