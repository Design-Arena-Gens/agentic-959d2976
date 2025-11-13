import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home Bite - Home-cooked Meals",
  description: "Order delicious home-cooked meals from local cooks",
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
