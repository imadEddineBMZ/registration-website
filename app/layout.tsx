import type { Metadata } from "next";
import "./globals.css";
import { Cinzel } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700"], // choisis les poids que tu veux
});
export const metadata: Metadata = {
  title: "Dev Challenge",
  description: "",
  icons: {
    icon: "/MCWHITE.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={cinzel.className}>
        {children}
      </body>
    </html>
  );
}
