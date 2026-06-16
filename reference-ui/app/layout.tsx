import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Earn Effortlessly With the Ultimate Extra Income App | Pawns.app",
  description:
    "Earn Online With the Ultimate Extra Income App - Pawns.app. Start earning money easy and safe with Pawns.app NOW! Fun. Safe. Cash!",
  openGraph: {
    title: "Earn Effortlessly With the Ultimate Extra Income App | Pawns.app",
    description:
      "Earn Online With the Ultimate Extra Income App - Pawns.app. Start earning money easy and safe with Pawns.app NOW!",
    url: "https://pawns.app/",
    siteName: "Pawns",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
