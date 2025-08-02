import React from "react";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Social Media Bot",
  description: "Post to multiple social media platforms with ease",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={
          inter.className +
          " bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen"
        }
      >
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
