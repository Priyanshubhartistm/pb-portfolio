import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { CursorSpotlight } from "./components/CursorSpotlight";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Priyanshu Bharti",
  description: "Priyanshu Bharti — Full-stack and Web3 developer, Bitshala Fellow, and Nostream maintainer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} antialiased transition-colors duration-300`}
      >
        <ThemeProvider>
          <CursorSpotlight />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
