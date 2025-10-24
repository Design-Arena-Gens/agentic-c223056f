import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Example Experience",
  description: "An illustrative experience crafted for demonstration purposes."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
