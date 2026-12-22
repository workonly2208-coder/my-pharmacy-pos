import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Pharmacy | Pharmacy POS",
  description: "Pharmacy point of sale and management system"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}