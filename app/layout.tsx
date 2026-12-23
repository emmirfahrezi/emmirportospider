import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EMMIR PORTO — Fullstack Developer Portfolio",
  description:
    "Fullstack Developer Portfolio by Emmir Fahrezi. Crafting cinematic web interfaces and scalable fullstack experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#0B0304] text-white font-sans overflow-x-hidden selection:bg-[#C82E29] selection:text-white">
        {children}
      </body>
    </html>
  );
}
