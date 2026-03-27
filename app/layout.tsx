import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Suspended",
  description: "This website is currently suspended due to unpaid invoices.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0B1220] text-white antialiased">{children}</body>
    </html>
  );
}
