import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arc Planning | Flat-fee financial planning, fully online",
  description:
    "Work one-on-one with your own financial planner, by video, from anywhere. Flat monthly fees, never a percentage of your assets.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
