import { Navbar } from "@/components/navbar";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevRoast",
  description: "Paste your code. Get roasted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable} suppressHydrationWarning>
      <body
        className="font-sans antialiased flex flex-col min-h-screen"
        suppressHydrationWarning
      >
        <Navbar />
        <div className="flex-1 w-full max-w-[960px] mx-auto">{children}</div>
      </body>
    </html>
  );
}
