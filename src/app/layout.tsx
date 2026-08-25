import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "myEPFO | Financial security hub",
  description:
    "A simple, secure way to manage your provident fund, pension, claims, and documents.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
