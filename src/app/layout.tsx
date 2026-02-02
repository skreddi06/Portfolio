import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import SmoothScroll from "@/components/Effects/SmoothScroll";
import ScrollProgress from "@/components/Effects/ScrollProgress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono"
});

export const metadata: Metadata = {
  title: "Kiran | ML Engineer (Amazon)",
  description: "Senior Machine Learning Engineer specializing in Agentic AI and MLOps. View my $2B+ impact case studies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={clsx(inter.variable, jetbrainsMono.variable, "font-sans bg-background antialiased selection:bg-primary/30 selection:text-white")}>
        <SmoothScroll />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
