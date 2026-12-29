
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LIFE HQ | The Year of Becoming",
  description: "Pretty plans. Big dreams. Soft life. Strong goals.",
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

