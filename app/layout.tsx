import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Portal",
  description: "Professional Resume Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-linear-to-br from-emerald-50 via-white to-teal-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
